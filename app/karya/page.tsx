import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab, Reveal } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";
import KaryaGrid from "@/components/karya-grid";
import { pageMetadata } from "@/lib/seo";

const seo = {
  path: "/karya",
  title: "Karya",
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

        <section className="sect karya-sect karya-sect--list" aria-label="Daftar karya">
          <div className="wrap">
            <Reveal>
              <KaryaGrid />
            </Reveal>
          </div>
        </section>

        <section className="sect karya-sect karya-sect--cta" aria-label="Diskusikan proyek">
          <div className="wrap">
            <Reveal>
              <div className="karya-cta">
                <div>
                  <span className="karya-cta-eyebrow">Punya proyek serupa?</span>
                  <h2>Ceritakan proses yang ingin dibenahi.</h2>
                  <p>
                    Sesi pemetaan 30 menit, tanpa biaya — kami bantu petakan
                    alur kerja dan angka yang bisa diperbaiki lebih dulu.
                  </p>
                </div>
                <Link className="karya-cta-btn" href="/#contacts">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5ZM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Konsultasi Sekarang
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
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
