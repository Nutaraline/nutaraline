import { NextResponse, type NextRequest } from "next/server";
import { gatewayOrigin } from "@/lib/gateway-server";
import { guard } from "@/lib/api-guard";

export const dynamic = "force-dynamic";

/** Proxy data model-pools (dipakai tab Model di /gateway). */
export async function GET(req: NextRequest) {
  const blocked = guard(req, "gw-pools", 60, 60_000);
  if (blocked) return blocked;
  const origin = gatewayOrigin();
  const get = <T,>(url: string) =>
    fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
      headers: { Accept: "application/json" },
    }).then((r) => (r.ok ? (r.json() as Promise<T>) : null));

  try {
    const [pools, dash] = await Promise.all([
      get<Record<string, unknown>>(`${origin}/api/model-pools`),
      get<Record<string, unknown>>(`${origin}/dashboard/api`),
    ]);
    return NextResponse.json(
      { pools, dash },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ pools: null, dash: null });
  }
}
