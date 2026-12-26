import { NextResponse, type NextRequest } from "next/server";
import { fetchGateway } from "@/lib/gateway";

export const dynamic = "force-dynamic";

/** Proxy data gateway agar client bisa polling realtime tanpa masalah CORS. */
export async function GET(req: NextRequest) {
  const pageParam = Number(req.nextUrl.searchParams.get("page") ?? "1");
  const page = Number.isFinite(pageParam) ? Math.max(1, Math.floor(pageParam)) : 1;
  const data = await fetchGateway(page);
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
