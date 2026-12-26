import HeroFlow from "@/components/hero-flow";

/**
 * Header hero beranda — gaya nextjs.org: latar hitam, wordmark outline raksasa,
 * judul satu baris, dan paragraf pendukung. Konten diadaptasi ke identitas Nutaraline.
 */
export default function NextHero() {
  return (
    <section className="nx-hero" aria-labelledby="nx-hero-title">
      <div className="nx-bg" aria-hidden="true">
        <div className="nx-grid" />
        <HeroFlow />
      </div>
      <div className="nx-inner">
        <div className="nx-emblem">
          <svg
            className="nx-wordmark"
            viewBox="0 0 1200 168"
            role="img"
            aria-label="Nutaraline"
            focusable="false"
          >
            <text
              x="600"
              y="164"
              textAnchor="middle"
              textLength="1160"
              lengthAdjust="spacing"
              fontSize="212"
              fontWeight="800"
              fontFamily="GeistSans, 'Plus Jakarta Sans', sans-serif"
            >
              NUTARALINE
            </text>
          </svg>
        </div>

        <h1 id="nx-hero-title" className="nx-title">
          <span>Usaha Lebih Untung</span>
          <span>Operasional Lebih Ringan</span>
        </h1>

        <p className="nx-lead">
          <span>
            Bukan sekadar aplikasi: Kami membangun{" "}
            <strong>Sistem Digital yang Jelas, Andal, dan Siap dipakai.</strong>
          </span>
          <span>
            Dari Portal layanan, Otomasi Bisnis, AI &amp; Automation, hingga
            Audit Keamanan.
          </span>
        </p>
      </div>
    </section>
  );
}
