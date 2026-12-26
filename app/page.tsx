import JsonLd from "@/components/json-ld";
import { ScrollProgress } from "@/components/motion";
import NextHero from "@/components/next-hero";
import { StickyBar, WhatsAppFab } from "@/components/chrome";
import {
  AboutBlock,
  ContactsBlock,
  FaqBlock,
  FooterBlock,
  ProcessBlock,
} from "@/components/blocks";

/* Beranda = ringkasan. Setiap blok hanya menampilkan sebagian isi, dengan tautan
   ke route lengkapnya (/tentang, /layanan, /karya, /artikel, /faq, /kontak). */
export default function Home() {
  return (
    <>
      <ScrollProgress />
      <StickyBar />
      <main id="main-content">
        <NextHero />
        <AboutBlock />
        <ProcessBlock />
        <FaqBlock />
        <ContactsBlock />
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd includeFaq includeWorks />
    </>
  );
}
