import { NextResponse, type NextRequest } from "next/server";
import { guard } from "@/lib/api-guard";
import { gatewayOrigin, getSession, upstreamFetch } from "@/lib/gateway-server";

/**
 * Proxy usage akun (per API key pengguna).
 * Key + proof `X-Account-View` diambil dari cookie httpOnly — tidak lewat client.
 */
export async function GET(req: NextRequest) {
  const blocked = guard(req, "gw-usage", 30, 60_000);
  if (blocked) return blocked;

  const { key, view } = getSession(req);
  if (!key || !view) {
    return NextResponse.json(
      { error: "reauth", message: "Sesi berakhir. Masuk ulang untuk memuat pemakaian." },
      { status: 401 },
    );
  }

  const period = req.nextUrl.searchParams.get("period") === "24h" ? "24h" : "all";
  const sortParam = req.nextUrl.searchParams.get("sort") ?? "spend";
  const sort = ["tokens", "requests"].includes(sortParam) ? sortParam : "spend";

  try {
    const res = await upstreamFetch(
      `${gatewayOrigin()}/api/account/usage?period=${period}&sort=${sort}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${key}`,
          "X-Account-View": view,
        },
      },
    );
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return NextResponse.json(
          { error: "reauth", message: "Sesi berakhir. Masuk ulang untuk memuat pemakaian." },
          { status: 401 },
        );
      }
      return NextResponse.json(
        { error: "usage_failed", message: "Gagal memuat pemakaian akun." },
        { status: 502 },
      );
    }
    return NextResponse.json(await res.json(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("[api:account-usage]", err);
    return NextResponse.json(
      { error: "network", message: "Koneksi ke layanan gagal." },
      { status: 502 },
    );
  }
}
