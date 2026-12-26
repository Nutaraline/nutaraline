import type { NextRequest, NextResponse } from "next/server";
import { API_KEY_RE, API_KEY_WIDE_RE } from "@/lib/validation";

/** Server-only helpers untuk sesi Gateway (API key disimpan di cookie httpOnly). */
export const COOKIE_KEY = "nw_gw_key";
export const COOKIE_VIEW = "nw_gw_view";
export const COOKIE_ACCOUNT = "nw_gw_acct";

const isProd = process.env.NODE_ENV === "production";

type CookieOpts = {
  httpOnly: true;
  sameSite: "lax";
  secure: boolean;
  path: string;
};

const base: CookieOpts = {
  httpOnly: true,
  sameSite: "lax",
  secure: isProd,
  path: "/",
};

export function gatewayOrigin(): string {
  return (process.env.GATEWAY_API_ORIGIN ?? "https://nutaraline.co.uk").replace(
    /\/$/,
    "",
  );
}

export const KEY_RE = API_KEY_RE;
export const KEY_RE_WIDE = API_KEY_WIDE_RE;

export function getSession(req: NextRequest): {
  key: string;
  view: string;
  account: string;
} {
  return {
    key: req.cookies.get(COOKIE_KEY)?.value ?? "",
    view: req.cookies.get(COOKIE_VIEW)?.value ?? "",
    account: req.cookies.get(COOKIE_ACCOUNT)?.value ?? "",
  };
}

export function clearSession(res: NextResponse) {
  for (const name of [COOKIE_KEY, COOKIE_VIEW, COOKIE_ACCOUNT]) {
    res.cookies.set(name, "", { ...base, maxAge: 0 });
  }
  return res;
}

export function setSession(
  res: NextResponse,
  opts: { key: string; view: string; viewSeconds: number; account: string },
) {
  const sessionMax = 60 * 60 * 8; // 8 jam
  res.cookies.set(COOKIE_KEY, opts.key, { ...base, maxAge: sessionMax });
  res.cookies.set(COOKIE_VIEW, opts.view, {
    ...base,
    maxAge: Math.max(60, Math.min(opts.viewSeconds || 600, sessionMax)),
  });
  res.cookies.set(COOKIE_ACCOUNT, opts.account, { ...base, maxAge: sessionMax });
  return res;
}

export async function upstreamFetch(
  url: string,
  init: RequestInit = {},
  timeoutMs = 12000,
): Promise<Response> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, {
      ...init,
      cache: "no-store",
      signal: ctrl.signal,
      headers: {
        Accept: "application/json",
        ...(init.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

export type UpstreamError = {
  status?: number;
  code?: string;
  message?: string;
};

export async function readUpstreamError(res: Response): Promise<UpstreamError> {
  try {
    const data = (await res.json()) as {
      error?: { message?: string; code?: string; type?: string };
      message?: string;
    };
    return {
      status: res.status,
      code: data.error?.code ?? data.error?.type,
      message: data.error?.message ?? data.message,
    };
  } catch {
    return { status: res.status };
  }
}
