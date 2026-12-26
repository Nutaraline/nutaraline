import { NextResponse, type NextRequest } from "next/server";
import { guard } from "@/lib/api-guard";
import { gatewayOrigin, getSession, upstreamFetch } from "@/lib/gateway-server";

/** Proxy unduh invoice PDF transaksi. */
export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const blocked = guard(req, "gw-invoice", 20, 60_000);
  if (blocked) return blocked;

  const { key } = getSession(req);
  if (!key) {
    return NextResponse.json({ error: "reauth" }, { status: 401 });
  }
  const { id } = await ctx.params;
  if (!/^[0-9a-f]{32}$/.test(id)) {
    return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  }
  try {
    const res = await upstreamFetch(
      `${gatewayOrigin()}/api/transactions/${id}/invoice`,
      {
        headers: {
          Authorization: `Bearer ${key}`,
          Accept: "application/pdf",
        },
      },
      20000,
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: "invoice_failed" },
        { status: res.status === 401 || res.status === 403 ? 401 : 502 },
      );
    }
    const buf = await res.arrayBuffer();
    return new NextResponse(buf, {
      headers: {
        "Content-Type": res.headers.get("content-type") ?? "application/pdf",
        "Content-Disposition": `attachment; filename="nutaraline-invoice-${id}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[api:invoic]", err);
    return NextResponse.json({ error: "network" }, { status: 502 });
  }
}
