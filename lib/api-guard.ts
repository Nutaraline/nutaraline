import { NextResponse } from "next/server";

/** Rate limiter sederhana in-memory per instance (cukup untuk 1 node / dev). */
type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number,
): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const cur = buckets.get(key);
  if (!cur || cur.reset <= now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  if (cur.count >= limit) {
    return { ok: false, retryAfter: Math.max(1, Math.ceil((cur.reset - now) / 1000)) };
  }
  cur.count += 1;
  return { ok: true, retryAfter: 0 };
}

/** Bounded map: buang bucket kedaluwarsa supaya memori tidak tumbuh tanpa batas. */
export function sweepBuckets() {
  if (buckets.size < 500) return;
  const now = Date.now();
  for (const [k, v] of buckets) if (v.reset <= now) buckets.delete(k);
}

export function clientIp(req: Request): string {
  const h = req.headers;
  const fwd = h.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return h.get("x-real-ip") ?? "local";
}

/** Tolak request lintas-origin untuk endpoint POST (CSRF dasar). */
export function checkOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // non-browser / same-origin tanpa Origin
  try {
    const o = new URL(origin);
    const host =
      req.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ??
      req.headers.get("host");
    return Boolean(host) && o.host === host;
  } catch {
    return false;
  }
}

export function guard(
  req: Request,
  name: string,
  limit: number,
  windowMs: number,
): NextResponse | null {
  if (!checkOrigin(req)) {
    return NextResponse.json(
      { error: "bad_origin", message: "Permintaan lintas-origin ditolak." },
      { status: 403 },
    );
  }
  sweepBuckets();
  const rl = rateLimit(`${name}:${clientIp(req)}`, limit, windowMs);
  if (!rl.ok) {
    return NextResponse.json(
      { error: "rate_limited", message: "Terlalu banyak permintaan. Coba lagi sebentar." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } },
    );
  }
  return null;
}

export async function readJson<T>(req: Request, maxBytes = 16 * 1024): Promise<T | null> {
  const len = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(len) && len > maxBytes) return null;
  try {
    const text = await req.text();
    if (text.length > maxBytes) return null;
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}

export function errorJson(status: number, code: string, message: string) {
  return NextResponse.json({ error: code, message }, { status });
}
