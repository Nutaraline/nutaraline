"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ArchivedModel, CatalogModel } from "@/lib/gateway/types";
import ModelLogo from "@/components/model-logo";

const fmt = (n: number) => n.toLocaleString("id-ID");

const fmtJuta = (n: number) =>
  `${(n / 1e6).toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} jt`;

const fmtPct = (n: number) =>
  `${n.toLocaleString("id-ID", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}%`;

const parseDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
};

const fmtLongDate = (iso: string) => {
  const d = parseDate(iso);
  if (!d) return iso;
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
};

const dayShort = (d: HistoryDay) =>
  d.label ??
  fmtShortDate(d.date);

const dayLong = (d: HistoryDay) =>
  d.label ? `${fmtLongDate(d.date)} · ${d.label} WIB` : fmtLongDate(d.date);

const fmtShortDate = (iso: string) => {
  const d = parseDate(iso);
  if (!d) return iso;
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
};

type HistoryDay = ArchivedModel["dailyUsage"][number] & { label?: string };

type HistoryItem = Omit<ArchivedModel, "dailyUsage"> & {
  isArchived: boolean;
  scope: string;
  dailyUsage: HistoryDay[];
};

type PerfLike = {
  id: string;
  requests: number;
  tokens: number;
  hourly: Array<{
    start: number;
    end: number;
    requests: number;
    tokens: number;
    promptTokens?: number;
    completionTokens?: number;
  }>;
};

const hourLabel = (ts: number) => {
  const d = new Date(ts * 1000);
  return d.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
};

const isoDate = (ts: number) =>
  new Date(ts * 1000).toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });

/** Riwayat katalog: pilih model (aktif & arsip), lihat token/request, proporsi, dan aktivitas harian. */
export default function GatewayArchiveHistory({
  archived,
  models,
  perf,
}: {
  archived: ArchivedModel[];
  models: CatalogModel[];
  perf: PerfLike[];
}) {
  const items = useMemo<HistoryItem[]>(() => {
    const arch: HistoryItem[] = archived.map((a) => ({
      ...a,
      isArchived: true,
      scope: "Seluruh periode",
    }));
    const seen = new Set(arch.map((a) => a.id));
    const perfMap = new Map(perf.map((p) => [p.id, p]));
    const act: HistoryItem[] = models
      .filter((m) => !seen.has(m.id))
      .map((m) => {
        const p = perfMap.get(m.id);
        const hourly = [...(p?.hourly ?? [])].sort((a, b) => a.start - b.start);
        const inputTokens = hourly.reduce(
          (sum, h) => sum + (h.promptTokens ?? 0),
          0,
        );
        const outputTokens = hourly.reduce(
          (sum, h) => sum + (h.completionTokens ?? 0),
          0,
        );
        const hourlyTokens = hourly.reduce((sum, h) => sum + h.tokens, 0);
        const totalTokens = Math.max(m.tokens, hourlyTokens);
        const dailyUsage: HistoryDay[] = hourly.map((h) => ({
          date: isoDate(h.start),
          label: hourLabel(h.start),
          inputTokens: h.promptTokens ?? 0,
          outputTokens: h.completionTokens ?? 0,
          tokens: h.tokens,
          requests: h.requests,
        }));
        return {
          id: m.id,
          name: m.name,
          logo: m.logo,
          inputTokens,
          outputTokens,
          legacyTokens: Math.max(0, totalTokens - inputTokens - outputTokens),
          requests: p?.requests ? Math.max(p.requests, m.requests) : m.requests,
          inputPrice: m.inputPrice,
          outputPrice: m.outputPrice,
          dailyUsage,
          isArchived: false,
          scope: "24 jam",
        };
      });
    return [...arch, ...act].sort((a, b) => a.name.localeCompare(b.name, "id"));
  }, [archived, models, perf]);
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const selectRef = useRef<HTMLDivElement | null>(null);
  const [hoverDay, setHoverDay] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = items.find((m) => m.id === selectedId) ?? items[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (m) =>
        m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q),
    );
  }, [items, query]);

  if (!active) return null;

  const total =
    active.inputTokens + active.outputTokens + active.legacyTokens;
  const split = active.inputTokens + active.outputTokens;
  const inputPct = split > 0 ? (active.inputTokens / split) * 100 : 0;
  const outputPct = split > 0 ? (active.outputTokens / split) * 100 : 0;

  const days = active.isArchived
    ? active.dailyUsage.slice(-14)
    : active.dailyUsage;
  const maxDay = Math.max(...days.map((d) => d.tokens), 1);
  const rangeStart = active.dailyUsage[0]?.date ?? "";
  const rangeEnd = active.dailyUsage[active.dailyUsage.length - 1]?.date ?? "";
  const dayKey = (d: HistoryDay, i: number) =>
    `${d.date}-${d.label ?? i}`;
  const hoveredIdx = days.findIndex((d, i) => dayKey(d, i) === hoverDay);
  const hovered = hoveredIdx >= 0 ? days[hoveredIdx] : undefined;

  return (
    <div className="gw-arc">
      <div className="gw-arc-topbar">
        <span className="gw-arc-eyebrow">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Riwayat Katalog
        </span>
          <div className="gw-arc-picker" ref={selectRef}>
            <button
              type="button"
              className="gw-arc-picker-btn"
              aria-haspopup="listbox"
              aria-expanded={open}
              onClick={() => {
                setOpen((v) => !v);
                setQuery("");
              }}
            >
              <span className="gw-arc-logo" aria-hidden="true">
                <ModelLogo id={active.id} logo={active.logo} />
              </span>
              <span className="gw-arc-picker-text">
                <b>{active.name}</b>
                <code>{active.id}</code>
              </span>
              <svg
                className={`gw-arc-caret${open ? " is-open" : ""}`}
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
              <div className="gw-arc-menu">
                <input
                  type="search"
                  className="gw-arc-search"
                  placeholder="Cari model…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Cari model"
                  autoFocus
                />
                <div className="gw-arc-list" role="listbox" aria-label="Pilih model">
                  {filtered.map((m) => {
                    const isActive = m.id === active.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        className={`gw-arc-opt${isActive ? " is-active" : ""}`}
                        onClick={() => {
                          setSelectedId(m.id);
                          setOpen(false);
                          setHoverDay(null);
                        }}
                      >
                        <span className="gw-arc-logo" aria-hidden="true">
                          <ModelLogo id={m.id} logo={m.logo} />
                        </span>
                        <span className="gw-arc-opt-text">
                          <b>{m.name}</b>
                          <code>{m.id}</code>
                        </span>
                        {isActive && (
                          <svg
                            className="gw-arc-check"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            focusable="false"
                          >
                            <path
                              d="M20 6 9 17l-5-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </button>
                    );
                  })}
                  {filtered.length === 0 && (
                    <p className="gw-arc-empty">Tidak ada model yang cocok.</p>
                  )}
                </div>
              </div>
            )}
          </div>

      </div>

      <div className="gw-arc-head">
        <div className="gw-arc-head-main">
          <h3 className="gw-arc-title">{active.name}</h3>
          <div className="gw-arc-meta">
            <span className="gw-arc-tag is-status">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M3 5h18v4H3V5Zm2 4h14v11H5V9Zm4 4h6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Status <b>{active.isArchived ? "Arsip" : "Aktif"}</b>
            </span>
            <span className="gw-arc-tag is-scope">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path
                  d="M3 12h18M12 3c2.5 2.5 3.5 5.6 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.6-3.5-9s1-6.5 3.5-9Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </svg>
              Cakupan data <b>{active.scope}</b>
            </span>
            <span
              className={`gw-arc-status${active.isArchived ? "" : " is-live"}`}
            >
              {active.isArchived ? (
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m6 6 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m8 12 2.5 2.5L16 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              {active.isArchived
                ? "Tidak tersedia untuk request baru"
                : "Tersedia untuk request baru"}
            </span>
          </div>
        </div>
      </div>

      <div className="gw-arc-body">
        <div className="gw-arc-main">
          <div className="gw-arc-top">
            <div className="gw-arc-hero">
              <span className="gw-arc-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Token berhasil diproses
              </span>
              <strong className="gw-arc-big">{fmt(total)}</strong>
            </div>
            <div className="gw-arc-req">
              <span className="gw-arc-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  />
                  <path
                    d="m8 12 2.5 2.5L16 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Request berhasil
              </span>
              <strong className="gw-arc-req-num">{fmt(active.requests)}</strong>
            </div>
          </div>

          <div className="gw-arc-cells">
            <div>
              <span className="gw-arc-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M12 4v12m0 0 4-4m-4 4-4-4M5 20h14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Input diproses
              </span>
              <b>{fmt(active.inputTokens)}</b>
            </div>
            <div>
              <span className="gw-arc-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M12 20V8m0 0 4 4m-4-4-4 4M5 4h14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Output diproses
              </span>
              <b>{fmt(active.outputTokens)}</b>
            </div>
            <div>
              <span className="gw-arc-label">Riwayat tanpa rincian</span>
              <b>{fmt(active.legacyTokens)}</b>
            </div>
          </div>

          <div className="gw-arc-prop-head">
            <span>Proporsi Input / Output</span>
            <em>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M4 20h16M6 16l4-8 4 5 4-9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Skala linear · nilai penuh di atas
            </em>
          </div>
          <div className="gw-arc-prop">
            <div className="gw-arc-prop-row">
              <span className="gw-arc-prop-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M12 4v12m0 0 4-4m-4 4-4-4M5 20h14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Input
              </span>
              <span className="gw-arc-prop-val">
                <b>{fmt(active.inputTokens)}</b> token
              </span>
              <span className="gw-arc-prop-pct">{fmtPct(inputPct)}</span>
            </div>
            <div className="gw-arc-bar">
              <i
                className="is-input"
                style={{ width: `${Math.max(inputPct, inputPct > 0 ? 1 : 0)}%` }}
              />
            </div>
            <div className="gw-arc-prop-row">
              <span className="gw-arc-prop-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M12 20V8m0 0 4 4m-4-4-4 4M5 4h14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Output
              </span>
              <span className="gw-arc-prop-val">
                <b>{fmt(active.outputTokens)}</b> token
              </span>
              <span className="gw-arc-prop-pct">{fmtPct(outputPct)}</span>
            </div>
            <div className="gw-arc-bar">
              <i
                className="is-output"
                style={{
                  width: `${Math.max(outputPct, outputPct > 0 ? 1.2 : 0)}%`,
                }}
              />
            </div>
          </div>

          <div className="gw-arc-act-head">
            <span className="gw-arc-act-title">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M3 12h4l2.5-7 5 14 2.5-7h4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {active.isArchived
                ? "Aktivitas sebelum diarsipkan"
                : "Aktivitas 24 jam terakhir"}
            </span>
            <em>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="4" y="5" width="16" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="M8 3v4m8-4v4M4 10h16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              {active.isArchived ? (
                <>
                  {rangeStart ? fmtLongDate(rangeStart) : "—"} –{" "}
                  {rangeEnd ? fmtLongDate(rangeEnd) : "—"}
                </>
              ) : (
                "24 jam terakhir"
              )}
            </em>
          </div>
          {days.length > 0 ? (
            <>
          <div className="gw-arc-chart">
            <div className="gw-arc-yaxis" aria-hidden="true">
              <span>{fmtJuta(maxDay)}</span>
              <span>{fmtJuta(maxDay / 2)}</span>
              <span>0</span>
            </div>
            <div className="gw-arc-plot">
              <div className="gw-arc-grid" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <svg
                className="gw-arc-svg"
                viewBox="0 0 1000 240"
                preserveAspectRatio="none"
                role="list"
                aria-label="Aktivitas harian sebelum diarsipkan"
              >
                <defs>
                  <linearGradient id="gwArcFront" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5f97ff" />
                    <stop offset="55%" stopColor="#1a6bff" />
                    <stop offset="100%" stopColor="#0057ff" />
                  </linearGradient>
                  <linearGradient id="gwArcTop" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#c5daff" />
                    <stop offset="100%" stopColor="#a3c3ff" />
                  </linearGradient>
                  <linearGradient id="gwArcSide" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2456dc" />
                    <stop offset="100%" stopColor="#163ba8" />
                  </linearGradient>
                </defs>
                {days.map((d, i) => {
                  const slot = 1000 / Math.max(1, days.length);
                  const gap = slot * 0.3;
                  const bw = slot - gap;
                  const x = i * slot + gap / 2;
                  const h = Math.max(4, (d.tokens / maxDay) * 218);
                  const y = 232 - h;
                  const dx = 8;
                  const dy = 7;
                  const dk = dayKey(d, i);
                  const isHover = hoverDay === dk;
                  return (
                    <g
                      key={dk}
                      role="listitem"
                      tabIndex={0}
                      className={`gw-arc-g${isHover ? " is-hover" : ""}`}
                      aria-label={`${dayLong(d)}: ${fmt(d.tokens)} token, ${fmt(d.requests)} request`}
                      onMouseEnter={() => setHoverDay(dk)}
                      onMouseLeave={() => setHoverDay(null)}
                      onFocus={() => setHoverDay(dk)}
                      onBlur={() => setHoverDay(null)}
                    >
                      <title>
                        {`${dayShort(d)} · ${fmt(d.tokens)} token · ${fmt(d.requests)} request`}
                      </title>
                      <polygon
                        className="gw-arc-face-side"
                        points={`${x + bw},${y} ${x + bw + dx},${y - dy} ${x + bw + dx},${y + h - dy} ${x + bw},${y + h}`}
                      />
                      <rect
                        className="gw-arc-face-front"
                        x={x}
                        y={y}
                        width={bw}
                        height={h}
                        rx={2}
                        fill="url(#gwArcFront)"
                      />
                      <polygon
                        className="gw-arc-face-top"
                        points={`${x},${y} ${x + dx},${y - dy} ${x + bw + dx},${y - dy} ${x + bw},${y}`}
                        fill="url(#gwArcTop)"
                      />
                    </g>
                  );
                })}
              </svg>
              <div className="gw-arc-xaxis" aria-hidden="true">
                <span>{days[0] ? dayShort(days[0]) : ""}</span>
                <span>{days[Math.floor(days.length / 2)] ? dayShort(days[Math.floor(days.length / 2)]) : ""}</span>
                <span>{days[days.length - 1] ? dayShort(days[days.length - 1]) : ""}</span>
              </div>
            </div>
          </div>
          <p className="gw-arc-caption">
            {hovered ? (
              <>
                <span className="gw-arc-cap-item">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <b>{fmt(hovered.tokens)}</b> Token berhasil diproses
                </span>
                <span className="gw-arc-cap-item">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M3 12h4l2.5-7 5 14 2.5-7h4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <b>{fmt(hovered.requests)}</b> Request
                </span>
                <span className="gw-arc-cap-item">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <rect
                      x="4"
                      y="5"
                      width="16"
                      height="16"
                      rx="2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M8 3v4m8-4v4M4 10h16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                  <b>{dayLong(hovered)}</b>
                </span>
              </>
            ) : (
              <>
                <span className="gw-arc-cap-item">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <b>{fmt(total)}</b> Token berhasil diproses
                </span>
                <span className="gw-arc-cap-item">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M3 12h4l2.5-7 5 14 2.5-7h4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <b>{fmt(active.requests)}</b> Request
                </span>
                <span className="gw-arc-cap-item">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <rect
                      x="4"
                      y="5"
                      width="16"
                      height="16"
                      rx="2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M8 3v4m8-4v4M4 10h16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                  {days.length} {active.isArchived ? "Hari" : "Jam"} aktivitas
                  tercatat
                </span>
              </>
            )}
          </p>
            </>
          ) : (
            <p className="gw-arc-empty-note">
              Belum ada aktivitas harian yang tercatat untuk model ini.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
