"use client";

import { Icon as Ico } from "@/components/ui/icon";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { DOC_SLUGS } from "@/lib/docs-slugs";
import { sanitizeHtml } from "@/lib/sanitize-html";
import type { CatalogModel } from "@/lib/gateway/types";
import DocsModels from "@/components/gateway-docs-models";
import DocsMediaModels from "@/components/gateway-docs-media-models";

type DocsSection = { id: string; title: string; html: string };

const ICONS: Record<string, string> = {
  quickstart: "m13 2-9 12h7l-1 8L21 9h-8V2Z",
  sdks: "m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16",
  clients: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm9 4-2 1m-14-1-2 1m10-9-1 2m-2 14 1-2",
  models: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM3.5 7.5 12 12l8.5-4.5M12 12v9",
  "media-generation": "M3 5h18v14H3V5Zm3 10 4-4 3 3 3-3 4 4M8 9h.01",
  decisions: "m4 7 2 2 3-3M4 13l2 2 3-3M12 7h8M12 13h8M12 19h8",
  reference: "M4 5h16v14H4V5Zm4 4h8M8 13h8",
  billing: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
  "key-help": "M14 7a4 4 0 1 1-3.5 5.9L4 19.4V21h2.6l1.2-1.2V19h1.2l1-1v-1.2l1.2-1.2A4 4 0 0 0 14 7Zm1.5 2h.01",
  errors: "M12 3 2 20h20L12 3Zm0 6v5m0 3v.01",
  perubahan: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
};


const COPY_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9V9ZM5 15V4h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Tambahkan ikon + label span pada semua tombol Salin di konten dokumentasi. */
const STATUS_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DOWNLOAD_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/** Tambahkan ikon + label span pada tombol Salin dan tautan aksi media. */
function decorateCopyButtons(html: string) {
  return html
    .replace(
      /(<button[^>]*class="[^"]*\bcopy\b[^"]*"[^>]*>)Salin(<\/button>)/g,
      `$1${COPY_ICON}<span class="copy-label">Salin</span>$2`,
    )
    .replace(
      /(<a[^>]*class="[^"]*docs-action-btn[^"]*"[^>]*href="(?:\/gateway\/dokumen\/05)?#media-status"[^>]*>)(?!<svg)/g,
      `$1${STATUS_ICON}`,
    )
    .replace(
      /(<a[^>]*class="[^"]*docs-action-btn[^"]*"[^>]*href="(?:\/gateway\/dokumen\/05)?#media-result"[^>]*>)(?!<svg)/g,
      `$1${DOWNLOAD_ICON}`,
    );
}

/** Dokumentasi lengkap /gateway/dokumen: hero, TOC sticky, section cards. */
export default function GatewayDocs({
  hero,
  sections,
  models = [],
  mediaModels = [],
  activeId: activeIdProp,
  basePath = "/gateway/dokumen",
}: {
  hero: string;
  sections: DocsSection[];
  models?: CatalogModel[];
  mediaModels?: CatalogModel[];
  activeId?: string;
  basePath?: string;
}) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const skipScroll = useRef(true);
  const activeId = activeIdProp ?? sections[0]?.id ?? "";

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onClick = async (e: MouseEvent) => {
      const goto = (e.target as HTMLElement).closest<HTMLElement>("[data-goto]");
      if (goto && root.contains(goto)) {
        const id = goto.dataset.goto;
        if (id) {
          const slug = DOC_SLUGS[id];
          if (slug) router.push(`${basePath}/${slug}`);
        }
        return;
      }
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
        "button.copy[data-copy]",
      );
      if (!btn || !root.contains(btn)) return;
      const id = btn.dataset.copy;
      if (!id) return;
      const target = root.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent ?? "");
        const label = btn.querySelector<HTMLElement>(".copy-label") ?? btn;
        const prev = label.textContent;
        label.textContent = "Tersalin";
        setTimeout(() => {
          label.textContent = prev ?? "Salin";
        }, 1500);
      } catch {
        /* ignore */
      }
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  // Dukung tautan dalam halaman seperti /gateway/dokumen/05#media-status.
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.slice(1));
    if (!hash) return;
    const t = setTimeout(() => {
      const el = document.getElementById(hash);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 112;
      window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
    }, 80);
    return () => clearTimeout(t);
  }, [activeId]);

  useEffect(() => {
    if (activeId === "quickstart") {
      const first = skipScroll.current;
      skipScroll.current = false;
      window.scrollTo({ top: 0, behavior: first ? "auto" : "smooth" });
      return;
    }
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    const el = layoutRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 112;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [activeId]);

  return (
    <div className="gw-docs" ref={rootRef}>
      <div className="gw-docs-layout" ref={layoutRef}>
        <aside className="gw-docs-toc" aria-label="Daftar isi dokumentasi">
          <span className="gw-docs-toc-label">Daftar Isi</span>
          <nav>
            {sections.map((s, i) => (
              <button
                type="button"
                key={s.id}
                onClick={() => {
                  const slug = DOC_SLUGS[s.id];
                  if (slug) router.push(`${basePath}/${slug}`);
                }}
                aria-current={activeId === s.id ? "true" : undefined}
                className={activeId === s.id ? "is-active" : undefined}
              >
                <span className="gw-docs-toc-no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Ico d={ICONS[s.id] ?? "M5 12h14"} />
                <span className="gw-docs-toc-text">{s.title}</span>
              </button>
            ))}
          </nav>
        </aside>

        <div className="gw-docs-content">
          {(() => {
            const idx = Math.max(
              0,
              sections.findIndex((s) => s.id === activeId),
            );
            const s = sections[idx];
            if (!s) return null;
            const prev = sections[idx - 1];
            const next = sections[idx + 1];
            return (
              <>
                <section key={s.id} id={s.id} className="gw-docs-sec">
                  <header className="gw-docs-sec-head">
                    <span className="gw-docs-sec-no">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="gw-docs-sec-ico">
                      <Ico d={ICONS[s.id] ?? "M5 12h14"} />
                    </span>
                    <h2>{s.title}</h2>
                  </header>
                  <div className="gw-docs-sec-body">
                    {s.id === "quickstart" && (
                      <div
                        className="gw-docs-inline-hero"
                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(hero) }}
                      />
                    )}
                    {s.id === "models" ? (
                      <DocsModels models={models} />
                    ) : (
                      <>
                        <div
                          dangerouslySetInnerHTML={{
                            __html: decorateCopyButtons(sanitizeHtml(s.html)),
                          }}
                        />
                        {s.id === "media-generation" && (
                          <DocsMediaModels models={mediaModels} />
                        )}
                      </>
                    )}
                  </div>
                </section>
                <nav className="gw-docs-nav" aria-label="Navigasi dokumentasi">
                  {prev ? (
                    <button
                      type="button"
                      onClick={() => {
                        const slug = DOC_SLUGS[prev.id];
                        if (slug) router.push(`${basePath}/${slug}`);
                      }}
                    >
                      <svg
                        className="gw-docs-arrow"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path
                          d="M19 12H5m6-6-6 6 6 6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="gw-docs-nav-text">
                        <span>Sebelumnya</span>
                        <b>{prev.title}</b>
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {next ? (
                    <button
                      type="button"
                      className="is-next"
                      onClick={() => {
                        const slug = DOC_SLUGS[next.id];
                        if (slug) router.push(`${basePath}/${slug}`);
                      }}
                    >
                      <span className="gw-docs-nav-text">
                        <span>Berikutnya</span>
                        <b>{next.title}</b>
                      </span>
                      <svg
                        className="gw-docs-arrow"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path
                          d="M5 12h14m-6-6 6 6-6 6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  ) : (
                    <span />
                  )}
                </nav>
              </>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
