"use client";

import { Icon as Ico } from "@/components/ui/icon";

import { useEffect, useRef, useState } from "react";
import { buildGatewayView } from "@/lib/gateway/view";
import type { GatewayData } from "@/lib/gateway/types";
import { Counter } from "@/components/ui/counter";
import ModelLogo from "@/components/model-logo";
import RecentRequests from "@/components/gateway/monitoring/recent-requests";

const ICON = {
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  check: "m5 12 4 4L19 6",
  tokens: "m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5",
  pulse: "M3 12h4l3-8 4 16 3-8h4",
  pie: "M12 3a9 9 0 1 0 9 9h-9V3Z",
  refresh: "M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5",
};



function fmtHourDate(ts: number, full = false) {
  const d = new Date(ts * 1000);
  const date = d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    ...(full ? { year: "numeric" } : {}),
    timeZone: "Asia/Jakarta",
  });
  const time = d.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
  return `${date} · ${time}`;
}


/** Dashboard Aktivitas gateway — data awal dari server, lalu polling realtime. */
export default function GatewayDashboard({ initial }: { initial: GatewayData }) {
  const [data, setData] = useState<GatewayData>(initial);
  const [online, setOnline] = useState(true);
  const [chart, setChart] = useState<"bar" | "pie">("bar");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverPie, setHoverPie] = useState<number | null>(null);
  const [nowSec, setNowSec] = useState<number>(
    initial.dash?.generatedAt ?? 0,
  );
  const [page, setPage] = useState(1);
  const [rankInput, setRankInput] = useState("");
  const [perfModelId, setPerfModelId] = useState<string | null>(null);
  const [perfBand, setPerfBand] = useState<"small" | "medium" | "large">("large");
  const [perfMetric, setPerfMetric] = useState<"requests" | "tokens">("tokens");
  const [perfHour, setPerfHour] = useState<number | null>(null);
  const [perfOpen, setPerfOpen] = useState(false);
  const [perfQuery, setPerfQuery] = useState("");
  const perfDropRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!perfOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (
        perfDropRef.current &&
        !perfDropRef.current.contains(e.target as Node)
      ) {
        setPerfOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPerfOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [perfOpen]);

  useEffect(() => {
    const tickClock = () => setNowSec(Math.floor(Date.now() / 1000));
    const clockId = setInterval(tickClock, 1000);
    const onVis = () => {
      if (!document.hidden) tickClock();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      clearInterval(clockId);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    let alive = true;
    let busy = false;

    let failures = 0;
    let current: AbortController | null = null;

    const tick = async () => {
      if (busy || document.hidden) return;
      busy = true;
      current = new AbortController();
      const timer = setTimeout(() => current?.abort(), 10000);
      try {
        const res = await fetch(`/api/gateway?page=${page}`, {
          cache: "no-store",
          signal: current.signal,
        });
        if (!res.ok) throw new Error("bad status");
        const next = (await res.json()) as GatewayData;
        if (alive) {
          setData((prev) => ({
            dash: next.dash ?? prev.dash,
            live: next.live ?? prev.live,
          }));
          setOnline(true);
          failures = 0;
        }
      } catch {
        if (alive) {
          failures += 1;
          setOnline(false);
        }
      } finally {
        clearTimeout(timer);
        busy = false;
      }
    };

    let timer = 0;
    const schedule = (delay: number) => {
      if (!alive) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(async () => {
        await tick();
        const wait =
          failures > 0 ? Math.min(15000, 3000 * 2 ** Math.min(failures, 2)) : 3000;
        schedule(wait);
      }, delay);
    };
    schedule(0);
    const onVisible = () => {
      if (!document.hidden) schedule(0);
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      alive = false;
      current?.abort();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [page]);

  const v = buildGatewayView(data);
  const palette = ["#0057ff", "#3d7dff", "#6f9bff", "#9fb8ff", "#cfdcff", "#e2ebfa"];
  const totalTokens = v.chartModels.reduce((a, m) => a + m.tokens, 0) || 1;
  const pieParts = v.chartModels
    .reduce<{
      items: Array<{ m: (typeof v.chartModels)[number]; i: number; start: number; end: number }>;
      acc: number;
    }>(
      (state, m, i) => {
        const start = (state.acc / totalTokens) * 360;
        const acc = state.acc + m.tokens;
        const end = (acc / totalTokens) * 360;
        return { items: [...state.items, { m, i, start, end }], acc };
      },
      { items: [], acc: 0 },
    )
    .items;
  const hoveredPart =
    hoverPie !== null ? pieParts.find((p) => p.i === hoverPie) : undefined;

  const perfModels = v.perf.models;
  const perfSelected =
    perfModels.find((m) => m.id === perfModelId) ??
    perfModels.find((m) => m.id.includes("1017:flex")) ??
    perfModels[0];
  const perfQueryNorm = perfQuery.trim().toLowerCase();
  const perfFiltered = perfModels.filter(
    (m) =>
      !perfQueryNorm ||
      m.name.toLowerCase().includes(perfQueryNorm) ||
      m.id.toLowerCase().includes(perfQueryNorm),
  );
  const perfHourly = [...(perfSelected?.hourly ?? [])].sort(
    (a, b) => a.start - b.start,
  );
  const perfVals = perfHourly.map((h) =>
    perfMetric === "tokens" ? h.tokens : h.requests,
  );
  const perfMax = Math.max(...perfVals, 1);
  const perfPeak = Math.max(...perfVals, 0);
  const activeHour = perfHour !== null ? perfHourly[perfHour] : undefined;
  const perfBandData = perfSelected?.bands?.[perfBand];
  const perfLatencyMs =
    perfBandData && (perfBandData.sampleCount ?? 0) > 0 && perfBandData.avgLatencyMs
      ? perfBandData.avgLatencyMs
      : (perfSelected?.avgLatencyMs ?? 0);
  const perfStartLabel = perfHourly[0]
    ? fmtHourDate(perfHourly[0].start)
    : "—";
  const perfEndLabel = perfHourly.length
    ? fmtHourDate(perfHourly[perfHourly.length - 1].end)
    : "—";

  const lb = v.leaderboardPagination;
  const totalPages = Math.max(1, lb.pages || 1);
  const maxRank = Math.max(1, lb.total || 1);
  const jumpRank = () => {
    const n = Number(rankInput.replace(/\D/g, ""));
    if (!n || n < 1) return;
    const clamped = Math.min(maxRank, n);
    setRankInput(String(clamped));
    const target = Math.min(
      totalPages,
      Math.max(1, Math.ceil(clamped / Math.max(1, lb.pageSize || 10))),
    );
    setPage(target);
  };

  const arcPath = (startDeg: number, endDeg: number) => {
    const r = 92;
    const ri = 56;
    const cx = 100;
    const cy = 100;
    const a1 = ((startDeg - 90) * Math.PI) / 180;
    const a2 = ((endDeg - 90) * Math.PI) / 180;
    const large = endDeg - startDeg > 180 ? 1 : 0;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const xi2 = cx + ri * Math.cos(a2);
    const yi2 = cy + ri * Math.sin(a2);
    const xi1 = cx + ri * Math.cos(a1);
    const yi1 = cy + ri * Math.sin(a1);
    return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L${xi2.toFixed(2)} ${yi2.toFixed(2)} A${ri} ${ri} 0 ${large} 0 ${xi1.toFixed(2)} ${yi1.toFixed(2)} Z`;
  };
  const selected =
    v.chartModels.find((m) => m.id === selectedId) ?? v.top;
  const maxTokens = Math.max(...v.chartModels.map((m) => m.tokens), 1);
  const sharePct = ((selected.tokens / totalTokens) * 100).toLocaleString(
    "id-ID",
    { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  );

  return (
    <section className="gw-monitor">
      <div className="gw-wrap">
        <div className="gw-top">
          <div className="gw-status" aria-live="polite">
            <span className="gw-dot" aria-hidden="true" />
            <span>
              {online
                ? v.hasData
                  ? "Terhubung"
                  : "Data tidak tersedia"
                : "Menyambung ulang…"}
            </span>
          </div>
        </div>
        {!v.hasData && (
          <p className="gw-offline-note" role="status" aria-live="polite">
            {online
              ? "Data live Gateway belum dapat dimuat. Angka ditampilkan sebagai 0 sampai koneksi pulih."
              : "Koneksi ke Gateway terputus. Mencoba menyambung ulang…"}
          </p>
        )}

        <div className="gw-grid gw-grid--top">
          <article className="gw-card gw-card--hero">
            <div className="gw-card-head">
              <span className="gw-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>{" "}
                Total token diproses
              </span>
              <span className="gw-time">Semua waktu</span>
            </div>
            <div className="gw-big">{<Counter value={v.tokensAll} />}</div>
            <div className="gw-foot">
              <span className="gw-daily-badge">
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
                <b>{<Counter value={v.tokens24h} />}</b>
                Token proses harian
              </span>
              <span>24 Jam</span>
            </div>
          </article>

          <article className="gw-card">
            <div className="gw-card-head">
              <span className="gw-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M3 12h4l2.5-7 5 14 2.5-7h4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>{" "}
                Total request
              </span>
              <span className="gw-time">Semua waktu</span>
            </div>
            <div className="gw-big">{<Counter value={v.requestsAll} />}</div>
            <div className="gw-foot">
              <span className="gw-req-badges">
                <span className="gw-req-badge is-ok">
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
                  <Counter value={v.ok24h} /> Sukses
                </span>
                <span className="gw-req-badge is-err">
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
                      d="m9 9 6 6m0-6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <Counter value={v.err24h} /> Gagal
                </span>
              </span>
              <span>24 Jam</span>
            </div>
          </article>
        </div>

        <div className="gw-grid gw-grid--bottom">
          <article className="gw-card">
            <div className="gw-card-head">
              <span className="gw-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>{" "}
                Request / detik
              </span>
            </div>
            <div className="gw-big gw-big--sm">{<Counter value={v.rps} decimals={2} />}</div>
            <div className="gw-foot">
              <span>Aktivitas 10 detik</span>
            </div>
          </article>

          <article className="gw-card">
            <div className="gw-card-head">
              <span className="gw-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>{" "}
                Token sukses
              </span>
            </div>
            <div className="gw-big gw-big--sm">{<Counter value={v.liveTokens} />}</div>
            <div className="gw-foot">
              <span>Aktivitas 1 menit terakhir</span>
            </div>
          </article>

          <article className="gw-card">
            <div className="gw-card-head">
              <span className="gw-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M20 6 9 17l-5-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>{" "}
                Request sukses
              </span>
            </div>
            <div className="gw-big gw-big--sm">{<Counter value={v.liveRequests} />}</div>
            <div className="gw-foot">
              <span>Aktivitas 1 menit terakhir</span>
            </div>
          </article>

          <article className="gw-card">
            <div className="gw-card-head">
              <span className="gw-label">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle
                    cx="9"
                    cy="8"
                    r="3.2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a3.2 3.2 0 0 1 0 5.6M21 20c0-2.6-1.5-4.8-4-5.6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>{" "}
                User online
              </span>
            </div>
            <div className="gw-big gw-big--sm">{<Counter value={v.online} />}</div>
            <div className="gw-foot">
              <span>Aktif 5 menit terakhir</span>
            </div>
          </article>
        </div>

        <div className="gw-models">
          <div className="gw-models-top">
            <div className="gw-models-head">
              <p className="gw-models-eyebrow">Top 5 · Semua waktu</p>
              <h3 className="gw-models-title">
                Model paling banyak memproses token
              </h3>
              <p className="gw-models-desc">
                Model aktif atau arsip, semuanya ikut. Tap salah satu buat cek
                angkanya.
              </p>
            </div>
            <div
              className="gw-chart-toggle"
              role="group"
              aria-label="Jenis grafik"
            >
              <button
                type="button"
                className={`gw-chart-btn${chart === "bar" ? " is-active" : ""}`}
                aria-pressed={chart === "bar"}
                onClick={() => setChart("bar")}
              >
                Block
              </button>
              <button
                type="button"
                className={`gw-chart-btn${chart === "pie" ? " is-active" : ""}`}
                aria-pressed={chart === "pie"}
                onClick={() => setChart("pie")}
              >
                Pie
              </button>
            </div>
          </div>

          <div className="gw-model-feature">
            <div className="gw-model-id">
              <span className="gw-model-ico" aria-hidden="true">
                <ModelLogo id={selected.id} logo={selected.logo} />
              </span>
              <div>
                <b>{selected.name}</b>
                <em
                  className={`gw-model-status${selected.archived ? " is-archived" : " is-active"}`}
                >
                  {selected.archived ? "Arsip" : "Aktif"}
                </em>
              </div>
            </div>
            <dl className="gw-model-stats">
              <div>
                <dt className="gw-ico-label">
                  <Ico className="gw-ico" d={ICON.tokens} />
                  Token diproses
                </dt>
                <dd>{<Counter value={selected.tokens} />}</dd>
              </div>
              <div>
                <dt className="gw-ico-label">
                  <Ico className="gw-ico" d={ICON.pulse} />
                  Request
                </dt>
                <dd>{<Counter value={selected.requests} />}</dd>
              </div>
              <div>
                <dt className="gw-ico-label">
                  <Ico className="gw-ico" d={ICON.pie} />
                  Porsi token
                </dt>
                <dd>{sharePct}%</dd>
              </div>
            </dl>
          </div>

          {chart === "bar" ? (
            <ol className="gw-model-list">
              {v.chartModels.map((m, i) => (
                <li key={m.id} className="gw-model-li">
                  <button
                    type="button"
                    className={`gw-model-row${selected.id === m.id ? " is-active" : ""}${m.id === "lainnya" ? " is-others" : ""}`}
                    aria-pressed={selected.id === m.id}
                    onClick={() => setSelectedId(m.id)}
                  >
                    <span className="gw-model-rank">{i + 1}</span>
                    <span className="gw-model-name">
                      <span className="gw-model-ico" aria-hidden="true">
                        <ModelLogo id={m.id} logo={m.logo} />
                      </span>
                      <span className="gw-model-name-text">
                        <span className="gw-model-name-label">{m.name}</span>
                        {m.archived && <em>Arsip</em>}
                      </span>
                    </span>
                    <span className="gw-model-bar" aria-hidden="true">
                      <i
                        style={{
                          width: `${Math.max(2, Math.min(100, Math.round((m.tokens / maxTokens) * 100)))}%`,
                        }}
                      />
                    </span>
                    <span className="gw-model-val">
                      <span className="gw-model-val-num">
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
                        <Counter value={m.tokens} />
                      </span>
                      <small>
                        {((m.tokens / totalTokens) * 100).toLocaleString(
                          "id-ID",
                          { maximumFractionDigits: 2 },
                        )}
                        %
                      </small>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div className="gw-pie-wrap">
              <div className="gw-pie">
                <svg
                  className="gw-pie-svg"
                  viewBox="0 0 200 200"
                  role="img"
                  aria-label="Komposisi token per model"
                >
                  {pieParts.map((p) => (
                    <path
                      key={p.m.id}
                      d={arcPath(p.start, p.end)}
                      fill={palette[p.i % palette.length]}
                      className={`gw-pie-seg${hoverPie === p.i ? " is-hover" : ""}`}
                      opacity={hoverPie === null || hoverPie === p.i ? 1 : 0.45}
                      onMouseEnter={() => setHoverPie(p.i)}
                      onMouseLeave={() => setHoverPie(null)}
                      onFocus={() => setHoverPie(p.i)}
                      onBlur={() => setHoverPie(null)}
                      tabIndex={0}
                    >
                      <title>{`${p.m.name}: ${p.m.tokens.toLocaleString("id-ID")} token (${(((p.end - p.start) / 360) * 100).toLocaleString("id-ID", { maximumFractionDigits: 2 })}%)`}</title>
                    </path>
                  ))}
                </svg>
                <div className="gw-pie-hole">
                  {hoveredPart ? (
                    <>
                      <span>{hoveredPart.m.name}</span>
                      <b>
                        <Counter value={hoveredPart.m.tokens} />
                      </b>
                      <i>
                        {(((hoveredPart.end - hoveredPart.start) / 360) * 100).toLocaleString(
                          "id-ID",
                          { maximumFractionDigits: 2 },
                        )}
                        %
                      </i>
                    </>
                  ) : (
                    <>
                      <span>Total Top 5</span>
                      <b>
                        <Counter value={totalTokens} />
                      </b>
                    </>
                  )}
                </div>
              </div>
              <ul className="gw-pie-legend">
                {v.chartModels.map((m, i) => (
                  <li key={m.id}>
                    <button
                      type="button"
                      className={`gw-pie-item${selected.id === m.id ? " is-active" : ""}`}
                      aria-pressed={selected.id === m.id}
                      onClick={() => setSelectedId(m.id)}
                    >
                      <i
                        style={{ background: palette[i % palette.length] }}
                        aria-hidden="true"
                      />
                      <span className="gw-pie-name">
                        <span className="gw-pie-model-ico" aria-hidden="true">
                          <ModelLogo id={m.id} logo={m.logo} />
                        </span>
                        <span className="gw-pie-name-text">
                          <span className="gw-pie-name-label">{m.name}</span>
                          {m.archived && <em>Arsip</em>}
                        </span>
                      </span>
                      <em>
                        {((m.tokens / totalTokens) * 100).toLocaleString("id-ID", {
                          maximumFractionDigits: 2,
                        })}
                        %
                      </em>
                      <b className="gw-pie-tokens">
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
                        <Counter value={m.tokens} />
                      </b>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <RecentRequests
          recent={v.recent}
          nowSec={nowSec}
          avgLatencyMs={v.avgLatencyMs}
        />


        <div className="gw-board">
          <div className="gw-board-head">
            <h3 className="gw-recent-title">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="9" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
                <path
                  d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a3.2 3.2 0 0 1 0 5.6M21 20c0-2.6-1.5-4.8-4-5.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              Pengguna Teratas
            </h3>
            <span className="gw-recent-count">Semua waktu</span>
          </div>
          <div className="gw-board-scroll" tabIndex={0} role="region" aria-label="Pengguna Teratas">
            <table className="gw-board-table">
              <colgroup>
                <col style={{ width: "64px" }} />
                <col style={{ width: "170px" }} />
                <col />
                <col style={{ width: "160px" }} />
                <col style={{ width: "110px" }} />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col" className="num">#</th>
                  <th scope="col">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path
                        d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 8a8 8 0 0 1 16 0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Pengguna
                  </th>
                  <th scope="col">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path
                        d="m12 3 2.7 5.8 6.3.8-4.6 4.4 1.2 6.2L12 17.2 6.4 20.2l1.2-6.2L3 9.6l6.3-.8L12 3Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Favorit
                  </th>
                  <th scope="col" className="num">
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
                    Token
                  </th>
                  <th scope="col" className="num">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path
                        d="M3 12h4l3-8 4 16 3-8h4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Request
                  </th>
                </tr>
              </thead>
              <tbody>
                {v.leaderboard.map((u) => (
                  <tr key={u.key}>
                    <td className="gw-board-rank">
                      <span className={`gw-medal gw-medal--${u.rank <= 3 ? u.rank : "none"}`}>
                        {u.rank <= 3 && (
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path
                              d="M4 18h16l-2-9-4 3-2-6-2 6-4-3-2 9Z"
                              fill="currentColor"
                            />
                          </svg>
                        )}
                        #{u.rank}
                      </span>
                    </td>
                    <td className="gw-board-user">{u.name}</td>
                    <td className="gw-board-fav">
                      <div className="gw-board-fav-inner">
                        <span className="gw-recent-ico" aria-hidden="true">
                          <ModelLogo id={u.favorite} logo={u.logo} />
                        </span>
                        <span
                          className="gw-recent-name gw-board-fav-name"
                          title={u.favorite}
                        >
                          <span>{u.favorite}</span>
                          {u.favoriteArchived && (
                            <em className="gw-badge">Arsip</em>
                          )}
                        </span>
                      </div>
                    </td>
                    <td className="num gw-recent-strong">
                      <Counter value={u.tokens} />
                    </td>
                    <td className="num">
                      {(u.requests ?? 0).toLocaleString("id-ID")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="gw-board-foot">
            <span className="gw-board-range">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M8 4h8v5a4 4 0 0 1-8 0V4Zm0 1H5v2a3 3 0 0 0 3 3m8-4h3v2a3 3 0 0 1-3 3m-4 3v4m-3 0h6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Rank {(lb.page - 1) * lb.pageSize + 1}–{Math.min(lb.total, lb.page * lb.pageSize)} dari {lb.total.toLocaleString("id-ID")}
            </span>
            <div className="gw-board-foot-right">
              <div className="gw-jump-inline">
                <div className="gw-jump-form">
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Contoh: 205"
                    value={rankInput}
                    maxLength={String(maxRank).length}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/\D/g, "");
                      if (!raw) {
                        setRankInput("");
                        return;
                      }
                      setRankInput(String(Math.min(maxRank, Number(raw))));
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") jumpRank();
                    }}
                    aria-label={`Cari peringkat (maksimal ${maxRank.toLocaleString("id-ID")})`}
                    title={`Maksimal peringkat ${maxRank.toLocaleString("id-ID")}`}
                  />
                  <button type="button" onClick={jumpRank}>
                    Buka
                  </button>
                </div>
              </div>
              <div className="gw-pager" role="group" aria-label="Halaman pengguna">
              <button type="button" onClick={() => setPage(1)} disabled={page <= 1} aria-label="Halaman pertama">
                «
              </button>
              <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} aria-label="Halaman sebelumnya">
                ‹
              </button>
              <label className="gw-page-select">
                <span className="sr-only">Pilih halaman</span>
                <select value={page} onChange={(e) => setPage(Number(e.target.value))}>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      Hal. {i + 1}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages} aria-label="Halaman berikutnya">
                ›
              </button>
              <button type="button" onClick={() => setPage(totalPages)} disabled={page >= totalPages} aria-label="Halaman terakhir">
                »
              </button>
              </div>
            </div>
          </div>
        </div>

        {perfSelected && (
          <div className="gw-perf">
            <div className="gw-perf-head">
              <h3 className="gw-recent-title">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path
                    d="M3 12h4l3-8 4 16 3-8h4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Performa Model
              </h3>
              <span className="gw-recent-count">24 Jam</span>
            </div>

            <div className="gw-perf-body">
              <div className="gw-perf-select" ref={perfDropRef}>
                <button
                  type="button"
                  className="gw-perf-select-btn"
                  aria-haspopup="listbox"
                  aria-expanded={perfOpen}
                  onClick={() => {
                    setPerfQuery("");
                    setPerfOpen((v) => !v);
                  }}
                >
                  <span className="gw-recent-ico" aria-hidden="true">
                    <ModelLogo id={perfSelected.id} logo={perfSelected.logo} />
                  </span>
                  <span className="gw-perf-selected-name">
                    {perfSelected.name}
                    {perfSelected.archived && <em>Arsip</em>}
                  </span>
                  <span
                    className={`gw-perf-caret${perfOpen ? " is-open" : ""}`}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path
                        d="m6 9 6 6 6-6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                {perfOpen && (
                  <div className="gw-perf-menu" role="listbox" aria-label="Pilih model">
                    <div className="gw-perf-search">
                      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.7" />
                        <path d="m20 20-3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                      </svg>
                      <input
                        type="search"
                        value={perfQuery}
                        onChange={(e) => setPerfQuery(e.target.value)}
                        placeholder="Cari model…"
                        aria-label="Cari model"
                        autoFocus
                      />
                    </div>
                    {perfFiltered.map((m) => {
                      const active = m.id === perfSelected.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          className={`gw-perf-option${active ? " is-active" : ""}`}
                          onClick={() => {
                            setPerfModelId(m.id);
                            setPerfHour(null);
                            setPerfOpen(false);
                            setPerfQuery("");
                          }}
                        >
                          <span className="gw-recent-ico" aria-hidden="true">
                            <ModelLogo id={m.id} logo={m.logo} />
                          </span>
                          <span className="gw-perf-option-name">
                            {m.name}
                            {m.archived && <em>Arsip</em>}
                          </span>
                          {active && (
                            <svg
                              className="gw-perf-check"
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
                    {perfFiltered.length === 0 && (
                      <p className="gw-perf-empty">Model tidak ditemukan.</p>
                    )}
                  </div>
                )}
              </div>

              <div
                className="gw-perf-bands"
                role="group"
                aria-label="Ukuran token input"
              >
                {(
                  [
                    ["small", "Kecil", "<8 rb"],
                    ["medium", "Sedang", "8–200 rb"],
                    ["large", "Besar", ">200 rb"],
                  ] as const
                ).map(([key, label, sub]) => (
                  <button
                    key={key}
                    type="button"
                    className={`gw-perf-band${perfBand === key ? " is-active" : ""}`}
                    aria-pressed={perfBand === key}
                    onClick={() => setPerfBand(key)}
                  >
                    <b>{label}</b>
                    <span>{sub}</span>
                  </button>
                ))}
              </div>

              <div className="gw-perf-summary">
                <div className="gw-perf-latency">
                <span className="gw-perf-cap gw-ico-label">
                  <Ico className="gw-ico" d={ICON.clock} />
                  Rata-rata durasi respons
                </span>
                <div className="gw-perf-big">
                  {(perfLatencyMs / 1000).toLocaleString("id-ID", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                  <em>detik</em>
                </div>

              </div>

              <div className="gw-perf-stats">
                <div>
                  <span className="gw-perf-cap gw-ico-label">
                    <Ico className="gw-ico" d={ICON.check} />
                    Request berhasil
                  </span>
                  <b>
                    <Counter value={perfSelected.successful} />
                  </b>
                </div>
                <div>
                  <span className="gw-perf-cap gw-ico-label">
                    <Ico className="gw-ico" d={ICON.tokens} />
                    Token diproses
                  </span>
                  <b>
                    <Counter value={perfSelected.tokens} />
                  </b>
                </div>
              </div>
              </div>

              <div className="gw-perf-metrics" role="group" aria-label="Metrik grafik">
                <button
                  type="button"
                  className={`gw-perf-metric${perfMetric === "requests" ? " is-active" : ""}`}
                  aria-pressed={perfMetric === "requests"}
                  onClick={() => setPerfMetric("requests")}
                >
                  Request
                </button>
                <button
                  type="button"
                  className={`gw-perf-metric${perfMetric === "tokens" ? " is-active" : ""}`}
                  aria-pressed={perfMetric === "tokens"}
                  onClick={() => setPerfMetric("tokens")}
                >
                  Token
                </button>
              </div>

              <div className="gw-perf-chart-head">
                <span className="gw-ico-label">
                  <Ico className="gw-ico" d={ICON.clock} />
                  Aktivitas per jam
                </span>
                <span className="gw-perf-peak">
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path
                      d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6Z"
                      fill="currentColor"
                    />
                  </svg>
                  Puncak {perfPeak.toLocaleString("id-ID")}
                </span>
              </div>
              <div className="gw-perf-bars">
                {perfVals.map((val, i) => {
                  const h = perfHourly[i];
                  const label = h ? fmtHourDate(h.start) : "";
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`gw-perf-bar${val === perfMax && val > 0 ? " is-peak" : ""}${perfHour === i ? " is-selected" : ""}`}
                      style={{
                        height: `${Math.max(4, Math.round((val / perfMax) * 100))}%`,
                      }}
                      onClick={() => setPerfHour(i)}
                      aria-pressed={perfHour === i}
                      aria-label={`${label} WIB: ${(h?.requests ?? 0).toLocaleString("id-ID")} request, ${(h?.tokens ?? 0).toLocaleString("id-ID")} token`}
                      title={`${label} WIB — ${(h?.requests ?? 0).toLocaleString("id-ID")} request · ${(h?.tokens ?? 0).toLocaleString("id-ID")} token`}
                    />
                  );
                })}
              </div>
              <div className="gw-perf-axis">
                <span>{perfStartLabel} WIB</span>
                <span>{perfEndLabel} WIB</span>
              </div>
              {activeHour && (
                <div className="gw-perf-hour-info" aria-live="polite">
                  <b>{fmtHourDate(activeHour.start, true)} WIB</b>
                  <span>
                    {activeHour.requests.toLocaleString("id-ID")} request
                  </span>
                  <span>{activeHour.tokens.toLocaleString("id-ID")} token</span>
                </div>
              )}

              <details className="gw-perf-details">
                <summary>
                  <span className="gw-perf-sum-label">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                    Rincian per jam
                  </span>
                </summary>
                <div className="gw-perf-detail-scroll">
                  <table className="gw-perf-detail-table">
                    <thead>
                      <tr>
                        <th scope="col">
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path
                              d="M4 5h16v16H4V5Zm0 5h16M8 3v4m8-4v4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          Tanggal · Jam
                        </th>
                        <th scope="col" className="num">
                          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path
                              d="M3 12h4l3-8 4 16 3-8h4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          Request
                        </th>
                        <th scope="col" className="num">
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
                          Token
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {perfHourly.map((h, i) => (
                        <tr key={i}>
                          <td>{fmtHourDate(h.start, true)} WIB</td>
                          <td className="num">
                            {h.requests.toLocaleString("id-ID")}
                          </td>
                          <td className="num">
                            {h.tokens.toLocaleString("id-ID")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>

              <div className="gw-perf-notes">
                <p>Ukuran dihitung dari token input. Besar: lebih dari 200.000 token.</p>
                <p>
                  Durasi dari awal sampai respons selesai, bukan waktu mulai
                  mengetik.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
