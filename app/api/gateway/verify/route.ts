import { NextResponse, type NextRequest } from "next/server";
import { guard, readJson } from "@/lib/api-guard";
import {
  KEY_RE,
  gatewayOrigin,
  readUpstreamError,
  setSession,
  upstreamFetch,
} from "@/lib/gateway-server";

type Balance = {
  username?: string;
  status?: string;
  active?: boolean;
  unmetered?: boolean;
  lifetime_unmetered?: boolean;
  subscription_active?: boolean;
  subscription_until?: number;
  trial_active?: boolean;
  trial_until?: number;
  balance_idr?: number;
  available_idr?: number;
  reserved_idr?: number;
  billing_status?: string;
  hide_username?: boolean;
  total_tokens?: number;
  prompt_tokens?: number;
  completion_tokens?: number;
  requests?: number;
  moderation?: { blocked?: boolean };
  account_view_token?: string;
  account_view_expires_at?: number;
};

const ERROR_MESSAGES: Record<number, string> = {
  400: "Format API key tidak valid.",
  401: "API Key Tidak Valid!",
  403: "Akses key ditolak atau verifikasi gagal. Coba lagi.",
  429: "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.",
};

function viewSeconds(expires?: number): number {
  if (!expires || !Number.isFinite(expires)) return 600;
  const ms = expires > 1e12 ? expires : expires * 1000;
  return Math.max(60, Math.floor((ms - Date.now()) / 1000));
}

/** Verifikasi API key ke backend (Turnstile + /api/balance), lalu buka sesi httpOnly. */
export async function POST(req: NextRequest) {
  const blocked = guard(req, "gw-verify", 8, 60_000);
  if (blocked) return blocked;

  const body = await readJson<{ key?: string; turnstile_token?: string }>(req, 4096);
  if (!body) {
    return NextResponse.json(
      { error: "invalid_body", message: "Permintaan tidak valid." },
      { status: 400 },
    );
  }
  const key = (body.key ?? "").trim();
  const turnstile = (body.turnstile_token ?? "").trim();
  if (!KEY_RE.test(key) || !key.startsWith("sk-")) {
    return NextResponse.json(
      { error: "invalid_key", message: "API Key Tidak Valid!" },
      { status: 400 },
    );
  }
  if (turnstile.length > 4096) {
    return NextResponse.json(
      { error: "invalid_captcha", message: "Verifikasi tidak valid." },
      { status: 400 },
    );
  }

  try {
    const res = await upstreamFetch(`${gatewayOrigin()}/api/balance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key}`,
      },
      body: JSON.stringify({ turnstile_token: turnstile }),
    });

    if (!res.ok) {
      const up = await readUpstreamError(res);
      console.error("[api:verify] upstream reject", up.status, up.code, up.message);
      const status =
        res.status === 400 || res.status === 401 || res.status === 403 || res.status === 429
          ? res.status
          : 502;
      const message = up.code?.startsWith("turnstile")
        ? "Verifikasi Cloudflare belum berhasil. Coba lagi."
        : ERROR_MESSAGES[res.status] ?? "Layanan saldo sedang bermasalah. Coba lagi sebentar.";
      return NextResponse.json(
        { error: up.code ?? "verify_failed", message },
        { status },
      );
    }

    const data = (await res.json()) as Balance;
    if (typeof data.username !== "string" || typeof data.active !== "boolean") {
      return NextResponse.json(
        { error: "invalid_response", message: "Respons akun tidak valid." },
        { status: 502 },
      );
    }

    const snapshot = {
      username: data.username,
      status: data.status ?? "",
      active: data.active,
      unmetered: Boolean(data.unmetered),
      lifetime_unmetered: Boolean(data.lifetime_unmetered),
      subscription_active: Boolean(data.subscription_active),
      subscription_until: data.subscription_until ?? null,
      trial_active: Boolean(data.trial_active),
      trial_until: data.trial_until ?? null,
      balance_idr: data.balance_idr ?? null,
      available_idr: data.available_idr ?? null,
      reserved_idr: data.reserved_idr ?? null,
      billing_status: data.billing_status ?? "",
      hide_username: Boolean(data.hide_username),
      total_tokens: data.total_tokens ?? null,
      prompt_tokens: data.prompt_tokens ?? null,
      completion_tokens: data.completion_tokens ?? null,
      requests: data.requests ?? null,
      blocked: Boolean(data.moderation?.blocked),
    };

    const view = data.account_view_token ?? "";
    if (!view) {
      return NextResponse.json(
        { error: "no_view_proof", message: "Sesi akun tidak dapat dibuat. Coba lagi." },
        { status: 502 },
      );
    }

    const out = NextResponse.json(
      { account: snapshot },
      { headers: { "Cache-Control": "no-store" } },
    );
    setSession(out, {
      key,
      view,
      viewSeconds: viewSeconds(data.account_view_expires_at),
      account: JSON.stringify(snapshot),
    });
    return out;
  } catch (err) {
    console.error("[api:verify]", err);
    return NextResponse.json(
      { error: "network", message: "Koneksi ke layanan gagal. Coba lagi." },
      { status: 502 },
    );
  }
}
