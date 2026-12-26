import { NextResponse } from "next/server";

const ORIGIN = (
  process.env.GATEWAY_API_ORIGIN ?? "https://nutaraline.co.uk"
).replace(/\/$/, "");

/** Proxy usage akun (per API key pengguna) — data difilter oleh server Nutaraline. */
export async function POST(req: Request) {
  let body: { key?: string; period?: string; sort?: string };
  try {
    body = (await req.json()) as { key?: string; period?: string; sort?: string };
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }
  const key = (body.key ?? "").trim();
  if (!/^[\x21-\x7E]{1,512}$/.test(key)) {
    return NextResponse.json({ error: "invalid_key" }, { status: 400 });
  }
  const period = body.period === "24h" ? "24h" : "all";
  const sort = ["tokens", "requests"].includes(body.sort ?? "")
    ? body.sort
    : "spend";

  try {
    const bal = await fetch(`${ORIGIN}/api/balance`, {
      method: "POST",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({}),
    });
    if (!bal.ok) {
      return NextResponse.json(
        { error: bal.status === 401 || bal.status === 403 ? "unauthorized" : "balance_failed" },
        { status: bal.status === 401 || bal.status === 403 ? 401 : 502 },
      );
    }
    const bd = (await bal.json()) as {
      account_view_token?: string;
    };
    const proof = bd.account_view_token ?? "";
    if (!proof) {
      return NextResponse.json({ error: "no_view_proof" }, { status: 502 });
    }
    const res = await fetch(
      `${ORIGIN}/api/account/usage?period=${period}&sort=${sort}`,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${key}`,
          "X-Account-View": proof,
        },
      },
    );
    if (!res.ok) {
      return NextResponse.json(
        { error: "usage_failed" },
        { status: res.status === 401 || res.status === 403 ? 401 : 502 },
      );
    }
    return NextResponse.json(await res.json());
  } catch {
    return NextResponse.json({ error: "network" }, { status: 502 });
  }
}
