import { NextResponse } from "next/server";
import { gatewayOrigin } from "@/lib/gateway";

export const dynamic = "force-dynamic";

/** Proxy data model-pools (dipakai tab Model di /gateway). */
export async function GET() {
  const origin = gatewayOrigin();
  const get = <T,>(url: string) =>
    fetch(url, {
      cache: "no-store",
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
