import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_ACCOUNT, clearSession, getSession } from "@/lib/gateway-server";

/** Status sesi akun (dibaca dari cookie httpOnly) — key tidak pernah dikirim ke client. */
export async function GET(req: NextRequest) {
  const { key, account } = getSession(req);
  if (!key || !account) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }
  try {
    return NextResponse.json(
      { authenticated: true, account: JSON.parse(account) as unknown },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { authenticated: false },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }
}

/** Keluar: hapus cookie sesi. */
export async function DELETE() {
  const res = NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  res.cookies.set(COOKIE_ACCOUNT, "", { maxAge: 0, path: "/" });
  return clearSession(res);
}
