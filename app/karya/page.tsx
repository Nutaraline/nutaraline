import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/karya",
  title: "Karya & Portofolio — Hasil yang sudah terbukti",
  description:
    "Portofolio Nutaraline: kasir multi-cabang, portal layanan warga, dashboard armada, dan absensi lapangan — lengkap dengan hasil terukurnya.",
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <StickyBar />
      <main id="main-content">
        <PageHero
          eyebrow=""
          title="Karya"
          lead="Proyek yang sudah berjalan di lapangan, lengkap dengan angka sebelum dan sesudah."
          crumbLabel="Karya"
        />
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd
        path={seo.path}
        title={seo.title}
        description={seo.description}
        includeWorks
      />
    </>
  );
}
