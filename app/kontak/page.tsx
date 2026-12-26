import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import StatsStrip from "@/components/stats-strip";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import { ContactsBlock, FooterBlock } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/kontak",
  title: "Kontak — Konsultasi IT di Yogyakarta",
  description:
    "Hubungi Nutaraline: cs@nutaraline.com atau WhatsApp +62 857 7733 5643. Basis di Yogyakarta, Indonesia.",
};

export const metadata: Metadata = pageMetadata(seo);

export default function Page() {
  return (
    <>
      <StickyBar />
      <main id="main-content">
        <PageHero
          index="06"
          eyebrow="Mulai dari sini"
          title="Kontak"
          lead="Ceritakan masalah operasional yang paling mengganggu. Kami balas dengan langkah pertama yang konkret, bukan presentasi panjang."
          crumbLabel="Kontak"
        >
          <StatsStrip
            variant="text"
            items={[
              { v: "1×24 jam kerja", label: "Waktu respons" },
              { v: "Senin–Jumat", label: "Jam kerja" },
              { v: "Indonesia / English", label: "Bahasa" },
            ]}
          />
        </PageHero>
        <ContactsBlock minimal />
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd path={seo.path} title={seo.title} description={seo.description} />
    </>
  );
}
