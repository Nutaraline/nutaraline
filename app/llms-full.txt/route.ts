import { CASES, FAQ, MISI, POSTS, SERVICES, STATS, VISI } from "@/lib/content";
import { SITE, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** Teks lengkap untuk crawler AI & LLM: identitas, layanan, karya, artikel, FAQ. */
export function GET() {
  const lines: string[] = [];
  lines.push(`# ${SITE.name} — ${SITE.title}`);
  lines.push("");
  lines.push(`> ${SITE.description}`);
  lines.push("");
  lines.push("## Identitas");
  lines.push(`- Nama: ${SITE.name}`);
  lines.push(`- Nama badan hukum: ${SITE.legalName}`);
  lines.push(`- Tagline: ${SITE.tagline}`);
  lines.push(`- Basis: ${SITE.city}, ${SITE.region}, Indonesia`);
  lines.push(`- Berdiri sejak: ${SITE.foundingYear}`);
  lines.push(`- Email: ${SITE.email}`);
  lines.push(`- WhatsApp: ${SITE.whatsappDisplay}`);
  lines.push(`- Situs: ${SITE_URL}`);
  lines.push("");
  lines.push("## Angka");
  for (const s of STATS) lines.push(`- ${s.v}${s.suf ? ` ${s.suf}` : ""} ${s.label}`);
  lines.push("");
  lines.push("## Visi");
  lines.push(VISI);
  lines.push("");
  lines.push("## Misi");
  MISI.forEach((m, i) => lines.push(`${i + 1}. ${m}`));
  lines.push("");
  lines.push("## Layanan");
  for (const s of SERVICES) {
    lines.push(`### ${s.n}. ${s.title}`);
    lines.push(s.desc);
    lines.push(`Tag: ${s.tags.join(", ")}`);
    lines.push("");
  }
  lines.push("## Karya & portofolio");
  for (const c of CASES) {
    lines.push(`### ${c.fig}. ${c.title} (${c.kind})`);
    lines.push(`Meta: ${c.meta.join(" · ")}`);
    lines.push(c.desc);
    lines.push(`Hasil: ${c.result.join("; ")}`);
    lines.push("");
  }
  lines.push("## Artikel");
  for (const p of POSTS) {
    lines.push(`### ${p.title}`);
    lines.push(`URL: ${SITE_URL}/artikel/${p.slug}`);
    lines.push(`Tanggal: ${p.iso} · Kategori: ${p.cat}`);
    lines.push(p.excerpt);
    for (const para of p.body) lines.push(para);
    lines.push("");
  }
  lines.push("## FAQ");
  for (const f of FAQ) {
    lines.push(`### ${f.q}`);
    lines.push(f.a);
    lines.push("");
  }
  lines.push("## Kontak");
  lines.push(`- Email: ${SITE.email}`);
  lines.push(`- WhatsApp: https://wa.me/${SITE.whatsapp}`);
  lines.push(`- Formulir: ${SITE_URL}/#contacts`);
  lines.push("");
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
