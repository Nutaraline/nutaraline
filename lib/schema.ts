import { CASES, FAQ, SERVICES } from "@/lib/content";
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
};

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
}: JsonLdOptions = {}) {
  const orgId = `${SITE_URL}/#organization`;
  const siteId = `${SITE_URL}/#website`;
  const pageUrl = abs(path);
  const pageId = path === "/" ? `${SITE_URL}/#webpage` : `${pageUrl}#webpage`;
  const pageTitle = title ?? SITE.title;
  const pageDescription = description ?? SITE.description;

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

  const webpage = {
    "@type": "WebPage",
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
    },
    significantLink: [abs("/layanan"), abs("/karya"), abs("/faq"), abs("/kontak")],
  };

  const graph: Record<string, unknown>[] = [organization, website, webpage];

  if (includeFaq) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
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
      "@id": `${SITE_URL}/#work`,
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
