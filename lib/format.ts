/** Utilitas format angka & tanggal (locale Indonesia, tanpa dependensi). */

export const formatNumber = (n: number | null | undefined): string =>
  typeof n === "number" ? n.toLocaleString("id-ID") : "—";

/** Format Rupiah; `decimals=false` untuk nominal bulat (tanpa ",00"). */
export function formatRupiah(
  n: number | null | undefined,
  decimals = true,
): string {
  if (typeof n !== "number") return "—";
  return `Rp ${n.toLocaleString("id-ID", {
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  })}`;
}

/** Terima detik atau milidetik epoch, kembalikan Date valid atau null. */
export function epochToDate(value: number | string | null | undefined): Date | null {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "number") {
    if (!Number.isFinite(value) || value <= 0) return null;
    return new Date(value > 1e12 ? value : value * 1000);
  }
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDateTimeId(
  value: number | string | null | undefined,
  opts: Intl.DateTimeFormatOptions = {},
): string {
  const d = epochToDate(value);
  if (!d) return "—";
  return d.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
    ...opts,
  });
}

export function formatTimeId(tsSeconds: number | null | undefined): string {
  if (!tsSeconds) return "—";
  return new Date(tsSeconds * 1000).toLocaleTimeString("id-ID", {
    timeZone: "Asia/Jakarta",
  });
}

/** Waktu relatif singkat ("baru saja", "5 mnt lalu", "2 jam lalu"). */
export function formatRelativeTime(ts: number, nowSec: number): string {
  const diff = Math.max(0, nowSec - ts);
  if (diff < 5) return "baru saja";
  if (diff < 60) return `${diff} dtk lalu`;
  if (diff < 3600) return `${Math.floor(diff / 60)} mnt lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;
  return `${Math.floor(diff / 86400)} hari lalu`;
}
