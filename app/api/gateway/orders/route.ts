import { NextResponse, type NextRequest } from "next/server";
import { guard, readJson } from "@/lib/api-guard";
import { gatewayOrigin, getSession, readUpstreamError, upstreamFetch } from "@/lib/gateway-server";
import { API_KEY_WIDE_RE, TOPUP_MAX_AMOUNT, TOPUP_MIN_AMOUNT, isValidTopupAmount } from "@/lib/validation";

type Body = {
  key_action?: "new" | "existing";
  product?: string;
  amount?: number;
  coupon_code?: string;
  referral_code?: string;
  turnstile_token?: string;
  key?: string;
};

const PRODUCTS = new Set(["prepaid", "unlimited_14d"]);

const STATUS_MESSAGES: Record<number, string> = {
  400: "Nominal atau API key tidak valid.",
  401: "API key tidak valid. Periksa key untuk top up.",
  402: "Saldo tidak cukup. Isi saldo lalu coba lagi.",
  403: "API key tidak dapat digunakan.",
  409: "Pembayaran belum dapat diproses. Periksa pesanan sebelumnya.",
  429: "Terlalu banyak permintaan. Tunggu sebentar.",
  503: "QRIS belum tersedia. Coba lagi sebentar.",
};

const CODE_MESSAGES: Record<string, string> = {
  turnstile_failed: "Verifikasi Cloudflare belum berhasil. Coba lagi.",
  invalid_api_key: "API key tidak valid. Periksa key untuk top up.",
  key_required: "Masukkan API key untuk melanjutkan.",
  key_action_conflict: "Pilih tujuan key lalu coba lagi.",
  invalid_coupon: "Kode kupon tidak berlaku.",
};

/** Buat pesanan QRIS di backend (validasi + proxy). */
export async function POST(req: NextRequest) {
  const blocked = guard(req, "gw-orders", 10, 60_000);
  if (blocked) return blocked;

  const body = await readJson<Body>(req, 8192);
  if (!body) {
    return NextResponse.json(
      { error: "invalid_body", message: "Permintaan tidak valid." },
      { status: 400 },
    );
  }

  const product = body.product ?? "";
  if (!PRODUCTS.has(product)) {
    return NextResponse.json(
      { error: "invalid_product", message: "Paket tidak valid." },
      { status: 400 },
    );
  }
  const keyAction = body.key_action === "existing" ? "existing" : "new";

  let token = "";
  if (keyAction === "existing") {
    token = (body.key ?? "").trim() || getSession(req).key;
    if (!token) {
      return NextResponse.json(
        { error: "key_required", message: "Masukkan API key untuk melanjutkan." },
        { status: 400 },
      );
    }
    if (!API_KEY_WIDE_RE.test(token)) {
      return NextResponse.json(
        { error: "invalid_key", message: "API key tidak valid." },
        { status: 400 },
      );
    }
  }

  const payload: Record<string, unknown> = {
    mode: "dynamic",
    product,
    key_action: keyAction,
    turnstile_token: (body.turnstile_token ?? "").trim(),
  };
  if (product === "prepaid") {
    const amount = Number(body.amount);
    if (!isValidTopupAmount(amount)) {
      return NextResponse.json(
        { error: "invalid_amount", message: `Nominal harus Rp${TOPUP_MIN_AMOUNT.toLocaleString("id-ID")}-Rp${TOPUP_MAX_AMOUNT.toLocaleString("id-ID")} kelipatan Rp1.000.` },
        { status: 400 },
      );
    }
    payload.amount = amount;
  }
  const coupon = (body.coupon_code ?? "").trim();
  if (coupon) payload.coupon_code = coupon.slice(0, 64);
  const referral = (body.referral_code ?? "").trim();
  if (referral) payload.referral_code = referral.slice(0, 64);

  try {
    const res = await upstreamFetch(`${gatewayOrigin()}/api/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const up = await readUpstreamError(res);
      const message =
        (up.code ? CODE_MESSAGES[up.code] : undefined) ??
        STATUS_MESSAGES[res.status] ??
        "Koneksi pembayaran gagal. Periksa jaringan Anda.";
      const status = [400, 401, 402, 403, 409, 429, 503].includes(res.status)
        ? res.status
        : 502;
      return NextResponse.json(
        { error: up.code ?? "order_failed", message },
        { status },
      );
    }
    const order = (await res.json()) as Record<string, unknown>;
    return NextResponse.json(order, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[api:orders]", err);
    return NextResponse.json(
      { error: "network", message: "Koneksi pembayaran gagal. Periksa jaringan Anda." },
      { status: 502 },
    );
  }
}
