"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CASES } from "@/lib/content";

const KIND_ICON: Record<string, string> = {
  Semua: "M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z",
  Retail: "M4 9h16l-1-4H5L4 9Zm1 0v10h14V9M9 19v-5h6v5",
  Publik: "M12 3 4 7v13h16V7l-8-4Zm-3 8h2v2H9v-2Zm4 0h2v2h-2v-2Zm-4 4h2v2H9v-2Zm4 0h2v2h-2v-2Z",
  Logistik: "M3 6h11v10H3V6Zm11 3h4l3 3v4h-7V9ZM7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  Jasa: "M4 8h16v11H4V8Zm5 0V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2",
};

/** Grid karya dengan filter kategori. */
export default function KaryaGrid() {
  const kinds = useMemo(
    () => ["Semua", ...Array.from(new Set(CASES.map((c) => c.kind)))],
    [],
  );
  const [active, setActive] = useState("Semua");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const selectRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const list = CASES.filter((c) => active === "Semua" || c.kind === active);
  const countFor = (k: string) =>
    k === "Semua"
      ? CASES.length
      : CASES.filter((c) => c.kind === k).length;
  const filteredKinds = kinds.filter((k) =>
    k.toLowerCase().includes(query.trim().toLowerCase()),
  );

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
    <div className="karya-list">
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
            aria-label="Filter kategori karya"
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
                  d={KIND_ICON[active] ?? KIND_ICON.Semua}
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
                  aria-label="Cari kategori karya"
                  autoComplete="off"
                />
              </div>
              <div className="karya-select-list" role="listbox" aria-label="Kategori karya">
                {filteredKinds.length === 0 && (
                  <p className="karya-select-empty">Kategori tidak ditemukan.</p>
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
                          d={KIND_ICON[k] ?? KIND_ICON.Semua}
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

      <div className="karya-grid">
        {list.map((c) => (
          <article className="karya-card" key={c.fig}>
            <div className="karya-visual">
              <span className="karya-fig">{c.fig}</span>
              <span className="karya-kind">{c.kind}</span>
              <span className="karya-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path
                    d="M4 19V5m0 14h16M8 15l3-4 3 3 4-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
            <div className="karya-body">
              <h3>{c.title}</h3>
              <div className="karya-meta">
                {[...c.meta]
                  .sort((a, b) => {
                    const ya = /^\d{4}$/.test(a) ? 0 : 1;
                    const yb = /^\d{4}$/.test(b) ? 0 : 1;
                    return ya - yb;
                  })
                  .map((m) => (
                    <span key={m}>{m}</span>
                  ))}
              </div>
              <p>{c.desc}</p>
              <ul className="karya-result">
                {c.result.map((r) => (
                  <li key={r}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path
                        d="M20 6 9 17l-5-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
