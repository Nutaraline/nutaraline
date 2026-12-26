import type { Metadata } from "next";
import { SITE, abs } from "@/lib/site";

type PageSeo = {
  path: string;
  title: string;
  description: string;
  noindex?: boolean;
  /** metadata Open Graph artikel (halaman /artikel/[slug]) */
  article?: {
    publishedTime: string;
    modifiedTime?: string;
    section?: string;
    tags?: string[];
  };
};

/**
 * Metadata lengkap untuk route dalam. Object openGraph/twitter di Next
 * diganti utuh (bukan merge), jadi field yang diwarisi dari layout
 * (image, siteName, locale, twitter card) harus ditulis ulang di sini.
 * `title` ditulis tanpa sufiks "| Nutaraline" — template layout yang menambahkannya.
 */
export function pageMetadata({
  path,
  title,
  description,
  noindex = false,
  article,
}: PageSeo): Metadata {
  const url = abs(path);
  const ogImage = {
    url: "/og.jpg",
    width: 1200,
    height: 630,
    alt: `${SITE.name} — konsultan IT dan studio perangkat lunak Indonesia`,
  };
  const ogBase = {
    locale: SITE.locale,
    url,
    siteName: SITE.name,
    title,
    description,
    images: [ogImage],
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(noindex
      ? { robots: { index: false, follow: false, googleBot: { index: false, follow: false } } }
      : {}),
    openGraph: article
      ? {
          type: "article",
          ...ogBase,
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime ?? article.publishedTime,
          authors: [abs("/tentang")],
          ...(article.section ? { section: article.section } : {}),
          ...(article.tags?.length ? { tags: article.tags } : {}),
        }
      : {
          type: "website",
          ...ogBase,
        },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}
