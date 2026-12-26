import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import StatsStrip from "@/components/stats-strip";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import { FooterBlock, ServicesBlock } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/layanan",
  title: "Layanan — Custom Software, AI & Automation, Audit",
  description:
    "Layanan Nutaraline: custom software (website & aplikasi mobile), custom AI & automation, AI gateway, audit & keamanan, konsultasi IT, serta maintenance & operasional.",
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <StickyBar />
      <main id="main-content">
        <PageHero
          index="02"
          eyebrow="Solusi yang kami berikan"
          title="Layanan"
          lead="Enam jenis pekerjaan yang paling sering kami tangani — dari website dan aplikasi mobile sampai gateway AI dan pemeliharaan sistem."
          crumbLabel="Layanan"
        >
          <StatsStrip
            variant="text"
            items={[
              { v: "6", label: "Jenis layanan Nutaraline" },
              { v: "< Rp 5", suf: "juta", label: "Mulai dari" },
              { v: "2 - 12", suf: "minggu", label: "Rata-rata proyek selesai" },
            ]}
          />
        </PageHero>
        <ServicesBlock full />
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd path={seo.path} title={seo.title} description={seo.description} />
    </>
  );
}
