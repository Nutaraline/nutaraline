"use client";

import { Icon as Ico } from "@/components/ui/icon";

import Link from "next/link";
import { POSTS, type Post } from "@/lib/content";

const CAT_ICON: Record<string, string> = {
  Biaya: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
  Keputusan: "m9 12 2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  Risiko: "M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Z",
  Operasional: "M4 19V5m0 14h16M8 15l3-4 3 3 4-6",
};


function readTime(p: Post) {
  const words = p.body.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 180));
}

/** Daftar artikel: artikel unggulan, filter kategori, pencarian, dan grid kartu. */
export default function ArtikelBrowser() {
  const featured = POSTS[0];
  const grid = POSTS.slice(1);

  return (
    <div className="art">
      <Link href={`/artikel/${featured.slug}`} className="art-featured">
          <div className="art-featured-visual">
            <span className="art-featured-eyebrow">Artikel Unggulan</span>
            <span className="art-featured-fig">01</span>
            <span className="art-featured-cat">
              <Ico d={CAT_ICON[featured.cat] ?? CAT_ICON.Risiko} />
              {featured.cat}
            </span>
          </div>
          <div className="art-featured-body">
            <div className="art-meta">
              <time dateTime={featured.iso}>{featured.date}</time>
              <span>{readTime(featured)} menit baca</span>
            </div>
            <h2>{featured.title}</h2>
            <p>{featured.excerpt}</p>
            <span className="art-read">
              Baca artikel
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M5 12h14m-5-5 5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
      </Link>

      {grid.length > 0 ? (
        <div className="art-grid">
          {grid.map((p, i) => (
            <Link key={p.slug} href={`/artikel/${p.slug}`} className="art-card">
              <div className="art-card-top">
                <span className="art-card-fig">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <span className="art-card-cat">
                  <Ico d={CAT_ICON[p.cat] ?? CAT_ICON.Risiko} />
                  {p.cat}
                </span>
              </div>
              <div className="art-card-body">
                <div className="art-meta">
                  <time dateTime={p.iso}>{p.date}</time>
                  <span>{readTime(p)} menit baca</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="art-read">
                  Baca artikel
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M5 12h14m-5-5 5 5-5 5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="art-empty">
          Tidak ada artikel yang cocok. Coba kata kunci atau kategori lain.
        </p>
      )}

      <div className="art-cta">
        <div>
          <span className="art-cta-eyebrow">Butuh diskusi lebih dalam?</span>
          <h2>Bahas kebutuhan sistem bisnis Anda.</h2>
          <p>
            Sesi pemetaan 30 menit gratis untuk melihat alur kerja dan peluang
            perbaikan yang paling cepat menghasilkan.
          </p>
        </div>
        <Link className="art-cta-btn" href="/#contacts">
          Konsultasi Sekarang
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M5 12h14m-5-5 5 5-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
