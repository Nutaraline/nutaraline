/** Aturan validasi bersama antara client dan API route (single source of truth). */

export const API_KEY_MAX = 255;
export const API_KEY_WIDE_MAX = 512;
export const API_KEY_RE = /^[\x21-\x7E]{1,255}$/;
export const API_KEY_WIDE_RE = /^[\x21-\x7E]{1,512}$/;

export function isValidLoginKey(value: string): boolean {
  const v = value.trim();
  return v.length > 0 && v.length <= API_KEY_MAX && v.startsWith("sk-") && API_KEY_RE.test(v);
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
/** 08 + 8..12 digit (total 10-14 karakter). */
export const PHONE_RE = /^08\d{8,12}$/;

export const CONTACT_LIMITS = {
  nama: 64,
  telepon: 14,
  pesan: 1000,
} as const;

export const TOPUP_MIN_AMOUNT = 10_000;
export const TOPUP_MAX_AMOUNT = 1_000_000;
export const TOPUP_STEP = 1_000;

export function isValidTopupAmount(amount: number, min = TOPUP_MIN_AMOUNT, max = TOPUP_MAX_AMOUNT): boolean {
  return Number.isInteger(amount) && amount >= min && amount <= max && amount % TOPUP_STEP === 0;
}
