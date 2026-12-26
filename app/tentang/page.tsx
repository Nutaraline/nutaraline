import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/tentang",
  title: "Tentang Nutaraline — Konsultan IT Indonesia",
  description:
    "Nutaraline — PT. Nugraha Indotama Nusantara — adalah konsultan IT di Yogyakarta yang membangun sistem bisnis, aplikasi AI, dan menjaga operasional digital tetap sehat.",
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <StickyBar />
      <main id="main-content">
        <PageHero
          eyebrow=""
          title="Tentang Nutaraline"
          lead="Mitra teknologi untuk bisnis dan institusi di Indonesia: sistem yang menaikkan penjualan, memangkas biaya operasional, dan mempercepat layanan."
          crumbLabel="Tentang"
        />
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd path={seo.path} title={seo.title} description={seo.description} />
    </>
  );
}
