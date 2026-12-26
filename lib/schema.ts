import { CASES, FAQ, POSTS, SERVICES } from "@/lib/content";
import { SITE, SITE_URL, abs } from "@/lib/site";

export type JsonLdOptions = {
  /** path halaman, mis. "/tentang" — default "/" */
  path?: string;
  title?: string;
  description?: string;
  /** sertakan FAQPage (beranda & /faq) */
  includeFaq?: boolean;
  /** sertakan ItemList karya (beranda & /karya) */
  includeWorks?: boolean;
  /** sertakan ItemList artikel (halaman /artikel) */
  includePosts?: boolean;
  /** data artikel untuk BlogPosting (halaman detail /artikel/[slug]) */
  article?: {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    iso: string;
    cat: string;
    body?: string[];
  };
};

const ROUTE_LABELS: Record<string, string> = {
  "/tentang": "Tentang",
  "/layanan": "Layanan",
  "/karya": "Karya",
  "/artikel": "Artikel",
  "/faq": "FAQ",
  "/gateway": "Gateway",
  "/gateway/models": "Model",
  "/gateway/topup": "Topup",
  "/gateway/masuk": "Masuk",
  "/gateway/dokumen": "Dokumentasi API",
  "/gateway/tos": "Ketentuan Layanan",
  "/gateway/dashboard": "Dashboard",
};

/** Jejak navigasi (BreadcrumbList) untuk path internal. */
function buildBreadcrumb(path: string, articleTitle?: string) {
  if (path === "/" || !path.startsWith("/")) return null;
  const segments = path.split("/").filter(Boolean);
  const crumbs: Array<{ name: string; item: string }> = [
    { name: "Beranda", item: abs("/") },
  ];
  let acc = "";
  segments.forEach((seg, i) => {
    acc += `/${seg}`;
    const isLast = i === segments.length - 1;
    let name = ROUTE_LABELS[acc];
    if (!name) {
      if (/^\/gateway\/dokumen\/\d+$/.test(acc)) name = "Dokumentasi API";
      else if (isLast && articleTitle) name = articleTitle;
      else name = decodeURIComponent(seg);
    }
    crumbs.push({ name, item: abs(acc) });
  });
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };
}

/**
 * Structured data (schema.org) — satu @graph supaya entitas saling terhubung.
 * Dipanggil per halaman lewat <JsonLd> supaya @id WebPage unik per URL dan
 * halaman dalam tidak mengklaim dirinya sebagai beranda.
 */
export function buildJsonLd({
  path = "/",
  title,
  description,
  includeFaq = false,
  includeWorks = false,
  includePosts = false,
  article,
}: JsonLdOptions = {}) {
  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;
  const pageUrl = abs(path);
  const pageId = path === "/" ? `${SITE_URL}/#webpage` : `${pageUrl}#webpage`;
  const pageTitle = article?.title ?? title ?? SITE.title;
  const pageDescription = article?.excerpt ?? description ?? SITE.description;

  const organization = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: SITE.shortTitle,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: abs("/icon-512.png"),
      width: 512,
      height: 512,
    },
    image: abs("/og.jpg"),
    description: SITE.description,
    slogan: SITE.tagline,
    email: SITE.email,
    telephone: SITE.phone,
    foundingDate: SITE.foundingYear,
    priceRange: "Rp",
    currenciesAccepted: "IDR",
    paymentAccepted: "Transfer bank",
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
    knowsLanguage: ["id", "en"],
    knowsAbout: [
      "pengembangan perangkat lunak",
      "konsultasi IT",
      "pengembangan web app",
      "aplikasi mobile",
      "integrasi sistem",
      "cloud dan DevOps",
      "audit keamanan aplikasi",
      "arsitektur perangkat lunak",
      "kecerdasan artifisial",
      "otomasi proses bisnis",
    ],
    sameAs: SITE.sameAs.length ? SITE.sameAs : undefined,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.email,
        telephone: SITE.phone,
        areaServed: "ID",
        availableLanguage: ["id", "en"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Nutaraline",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.desc,
          serviceType: s.title,
          keywords: s.tags.join(", "),
          provider: { "@id": orgId },
          areaServed: { "@type": "Country", name: "Indonesia" },
        },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": siteId,
    url: SITE_URL,
    name: SITE.name,
    description: SITE.description,
    inLanguage: "id-ID",
    publisher: { "@id": orgId },
  };

  const webpage: Record<string, unknown> = {
    "@type": article ? "ItemPage" : "WebPage",
    "@id": pageId,
    url: pageUrl,
    name: pageTitle,
    description: pageDescription,
    isPartOf: { "@id": siteId },
    about: { "@id": orgId },
    inLanguage: "id-ID",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: abs("/og.jpg"),
      width: 1200,
      height: 630,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["main"],
    },
    significantLink: [abs("/layanan"), abs("/karya"), abs("/faq"), abs("/")],
  };

  const breadcrumb = buildBreadcrumb(path, article?.title);
  if (breadcrumb) {
    webpage.breadcrumb = { "@id": breadcrumb["@id"] };
  }

  const graph: Record<string, unknown>[] = [organization, website, webpage];
  if (breadcrumb) graph.push(breadcrumb);

  if (article) {
    const words = (article.body ?? []).join(" ").split(/\s+/).filter(Boolean).length;
    const articleId = `${pageUrl}#article`;
    webpage.mainEntity = { "@id": articleId };
    webpage.datePublished = article.iso;
    webpage.dateModified = article.iso;
    graph.push({
      "@type": "BlogPosting",
      "@id": articleId,
      url: pageUrl,
      headline: article.title,
      description: article.excerpt,
      articleSection: article.cat,
      inLanguage: "id-ID",
      datePublished: article.iso,
      dateModified: article.iso,
      ...(words ? { wordCount: words } : {}),
      author: { "@id": orgId },
      publisher: { "@id": orgId },
      mainEntityOfPage: { "@id": pageId },
      isPartOf: { "@id": pageId },
      image: {
        "@type": "ImageObject",
        url: abs("/og.jpg"),
        width: 1200,
        height: 630,
      },
      keywords: [article.cat, "Nutaraline", "software house Indonesia"],
    });
  }

  if (includePosts) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#posts`,
      name: "Artikel Nutaraline",
      itemListElement: POSTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: abs(`/artikel/${p.slug}`),
        name: p.title,
        item: {
          "@type": "BlogPosting",
          "@id": `${abs(`/artikel/${p.slug}`)}#article`,
          headline: p.title,
          description: p.excerpt,
          datePublished: p.iso,
          articleSection: p.cat,
          inLanguage: "id-ID",
        },
      })),
    });
  }

  if (includeFaq) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      isPartOf: { "@id": pageId },
      mainEntity: FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  if (includeWorks) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#work`,
      name: "Karya & portofolio Nutaraline",
      itemListElement: CASES.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: c.title,
          abstract: c.desc,
          genre: c.kind,
          creator: { "@id": orgId },
          keywords: c.meta.join(", "),
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
