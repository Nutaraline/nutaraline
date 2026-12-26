import { NextResponse, type NextRequest } from "next/server";
import { guard } from "@/lib/api-guard";
import { gatewayOrigin, getSession, upstreamFetch } from "@/lib/gateway-server";

/** Proxy riwayat transaksi akun (Authorization dari cookie httpOnly). */
export async function GET(req: NextRequest) {
  const blocked = guard(req, "gw-tx", 30, 60_000);
  if (blocked) return blocked;

  const { key } = getSession(req);
  if (!key) {
    return NextResponse.json(
      { error: "reauth", message: "Sesi berakhir. Masuk ulang." },
      { status: 401 },
    );
  }
  const pageParam = Number(req.nextUrl.searchParams.get("page") ?? "1");
  const page = Number.isFinite(pageParam) ? Math.max(1, Math.floor(pageParam)) : 1;

  try {
    const res = await upstreamFetch(
      `${gatewayOrigin()}/api/transactions?page=${page}`,
      { headers: { Authorization: `Bearer ${key}` } },
    );
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return NextResponse.json(
          { error: "reauth", message: "Sesi berakhir. Masuk ulang." },
          { status: 401 },
        );
      }
      return NextResponse.json(
        { error: "transactions_failed", message: "Riwayat transaksi belum tersedia." },
        { status: 502 },
      );
    }
    return NextResponse.json(await res.json(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[api:transactions]", err);
    return NextResponse.json(
      { error: "network", message: "Koneksi ke layanan gagal." },
      { status: 502 },
    );
  }
}
