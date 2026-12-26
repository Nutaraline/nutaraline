/** Tipe & konstanta bersama untuk dashboard akun Gateway. */
import { formatDateTimeId } from "@/lib/format";

export type TabKey = "ringkasan" | "kuota" | "pemakaian" | "transaksi" | "referral";

export type Account = {
  username: string;
  status: string;
  active: boolean;
  unmetered: boolean;
  lifetime_unmetered: boolean;
  subscription_active: boolean;
  subscription_until: number | null;
  trial_active: boolean;
  trial_until: number | null;
  balance_idr: number | null;
  available_idr: number | null;
  reserved_idr: number | null;
  billing_status: string;
  hide_username: boolean;
  total_tokens: number | null;
  prompt_tokens: number | null;
  completion_tokens: number | null;
  requests: number | null;
  blocked: boolean;
};

export type SpendingRow = {
  rank: string;
  id: string;
  name: string;
  spend: string;
  tokens: string;
  requests: string;
  pct: string;
  bar: number;
  input: string;
  output: string;
};

export type TxItem = {
  id: string;
  product_name?: string;
  payable_idr?: number | null;
  amount_idr?: number | null;
  status?: string;
  created_at?: number;
};

export const ACCOUNT_TABS: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: "ringkasan", label: "Ringkasan", icon: "M4 4h7v7H4V4Zm9 0h7v4h-7V4ZM4 13h7v7H4v-7Zm9-3h7v10h-7V10Z" },
  { key: "kuota", label: "Kuota", icon: "m13 2-9 12h7l-1 8L21 9h-8V2Z" },
  { key: "pemakaian", label: "Pemakaian", icon: "M3 12h4l3-8 4 16 3-8h4" },
  { key: "transaksi", label: "Transaksi", icon: "M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3Zm3 5h8M8 12h8M8 16h5" },
  { key: "referral", label: "Referral", icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0" },
];

export const TX_STATUS_LABEL: Record<string, string> = {
  approved: "Lunas",
  payment_review: "Ditinjau",
  expired: "Kedaluwarsa",
  cancelled: "Dibatalkan",
  pending: "Menunggu",
  creating: "Disiapkan",
  verifying: "Verifikasi",
};

export const BILLING_LABEL: Record<string, string> = {
  active: "Aktif",
  disabled: "Nonaktif",
  exhausted: "Kuota / saldo berbayar habis",
  insufficient_balance: "Saldo tidak cukup",
  unmetered: "Paket tanpa potongan saldo",
  funded: "Saldo tersedia",
};

/** Path ikon dashboard akun. */
export const ACCOUNT_ICONS = {
  print: "M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6v-7Z",
  wallet: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
  pulse: "M3 12h4l3-8 4 16 3-8h4",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  bolt: "m13 2-9 12h7l-1 8L21 9h-8V2",
  copy: "M9 9h11v11H9V9ZM5 15V4h10",
  receipt: "M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3Zm3 5h8M8 12h8M8 16h5",
  file: "M6 3h9l4 4v14H6V3Zm8 0v5h5M9 13h7M9 17h7",
  calendar: "M4 5h16v16H4V5Zm0 5h16M8 3v4m8-4v4",
  lock: "M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5V11Z",
  box: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM3.5 7.5 12 12l8.5-4.5M12 12v9",
  card: "M3 6h18v12H3V6Zm0 4h18",
  trend: "M3 17l6-6 4 4 7-7M21 13V8h-5",
  arrowIn: "M12 4v12m0 0 4-4m-4 4-4-4M5 20h14",
  arrowOut: "M12 20V8m0 0 4 4m-4-4-4 4M5 4h14",
  refresh: "M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5",
  tokens: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  sort: "M4 6h16M7 12h10M10 18h4",
  chart: "M4 19V5m0 14h16M8 15l3-4 3 3 4-6",
  logout: "M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h11m-4-4 4 4-4 4",
  check: "M20 6 9 17l-5-5",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
} as const;

/** Label paket aktif untuk ditampilkan. */
export function planLabelOf(account: Account): string {
  if (account.lifetime_unmetered) return "Unmetered owner";
  if (account.subscription_active) {
    return `NutaraPass aktif${account.subscription_until ? ` sampai ${formatDateTimeId(account.subscription_until)}` : ""}`;
  }
  if (account.trial_active) {
    return `Trial aktif${account.trial_until ? ` sampai ${formatDateTimeId(account.trial_until)}` : ""}`;
  }
  return "Prabayar";
}
