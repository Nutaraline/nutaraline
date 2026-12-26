# Nutaraline — situs konsultan IT

Situs profil dan landing page Nutaraline (PT. Nugraha Indotama Nusantara), konsultan IT
di Yogyakarta. Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4 (sebagian
besar styling ada di `app/tokens.css`, `app/globals.css`, `app/mk.css`, `app/sections.css`).

## Menjalankan

```bash
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm run start    # jalankan hasil build
npm run lint     # eslint
npx tsc --noEmit # typecheck
```

## Struktur

- `app/` — route: `/`, `/tentang`, `/layanan`, `/karya`, `/artikel`, `/artikel/[slug]`,
  `/faq`, `/kontak`; ditambah `sitemap.ts`, `robots.ts`, `manifest.ts`.
- `components/` — blok section (`blocks.tsx`), chrome/nav/Reveal (`chrome.tsx`), hero
  (`mk-hero.tsx`), form kontak, ilustrasi layanan, `JsonLd`.
- `lib/` — `site.ts` (identitas + URL), `content.ts` (satu sumber konten, masih
  placeholder untuk angka/studi kasus), `schema.ts` (JSON-LD per halaman), `seo.ts`
  (helper metadata route).
- `public/` — font lokal, ikon, aset hero, `llms.txt`.

## Konfigurasi

- `NEXT_PUBLIC_SITE_URL` — domain final untuk canonical, OG URL, dan sitemap.
- `GOOGLE_SITE_VERIFICATION` — opsional.

## Catatan

- Konten statistik, studi kasus, dan artikel di `lib/content.ts` masih placeholder —
  ganti sebelum publish.
- Form kontak membuka klien email (`mailto:`); tidak ada backend.
