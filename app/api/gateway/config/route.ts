import { NextResponse, type NextRequest } from "next/server";
import { gatewayOrigin, upstreamFetch } from "@/lib/gateway-server";
import { guard } from "@/lib/api-guard";

/** Konfigurasi publik Gateway (Turnstile site key + produk). */
export async function GET(req: NextRequest) {
  const blocked = guard(req, "gw-config", 60, 60_000);
  if (blocked) return blocked;
  try {
    const res = await upstreamFetch(
      `${gatewayOrigin()}/api/web/config`,
      { headers: { Accept: "application/json" } },
      8000,
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: "config_unavailable", message: "Konfigurasi Gateway tidak tersedia." },
        { status: 502 },
      );
    }
    const data = (await res.json()) as {
      turnstile?: { enabled?: boolean; site_key?: string };
      products?: unknown;
    };
    return NextResponse.json(
      {
        turnstile: {
          enabled: Boolean(data.turnstile?.enabled),
          site_key: data.turnstile?.site_key ?? "",
        },
        products: data.products ?? null,
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error("[api:config]", err);
    return NextResponse.json(
      { error: "config_unavailable", message: "Konfigurasi Gateway tidak tersedia." },
      { status: 502 },
    );
  }
}
