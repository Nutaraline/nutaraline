import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/artikel",
  title: "Artikel — Bacaan untuk keputusan teknologi",
  description:
    "Artikel Nutaraline tentang estimasi proyek, biaya sistem custom versus langganan, risiko kebocoran data, dan biaya tersembunyi sistem yang ditambal.",
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <StickyBar />
      <main id="main-content">
        <PageHero
          eyebrow=""
          title="Artikel"
          lead="Catatan praktis soal biaya, risiko, dan keputusan teknologi — ditulis dari proyek yang kami kerjakan."
          crumbLabel="Artikel"
        />
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd path={seo.path} title={seo.title} description={seo.description} />
    </>
  );
}
