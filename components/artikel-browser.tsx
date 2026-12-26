"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Icon as Ico } from "@/components/ui/icon";

import Link from "next/link";
import { POSTS, type Post } from "@/lib/content";

const CAT_ICON: Record<string, string> = {
  Semua: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  Biaya: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
  Keputusan: "m9 12 2 2 4-4M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z",
  Risiko: "M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Z",
  Operasional: "M4 19V5m0 14h16M8 15l3-4 3 3 4-6",
};

function readTime(p: Post) {
  const words = p.body.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 180));
}

/** Daftar artikel: filter kategori (select + search + reset), artikel unggulan, dan grid kartu. */
export default function ArtikelBrowser() {
  const kinds = useMemo(
    () => ["Semua", ...Array.from(new Set(POSTS.map((p) => p.cat)))],
    [],
  );
  const [active, setActive] = useState("Semua");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const selectRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);

  const countFor = (k: string) =>
    k === "Semua"
      ? POSTS.length
      : POSTS.filter((p) => p.cat === k).length;
  const filteredKinds = kinds.filter((k) =>
    k.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const filteredPosts = POSTS.filter(
    (p) => active === "Semua" || p.cat === active,
  );
  const showFeatured = active === "Semua" && POSTS.length > 0;
  const featured = POSTS[0];
  const grid = showFeatured ? POSTS.slice(1) : filteredPosts;
  const figOf = (p: Post) =>
    String(POSTS.findIndex((x) => x.slug === p.slug) + 1).padStart(2, "0");

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();
    const onDocClick = (e: MouseEvent) => {
      if (!selectRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  return (
    <div className="art">
      <div className="karya-filter karya-filter--select">
        <div
          className="karya-select"
          ref={selectRef}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setOpen(false);
              triggerRef.current?.focus();
            }
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            className="karya-select-trigger"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label="Filter kategori artikel"
            onClick={() =>
              setOpen((v) => {
                if (!v) setQuery("");
                return !v;
              })
            }
          >
            <span className="karya-select-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path
                  d={CAT_ICON[active] ?? CAT_ICON.Semua}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="karya-select-label">{active}</span>
            <span className="karya-select-count">{countFor(active)}</span>
            <svg
              className="karya-select-chev"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="m6 9 6 6 6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {open && (
            <div className="karya-select-menu">
              <div className="karya-select-search">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4.2-4.2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <input
                  ref={searchRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari kategori..."
                  aria-label="Cari kategori artikel"
                  autoComplete="off"
                />
              </div>
              <div
                className="karya-select-list"
                role="listbox"
                aria-label="Kategori artikel"
              >
                {filteredKinds.length === 0 && (
                  <p className="karya-select-empty">
                    Kategori tidak ditemukan.
                  </p>
                )}
                {filteredKinds.map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="option"
                    aria-selected={active === k}
                    className={`karya-select-opt${active === k ? " is-active" : ""}`}
                    onClick={() => {
                      setActive(k);
                      setOpen(false);
                      setQuery("");
                      triggerRef.current?.focus();
                    }}
                  >
                    <span className="karya-select-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" focusable="false">
                        <path
                          d={CAT_ICON[k] ?? CAT_ICON.Semua}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="karya-select-label">{k}</span>
                    <span className="karya-select-count">{countFor(k)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {active !== "Semua" && (
          <button
            type="button"
            className="karya-reset"
            onClick={() => {
              setActive("Semua");
              setOpen(false);
              setQuery("");
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M4 12a8 8 0 1 0 2.3-5.7M4 4v5h5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Reset
          </button>
        )}
      </div>

      {showFeatured && featured && (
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
      )}

      {grid.length > 0 ? (
        <div className="art-grid">
          {grid.map((p) => (
            <Link key={p.slug} href={`/artikel/${p.slug}`} className="art-card">
              <div className="art-card-top">
                <span className="art-card-fig">{figOf(p)}</span>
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
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3v5ZM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3v5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Konsultasi Sekarang
        </Link>
      </div>
    </div>
  );
}
