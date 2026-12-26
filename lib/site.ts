/**
 * Identitas situs untuk metadata, JSON-LD, robots, sitemap, dan manifest.
 * Ganti NEXT_PUBLIC_SITE_URL di .env saat domain final sudah ada —
 * canonical, OG URL, dan sitemap otomatis ikut.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nutaraline.co.id"
).replace(/\/$/, "");

export const SITE = {
  name: "Nutaraline",
  legalName: "PT. Nugraha Indotama Nusantara",
  title: "Nutaraline - Konsultan IT Indonesia",
  shortTitle: "Nutaraline",
  tagline: "Sistem yang menaikkan hasil bisnis",
  description:
    "Nutaraline membantu bisnis dan institusi di Indonesia menaikkan penjualan, memangkas biaya operasional, dan mempercepat layanan lewat sistem digital yang langsung dipakai — dari kasir multi-cabang, portal layanan, sampai integrasi sistem lama.",
  email: "cs@nutaraline.co.id",
  phone: "+62-857-7733-5643",
  /** nomor WhatsApp format internasional tanpa "+" dan tanpa spasi */
  whatsapp: "6285777335643",
  whatsappDisplay: "+62 857 7733 5643",
  locale: "id_ID",
  language: "id",
  country: "ID",
  region: "DI Yogyakarta",
  city: "Yogyakarta",
  /** ganti dengan akun resmi begitu ada */
  sameAs: [] as string[],
  foundingYear: "2024",
} as const;

export const NAV = [
  { href: "/gateway", label: "Gateway" },
  { href: "/karya", label: "Karya" },
  { href: "/artikel", label: "Artikel" },
  { href: "/tentang", label: "Tentang" },
] as const;

export const abs = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Tautan WhatsApp dengan pesan pembuka yang sudah terisi. */
export const waLink = (
  message = "Halo Nutaraline, saya ingin konsultasi soal sistem untuk bisnis saya.",
) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
