import { NextResponse, type NextRequest } from "next/server";
import { guard } from "@/lib/api-guard";
import { gatewayOrigin, upstreamFetch } from "@/lib/gateway-server";

/** Status pesanan QRIS (capability token dikirim lewat header X-Order-Token). */
export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const blocked = guard(req, "gw-order-status", 120, 60_000);
  if (blocked) return blocked;

  const { id } = await ctx.params;
  if (!/^[A-Za-z0-9_-]{6,128}$/.test(id)) {
    return NextResponse.json({ error: "invalid_id" }, { status: 400 });
  }
  const token = req.headers.get("x-order-token") ?? "";
  if (!token) {
    return NextResponse.json({ error: "missing_token" }, { status: 400 });
  }
  try {
    const res = await upstreamFetch(
      `${gatewayOrigin()}/api/orders/${encodeURIComponent(id)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "X-Checkout-Resume": "1",
        },
      },
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: "order_failed", message: "Status pesanan belum tersedia." },
        { status: res.status === 404 ? 404 : 502 },
      );
    }
    return NextResponse.json(await res.json(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[api:order-status]", err);
    return NextResponse.json(
      { error: "network", message: "Koneksi ke layanan gagal." },
      { status: 502 },
    );
  }
}
