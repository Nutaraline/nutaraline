import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { DOC_SLUGS } from "@/lib/docs-slugs";

/** sitemap.xml — halaman publik, detail artikel, Gateway publik, dan dokumentasi API. */
export default function sitemap(): MetadataRoute.Sitemap {
  const newestPost = POSTS.map((p) => p.iso).sort().at(-1) ?? "2026-01-01";
  const lastMod = new Date(newestPost);

  const routes: Array<{ path: string; priority: number; freq: "weekly" | "monthly" }> = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/tentang", priority: 0.8, freq: "monthly" },
    { path: "/layanan", priority: 0.9, freq: "monthly" },
    { path: "/karya", priority: 0.8, freq: "monthly" },
    { path: "/artikel", priority: 0.7, freq: "weekly" },
    { path: "/faq", priority: 0.6, freq: "monthly" },
    { path: "/kontak", priority: 0.9, freq: "monthly" },
  ];

  const pageEntries: MetadataRoute.Sitemap = routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: lastMod,
    changeFrequency: r.freq,
    priority: r.priority,
  }));

  const postEntries: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${SITE_URL}/artikel/${p.slug}`,
    lastModified: new Date(p.iso),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const gatewayPages: MetadataRoute.Sitemap = [
    { path: "/gateway", priority: 0.7, freq: "daily" as const },
    { path: "/gateway/models", priority: 0.7, freq: "weekly" as const },
    { path: "/gateway/topup", priority: 0.6, freq: "monthly" as const },
    { path: "/gateway/login", priority: 0.4, freq: "monthly" as const },
    { path: "/gateway/dokumen/01", priority: 0.7, freq: "weekly" as const },
    { path: "/gateway/tos", priority: 0.4, freq: "monthly" as const },
  ].map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: lastMod,
    changeFrequency: r.freq,
    priority: r.priority,
  }));

  const docsEntries: MetadataRoute.Sitemap = Object.values(DOC_SLUGS)
    .filter((slug) => slug !== "01")
    .map((slug) => ({
      url: `${SITE_URL}/gateway/dokumen/${slug}`,
      lastModified: lastMod,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));

  // /gateway/dashboard bersifat privat (noindex) dan tidak dimasukkan ke sitemap.
  return [...pageEntries, ...postEntries, ...gatewayPages, ...docsEntries];
}
