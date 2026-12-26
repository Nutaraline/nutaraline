export type KeyType = "baru" | "lama";
export type PackageId = "saldo" | "unlimited10";

export type GatewayConfig = {
  turnstile: { enabled: boolean; site_key: string };
  products?: {
    prepaid?: { min_amount_idr?: number; max_amount_idr?: number; available?: boolean };
    unlimited_14d?: { price_idr?: number; duration_days?: number; available?: boolean };
  } | null;
};

export type Order = {
  id: string;
  order_token?: string;
  status?: string;
  payable_idr?: number;
  amount_idr?: number;
  expires_at?: number | string;
};

export const ORDER_STATE_LABEL: Record<string, string> = {
  creating: "Menyiapkan QRIS",
  pending: "Menunggu pembayaran",
  verifying: "Memverifikasi pembayaran",
  payment_review: "Pembayaran perlu peninjauan",
  approved: "Pembayaran diterima",
  expired: "QRIS kedaluwarsa",
  cancelled: "Pembayaran dibatalkan",
};
