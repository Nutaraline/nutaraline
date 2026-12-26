import { NextResponse, type NextRequest } from "next/server";
import { guard } from "@/lib/api-guard";
import { gatewayOrigin, upstreamFetch } from "@/lib/gateway-server";

/** Gambar QRIS untuk pesanan (capability token via header X-Order-Token). */
export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const blocked = guard(req, "gw-order-qr", 30, 60_000);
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
      `${gatewayOrigin()}/api/orders/${encodeURIComponent(id)}/qr`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "image/png",
          "X-Checkout-Resume": "1",
        },
      },
      15000,
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: "qr_failed" },
        { status: res.status === 404 || res.status === 409 ? res.status : 502 },
      );
    }
    const buf = await res.arrayBuffer();
    return new NextResponse(buf, {
      headers: {
        "Content-Type": res.headers.get("content-type") ?? "image/png",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[api:order-qr]", err);
    return NextResponse.json({ error: "network" }, { status: 502 });
  }
}
