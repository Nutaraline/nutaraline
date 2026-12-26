import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import StatsStrip from "@/components/stats-strip";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import { FaqBlock, FooterBlock } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/faq",
  title: "FAQ — Pertanyaan yang sering masuk",
  description:
    "FAQ Nutaraline: lama pengerjaan, cara menghitung biaya, melanjutkan sistem bermasalah, kepemilikan kode dan data, garansi, perubahan lingkup, dan data untuk AI.",
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <StickyBar />
      <main id="main-content">
        <PageHero
          index="05"
          eyebrow="Pertanyaan yang sering masuk"
          title="FAQ"
          lead="Tujuh pertanyaan yang paling sering masuk sebelum proyek dimulai — dijawab tanpa jargon."
          crumbLabel="FAQ"
        >
          <StatsStrip
            variant="text"
            items={[
              { v: "7", label: "Pertanyaan" },
              { v: "1×24 jam", label: "Waktu respons" },
              { v: "Indonesia", label: "Bahasa" },
            ]}
          />
        </PageHero>
        <FaqBlock full />
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd
        path={seo.path}
        title={seo.title}
        description={seo.description}
        includeFaq
      />
    </>
  );
}
