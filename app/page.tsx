import JsonLd from "@/components/json-ld";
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
   ke route lengkapnya (/tentang, /layanan, /karya, /artikel, /faq, /#contacts). */
export default function Home() {
  return (
    <>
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
