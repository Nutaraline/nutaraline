"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { CatalogModel } from "@/lib/gateway/types";
import ModelLogo from "@/components/model-logo";

const TABS = [
  { key: "text", label: "Teks" },
  { key: "image", label: "Gambar" },
  { key: "video", label: "Video" },
  { key: "decision", label: "Decision" },
] as const;

type TabKey = (typeof TABS)[number]["key"];
type SortKey = "users" | "requests" | "tokens" | "name";

const SORTS: Array<{ key: SortKey; label: string; icon: "users" | "pulse" | "tokens" | "az" }> = [
  { key: "users", label: "Pengguna terbanyak", icon: "users" },
  { key: "requests", label: "Request terbanyak", icon: "pulse" },
  { key: "tokens", label: "Token terbanyak", icon: "tokens" },
  { key: "name", label: "Nama A–Z", icon: "az" },
];

const fmt = (n: number) => n.toLocaleString("id-ID");

function TabIcon({ kind }: { kind: TabKey }) {
  if (kind === "image") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="8.5" cy="9.5" r="1.6" fill="currentColor" />
        <path d="m4 17 5-5 4 4 3-3 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "video") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="13" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="m16 10 5-3v10l-5-3v-4Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "decision") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="m4 7 2 2 3-3M4 13l2 2 3-3M4 19l2 2 3-3M12 7h8M12 13h8M12 19h8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M9 8h6M9 12h6M9 16h4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function MiniIcon({
  kind,
}: {
  kind:
    | "cube"
    | "in"
    | "out"
    | "clock"
    | "users"
    | "pulse"
    | "tokens"
    | "az"
    | "brain"
    | "eye"
    | "tool"
    | "text"
    | "audio"
    | "video"
    | "pdf";
}) {
  const paths: Record<typeof kind, string> = {
    cube: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z",
    in: "M12 4v12m0 0 4-4m-4 4-4-4M5 20h14",
    out: "M12 20V8m0 0 4 4m-4-4-4 4M5 4h14",
    clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
    pulse: "M3 12h4l3-8 4 16 3-8h4",
    tokens: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
    az: "M4 17l4-9 4 9M5 14h6M16 8h5M16 12h4M16 16h5",
    brain:
      "M10 3a3 3 0 0 0-3 3v1a3 3 0 0 0 0 6v1a3 3 0 0 0 3 3h1V3h-1Zm4 0a3 3 0 0 1 3 3v1a3 3 0 0 1 0 6v1a3 3 0 0 1-3 3h-1V3h1Z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
    tool: "m14 6 4 4m-9 4-6 6 2 2 6-6m-2-2c-5-6 1-12 5-10l-3 3 4 4 3-3c2 4-4 10-9 6",
    text: "M4 7h16M12 7v12M8 19h8",
    audio: "M4 12v4M8 8v12M12 4v16M16 8v12M20 12v4",
    video: "M3 5h13v14H3zM16 10l5-3v10l-5-3",
    pdf: "M6 3h9l4 4v14H6zM14 3v5h5",
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[kind]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Daftar semua model tersedia (tab Model): filter kategori, sort, harga, pemakaian 24 jam. */
export default function GatewayModelCatalog({
  catalog,
}: {
  catalog: CatalogModel[];
}) {
  const [tab, setTab] = useState<TabKey>("text");
  const [sort, setSort] = useState<SortKey>("name");
  const [sortOpen, setSortOpen] = useState(false);
  const [query, setQuery] = useState("");
  const sortRef = useRef<HTMLDivElement | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copyId = async (value: string, key = value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(key);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!sortOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [sortOpen]);

  const list = useMemo(() => {
    let items = catalog;
    if (tab === "text") items = items.filter((m) => m.kind === "text");
    else if (tab === "image") items = items.filter((m) => m.kind === "image");
    else if (tab === "video") items = items.filter((m) => m.kind === "video");
    else items = items.filter((m) => m.kind === "decision");

    const q = query.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.id.toLowerCase().includes(q),
      );
    }

    const copy = [...items];
    copy.sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name, "id");
      return (b[sort] ?? 0) - (a[sort] ?? 0);
    });
    return copy;
  }, [catalog, tab, sort, query]);

  return (
    <div className="gw-mc">
      <div className="gw-mc-head">
        <h3 className="gw-recent-title">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          Model Tersedia
          <span className="gw-mc-count">{list.length} Model</span>
        </h3>
        <div className="gw-mc-search">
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
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari model..."
            aria-label="Cari model"
            autoComplete="off"
          />
        </div>
      </div>

      <div className="gw-mc-toolbar">
        <div className="gw-mc-tabs" role="group" aria-label="Kategori model">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              className={`gw-mc-tab${tab === t.key ? " is-active" : ""}`}
              aria-pressed={tab === t.key}
              onClick={() => setTab(t.key)}
            >
              <TabIcon kind={t.key} />
              {t.label}
            </button>
          ))}
        </div>
        <div className="gw-mc-sort" ref={sortRef}>
          <span>Urutkan</span>
          <button
            type="button"
            className="gw-mc-sort-btn"
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
            onClick={() => setSortOpen((v) => !v)}
          >
            <MiniIcon kind={SORTS.find((s) => s.key === sort)?.icon ?? "users"} />
            <b>{SORTS.find((s) => s.key === sort)?.label}</b>
            <span className={`gw-mc-sort-caret${sortOpen ? " is-open" : ""}`} aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
          {sortOpen && (
            <div className="gw-mc-sort-menu" role="listbox" aria-label="Urutkan model">
              {SORTS.map((s) => {
                const active = s.key === sort;
                return (
                  <button
                    key={s.key}
                    type="button"
                    role="option"
                    aria-selected={active}
                    className={`gw-mc-sort-opt${active ? " is-active" : ""}`}
                    onClick={() => {
                      setSort(s.key);
                      setSortOpen(false);
                    }}
                  >
                    <MiniIcon kind={s.icon} />
                    <span>{s.label}</span>
                    {active && (
                      <svg className="gw-mc-sort-check" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="gw-mc-scroll" tabIndex={0} role="region" aria-label="Model Tersedia">
        <table className="gw-mc-table">
          <thead>
            <tr>
              <th scope="col">
                <span className="gw-mc-th">
                  <MiniIcon kind="tokens" />
                  Model
                </span>
              </th>
              <th scope="col" className="num">
                <span className="gw-mc-th">
                  <MiniIcon kind="in" />
                  Input / juta token
                </span>
              </th>
              <th scope="col" className="num">
                <span className="gw-mc-th">
                  <MiniIcon kind="out" />
                  Output / juta token
                </span>
              </th>
              <th scope="col" className="num">
                <span className="gw-mc-th">
                  <MiniIcon kind="clock" />
                  Pemakaian / 24 jam
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {list.map((m) => (
              <tr key={m.id}>
                <td className="gw-mc-model">
                  <span className="gw-mc-ico" aria-hidden="true">
                    <ModelLogo id={m.id} logo={m.logo} />
                  </span>
                  <div className="gw-mc-model-main">
                    <span className="gw-mc-name">{m.name}</span>
                    <button
                      type="button"
                      className="gw-mc-id"
                      onClick={() => copyId(m.id)}
                      title="Salin model ID"
                      aria-label={`Salin model ID ${m.id}`}
                    >
                      <code>{m.id}</code>
                      {copiedId === m.id ? (
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                          <path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                          <rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                          <path d="M5 15V6a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                      )}
                    </button>
                    <span className="gw-mc-badges">
                      {m.kind === "decision"
                        ? m.modalities.map((mod) => {
                            const kind =
                              mod === "Vision"
                                ? "eye"
                                : mod === "Audio"
                                  ? "audio"
                                  : mod === "Video"
                                    ? "video"
                                    : mod === "PDF"
                                      ? "pdf"
                                      : "text";
                            return (
                              <em key={mod}>
                                <MiniIcon kind={kind} />
                                {mod}
                              </em>
                            );
                          })
                        : (
                          <>
                            {m.reasoning && (
                              <em>
                                <MiniIcon kind="brain" />
                                Reasoning
                              </em>
                            )}
                            {m.vision && (
                              <em>
                                <MiniIcon kind="eye" />
                                Vision
                              </em>
                            )}
                            {m.tools && (
                              <em>
                                <MiniIcon kind="tool" />
                                Tools
                              </em>
                            )}
                          </>
                        )}
                    </span>
                    <span className="gw-mc-meta">
                      <button
                        type="button"
                        className="gw-mc-meta-btn"
                        onClick={() =>
                          copyId(String(m.contextWindow), `${m.id}::ctx`)
                        }
                        title="Salin ukuran konteks"
                        aria-label={`Salin ukuran konteks ${m.contextWindow} token`}
                      >
                        <span>
                          Konteks: <b>{fmt(m.contextWindow)}</b> token
                        </span>
                        {copiedId === `${m.id}::ctx` ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                            <path d="M5 15V6a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                          </svg>
                        )}
                      </button>
                      {m.maxOutput > 0 && (
                        <button
                          type="button"
                          className="gw-mc-meta-btn"
                          onClick={() =>
                            copyId(String(m.maxOutput), `${m.id}::out`)
                          }
                          title="Salin output maksimum"
                          aria-label={`Salin output maksimum ${m.maxOutput} token`}
                        >
                          <span>
                            Output maks: <b>{fmt(m.maxOutput)}</b> token
                          </span>
                          {copiedId === `${m.id}::out` ? (
                            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                              <path d="M20 6 9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                              <rect x="9" y="9" width="11" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                              <path d="M5 15V6a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                            </svg>
                          )}
                        </button>
                      )}
                    </span>
                  </div>
                </td>
                <td className="num gw-mc-price">
                  <b>Rp {fmt(m.inputPrice)}</b>
                  {typeof m.unlimitedInput === "number" && (
                    <span>NutaraPass: Rp {fmt(m.unlimitedInput)}</span>
                  )}
                </td>
                <td className="num gw-mc-price">
                  <b>Rp {fmt(m.outputPrice)}</b>
                  {typeof m.unlimitedOutput === "number" && (
                    <span>NutaraPass: Rp {fmt(m.unlimitedOutput)}</span>
                  )}
                </td>
                <td className="num gw-mc-usage gw-mc-usage-stack">
                  <span>
                    <b>{fmt(m.users)}</b> Pengguna
                    <MiniIcon kind="users" />
                  </span>
                  <span>
                    <b>{fmt(m.requests)}</b> Request
                    <MiniIcon kind="pulse" />
                  </span>
                  <span>
                    <b>{fmt(m.tokens)}</b> Token
                    <MiniIcon kind="tokens" />
                  </span>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr>
                <td colSpan={4} className="gw-mc-empty">
                  {query.trim()
                    ? "Tidak ada model yang cocok dengan pencarian."
                    : "Tidak ada model untuk kategori ini."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
