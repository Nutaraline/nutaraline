import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/** sitemap.xml — beranda, enam route halaman, dan seluruh detail artikel. */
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

  return [...pageEntries, ...postEntries];
}
