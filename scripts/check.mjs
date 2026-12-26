#!/usr/bin/env node
/**
 * Pemeriksaan otomatis ringan (tanpa dependency tambahan):
 * 1. Link internal yang rusak / pola lama.
 * 2. Route penting & API route tersedia.
 * 3. Konsistensi domain di sitemap/llms/site.
 * 4. Dokumentasi tidak memuat endpoint /v1 ganda.
 */
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (["node_modules", ".next", ".git"].some((x) => p.includes(x))) continue;
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = ["app", "components", "lib"].flatMap((d) => walk(join(root, d)));
const code = files
  .filter((f) => /\.(ts|tsx)$/.test(f))
  .map((f) => ({ f: relative(root, f), s: readFileSync(f, "utf8") }));

// Route statis yang dikenal (file page.tsx)
const routes = new Set(["/"]);
for (const f of walk(join(root, "app"))) {
  if (!f.endsWith("page.tsx")) continue;
  const rel = relative(join(root, "app"), f).replace(/\\/g, "/").replace(/\/?page\.tsx$/, "");
  if (rel === "") routes.add("/");
  else routes.add("/" + rel);
}
const isKnown = (path) => {
  if (path.startsWith("/api/")) return true;
  const p = path.split("?")[0].split("#")[0];
  if (routes.has(p)) return true;
  if (/^\/artikel\/[a-z0-9-]+$/.test(p)) return true;
  if (/^\/gateway\/dokumen\/\d{2}$/.test(p)) return true;
  return false;
};

const legacy = [
  /href=\\?"\/#(purchase|balance|models)/,
  /href=\\?"\/docs(#|\b)/,
  /href=\\?"\/gateway\/dokumen#/,
  /\/api\/api\//,
];

for (const { f, s } of code) {
  for (const re of legacy) {
    if (re.test(s)) errors.push(`${f}: pola lama ditemukan (${re})`);
  }
  for (const m of s.matchAll(/href=\\?"(\/[^"\\#?]*)(?:[?#][^"\\]*)?"/g)) {
    const path = m[1];
    if (!isKnown(path)) errors.push(`${f}: link internal tidak dikenal -> ${m[0]}`);
  }
}

for (const f of ["lib/docs-content.ts", "lib/tos-content.ts"]) {
  const s = readFileSync(join(root, f), "utf8");
  if (/(?<!\/api)\/v1\//.test(s)) errors.push(`${f}: endpoint /v1 tanpa prefix /api`);
}

// route & API wajib
const requiredRoutes = [
  "app/page.tsx",
  "app/tentang/page.tsx",
  "app/layanan/page.tsx",
  "app/karya/page.tsx",
  "app/artikel/page.tsx",
  "app/faq/page.tsx",
  "app/kontak/page.tsx",
  "app/gateway/page.tsx",
  "app/gateway/models/page.tsx",
  "app/gateway/topup/page.tsx",
  "app/gateway/login/page.tsx",
  "app/gateway/dokumen/[slug]/page.tsx",
  "app/gateway/tos/page.tsx",
  "app/gateway/dashboard/page.tsx",
  "app/not-found.tsx",
  "app/error.tsx",
  "app/global-error.tsx",
  "app/api/gateway/config/route.ts",
  "app/api/gateway/verify/route.ts",
  "app/api/gateway/session/route.ts",
  "app/api/gateway/account-usage/route.ts",
  "app/api/gateway/transactions/route.ts",
  "app/api/gateway/transactions/[id]/invoice/route.ts",
  "app/api/gateway/orders/route.ts",
  "app/api/gateway/orders/[id]/qr/route.ts",
  "app/api/contact/route.ts",
];
for (const r of requiredRoutes) {
  if (!existsSync(join(root, r))) errors.push(`file wajib hilang: ${r}`);
}

// konsistensi domain
const site = readFileSync(join(root, "lib/site.ts"), "utf8");
const domain = site.match(/NEXT_PUBLIC_SITE_URL \?\? "(https:\/\/[^"]+)"/)?.[1];
if (!domain) errors.push("lib/site.ts: domain default tidak ditemukan");
for (const f of ["public/llms.txt", "lib/docs-content.ts", "app/sitemap.ts"]) {
  const s = readFileSync(join(root, f), "utf8");
  if (domain && f === "public/llms.txt" && !s.includes(domain)) {
    errors.push(`${f}: domain tidak sama dengan SITE_URL (${domain})`);
  }
}

// sitemap harus memuat gateway
const sitemap = readFileSync(join(root, "app/sitemap.ts"), "utf8");
for (const p of ["/gateway", "/gateway/models", "/gateway/topup", "/gateway/dokumen/01", "/gateway/tos"]) {
  if (!sitemap.includes(`"${p}"`)) errors.push(`sitemap: route ${p} belum ada`);
}
if (sitemap.includes('"/gateway/dashboard"')) errors.push("sitemap: /gateway/dashboard harus privat");

// dashboard noindex
const dash = readFileSync(join(root, "app/gateway/dashboard/page.tsx"), "utf8");
if (!dash.includes("noindex: true")) errors.push("dashboard: noindex belum diset");

if (errors.length) {
  console.error(`GAGAL: ${errors.length} masalah ditemukan`);
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log(`OK: ${code.length} file diperiksa, ${routes.size} route, 0 masalah.`);
