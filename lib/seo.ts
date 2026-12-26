import type { Metadata } from "next";
import { SITE, abs } from "@/lib/site";

type PageSeo = { path: string; title: string; description: string };

/**
 * Metadata lengkap untuk route dalam. Object openGraph/twitter di Next
 * diganti utuh (bukan merge), jadi field yang diwarisi dari layout
 * (image, siteName, locale, twitter card) harus ditulis ulang di sini.
 * `title` ditulis tanpa sufiks "| Nutaraline" — template layout yang menambahkannya.
 */
export function pageMetadata({ path, title, description }: PageSeo): Metadata {
  const url = abs(path);
  const ogImage = {
    url: "/og.jpg",
    width: 1200,
    height: 630,
    alt: `${SITE.name} — konsultan IT dan studio perangkat lunak Indonesia`,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      url,
      siteName: SITE.name,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
