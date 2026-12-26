"use client";

import { useMemo, useState } from "react";
import { CASES } from "@/lib/content";

/** Grid karya dengan filter kategori. */
export default function KaryaGrid() {
  const kinds = useMemo(
    () => ["Semua", ...Array.from(new Set(CASES.map((c) => c.kind)))],
    [],
  );
  const [active, setActive] = useState("Semua");
  const list = CASES.filter((c) => active === "Semua" || c.kind === active);

  return (
    <div className="karya-list">
      <div className="karya-filter" role="tablist" aria-label="Filter kategori karya">
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={active === k}
            className={`karya-chip${active === k ? " is-active" : ""}`}
            onClick={() => setActive(k)}
          >
            {k}
            <span>
              {k === "Semua"
                ? CASES.length
                : CASES.filter((c) => c.kind === k).length}
            </span>
          </button>
        ))}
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
