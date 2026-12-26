import Link from "next/link";
import { StickyBar } from "@/components/chrome";
import { FooterBlock } from "@/components/blocks";

export const metadata = {
  title: "Halaman Tidak Ditemukan",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <StickyBar showCta={false} />
      <main id="main-content" className="min-h-[60vh]">
        <div className="wrap" style={{ paddingBlock: "clamp(64px, 12vw, 140px)" }}>
          <p className="tt-eyebrow">404</p>
          <h1
            style={{
              fontFamily: 'GeistSans, "GeistSans Fallback"',
              fontSize: "clamp(34px, 6vw, 64px)",
              fontWeight: 450,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              color: "var(--ink)",
            }}
          >
            Halaman tidak ditemukan
          </h1>
          <p style={{ marginTop: 12, maxWidth: "60ch", color: "var(--ink-2)" }}>
            Alamat yang Anda buka tidak tersedia atau sudah dipindahkan.
          </p>
          <p style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="send" href="/">
              Kembali ke Beranda
            </Link>
            <Link className="clear-btn" href="/kontak">
              Hubungi Kami
            </Link>
          </p>
        </div>
      </main>
      <FooterBlock />
    </>
  );
}
