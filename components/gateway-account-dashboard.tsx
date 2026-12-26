"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ModelLogo from "@/components/model-logo";

export type SpendingRow = {
  rank: string;
  id: string;
  name: string;
  spend: string;
  tokens: string;
  requests: string;
  pct: string;
  bar: number;
  input: string;
  output: string;
};

type TabKey = "ringkasan" | "kuota" | "pemakaian" | "transaksi" | "referral";

const TABS: Array<{ key: TabKey; label: string; icon: string }> = [
  { key: "ringkasan", label: "Ringkasan", icon: "M4 4h7v7H4V4Zm9 0h7v4h-7V4ZM4 13h7v7H4v-7Zm9-3h7v10h-7V10Z" },
  { key: "kuota", label: "Kuota", icon: "m13 2-9 12h7l-1 8L21 9h-8V2Z" },
  { key: "pemakaian", label: "Pemakaian", icon: "M3 12h4l3-8 4 16 3-8h4" },
  { key: "transaksi", label: "Transaksi", icon: "M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3Zm3 5h8M8 12h8M8 16h5" },
  { key: "referral", label: "Referral", icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0" },
];





const TRANSACTIONS = [
  { title: "Kompensasi · +Rp1.000.000 saldo prepaid", meta: "Kompensasi · 26 Nov 2026", pdf: false },
  { title: "Saldo Prabayar · Rp 10.000", meta: "Lunas · 02 Nov 2026", pdf: true },
  { title: "Kompensasi · +Rp3.489,688989 saldo prepaid", meta: "Kompensasi · 21 Okt 2026", pdf: false },
  { title: "Kompensasi · +4 hari NutaraPass", meta: "Kompensasi · 21 Okt 2026", pdf: false },
  { title: "NutaraPass 14 Hari · Rp 20.000", meta: "Lunas · 15 Okt 2026", pdf: true },
  { title: "Saldo Prabayar · Rp 20.000", meta: "Lunas · 12 Okt 2026", pdf: true },
  { title: "Saldo Prabayar · Rp 15.000", meta: "Lunas · 06 Okt 2026", pdf: true },
  { title: "NutaraPass 14 Hari · Rp 20.000", meta: "Lunas · 30 Sep 2026", pdf: true },
];

const REFERRALS = [
  { name: "Gopey", meta: "02 Des, 02.08.04 · 3 pesanan", amount: "Rp 2.000" },
  { name: "A*****************", meta: "19 Nov, 00.15.27 · 1 pesanan", amount: "Rp 500" },
  { name: "Hidden", meta: "04 Nov, 11.27.33 · 1 pesanan", amount: "Rp 1.000" },
  { name: "Hidden", meta: "02 Nov, 17.05.59 · 1 pesanan", amount: "Rp 500" },
  { name: "Bayu K. W.", meta: "01 Nov, 01.06.36 · 1 pesanan", amount: "Rp 2.000" },
  { name: "Hidayah N. M.", meta: "30 Okt, 18.14.43 · 3 pesanan", amount: "Rp 3.800" },
  { name: "Hidden", meta: "30 Okt, 18.52.24 · 1 pesanan", amount: "Rp 2.000" },
];

const BONUS_LORA = [
  { id: "deepseek-v4.1-flash-1017", name: "DeepSeek V4.1 Flash 1017 LoRA", active: true },
];

const COVERED_MODELS = [
  { id: "deepseek-v4.1-flash-1017:flex", name: "DeepSeek V4.1 Flash 1017 Flex" },
  { id: "glm-5.3", name: "GLM 5.3" },
  { id: "gpt-oss-120b", name: "GPT-OSS 120B Flex" },
  { id: "nutaraline-auto", name: "Nutaraline Auto" },
  { id: "qwen3.8-27b-fast", name: "Qwen 3.8 27B Fast Flex" },
  { id: "qwen3.8-27b", name: "Qwen 3.8 27B Flex" },
];

const REDEEM_HISTORY = [
  "1 model → DeepSeek V4.1 Flash 1017 LoRA · 2.800.000 token",
  "2 model → DeepSeek V4.1 Flash 1017 LoRA · 4.538.460 token",
  "4 model → DeepSeek V4.1 Flash 1017 LoRA · 50.735.293 token",
  "1 model → DeepSeek V4.1 Flash 1017 LoRA · 65.735.289 token",
  "1 model → glm-5.3-flash · 74.499.985 token",
  "1 model → DeepSeek V4.1 Flash 1017 LoRA · 65.735.290 token",
  "DeepSeek V4.1 Flash 1017 LoRA → nemotron-3.5-super-vl-120b-a12b-nvfp4 · 101.590.904 token",
  "1 model → DeepSeek V4.1 Flash 1017 LoRA · 65.735.291 token",
  "DeepSeek V4.1 Flash 1017 LoRA → deepseek-v4.1-flash · 72.096.771 token",
  "1 model → DeepSeek V4.1 Flash 1017 LoRA · 65.735.292 token",
];

const POOL_PROGRESS = [
  { label: "Gabungan pool", count: "0/12", seg: 12 },
  { label: "LoRA Pool", count: "0/8", seg: 8 },
  { label: "NutaraPass Pool", count: "0/16", seg: 16 },
];

function Ico({ d, cls = "" }: { d: string; cls?: string }) {
  return (
    <svg className={`gw-acc-ico ${cls}`.trim()} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const I = {
  print: "M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6v-7Z",
  wallet: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
  pulse: "M3 12h4l3-8 4 16 3-8h4",
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  bolt: "m13 2-9 12h7l-1 8L21 9h-8V2",
  swap: "M4 8h14l-3-3m3 3-3 3M20 16H6l3 3m-3-3 3-3",
  copy: "M9 9h11v11H9V9ZM5 15V4h10",
  receipt: "M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3Zm3 5h8M8 12h8M8 16h5",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.5 1.5M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.5-1.5",
  send: "m3 11 18-7-7 18-3-8-8-3Z",
  file: "M6 3h9l4 4v14H6V3Zm8 0v5h5M9 13h7M9 17h7",
  calendar: "M4 5h16v16H4V5Zm0 5h16M8 3v4m8-4v4",
  lock: "M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5V11Z",
  box: "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM3.5 7.5 12 12l8.5-4.5M12 12v9",
  card: "M3 6h18v12H3V6Zm0 4h18",
  trend: "M3 17l6-6 4 4 7-7M21 13V8h-5",
  arrowIn: "M12 4v12m0 0 4-4m-4 4-4-4M5 20h14",
  arrowOut: "M12 20V8m0 0 4 4m-4-4-4 4M5 4h14",
  refresh: "M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5",
  tokens: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  sort: "M4 6h16M7 12h10M10 18h4",
  chart: "M4 19V5m0 14h16M8 15l3-4 3 3 4-6",
  tool: "M14 6l4 4m-9 4-6 6 2 2 6-6m-2-2c-5-6 1-12 5-10l-3 3 4 4 3-3c2 4-4 10-9 6",
  logout: "M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h11m-4-4 4 4-4 4",
  check: "M20 6 9 17l-5-5",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
};

export default function GatewayAccountDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("ringkasan");
  const [copiedId, setCopiedId] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [redeemOpen, setRedeemOpen] = useState(false);
  const [openRank, setOpenRank] = useState<string | null>(null);
  const [period, setPeriod] = useState("all");
  const [sortBy, setSortBy] = useState("spend");
  const [openFilter, setOpenFilter] = useState<"period" | "sort" | null>(null);
  const [hideLeaderboard, setHideLeaderboard] = useState(false);
  const filterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openFilter) return;
    const onDoc = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        setOpenFilter(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenFilter(null);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [openFilter]);
  const [usageStatus, setUsageStatus] = useState<
    "loading" | "ready" | "nokey" | "error" | "empty"
  >("loading");
  const [usageRows, setUsageRows] = useState<SpendingRow[]>([]);
  const [usageTotals, setUsageTotals] = useState<{
    cost: number | null;
    tokens: number | null;
    requests: number | null;
  }>({ cost: null, tokens: null, requests: null });

  useEffect(() => {
    let alive = true;
    let key = "";
    try {
      key = sessionStorage.getItem("nutaraline_api_key") ?? "";
    } catch {
      key = "";
    }
    if (!key) {
      queueMicrotask(() => {
        if (!alive) return;
        setUsageStatus("nokey");
        setUsageRows([]);
      });
      return;
    }
    fetch("/api/gateway/account-usage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, period, sort: sortBy }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error("bad");
        return (await res.json()) as {
          items?: Array<{
            model?: string;
            name?: string;
            rank?: number;
            cost_idr?: number | null;
            total_tokens?: number;
            requests?: number;
            prompt_tokens?: number;
            completion_tokens?: number;
          }>;
          totals?: {
            cost_idr?: number | null;
            total_tokens?: number;
            requests?: number;
          };
        };
      })
      .then((data) => {
        if (!alive) return;
        const items = data.items ?? [];
        const totalCost =
          typeof data.totals?.cost_idr === "number" ? data.totals.cost_idr : 0;
        const maxCost = Math.max(
          ...items.map((x) => (typeof x.cost_idr === "number" ? x.cost_idr : 0)),
          1,
        );
        const rows: SpendingRow[] = items.map((x, i) => {
          const cost = typeof x.cost_idr === "number" ? x.cost_idr : 0;
          return {
            rank: String(x.rank ?? i + 1).padStart(2, "0"),
            id: x.model ?? "",
            name: x.name ?? x.model ?? "—",
            spend: `Rp ${cost.toLocaleString("id-ID", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}`,
            tokens: `${(x.total_tokens ?? 0).toLocaleString("id-ID")} token`,
            requests: `${(x.requests ?? 0).toLocaleString("id-ID")} request`,
            pct: `${
              totalCost > 0
                ? ((cost / totalCost) * 100).toLocaleString("id-ID", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })
                : "0"
            }% dari total`,
            bar: Math.max(2, Math.round((cost / maxCost) * 100)),
            input: (x.prompt_tokens ?? 0).toLocaleString("id-ID"),
            output: (x.completion_tokens ?? 0).toLocaleString("id-ID"),
          };
        });
        setUsageRows(rows);
        setUsageTotals({
          cost: typeof data.totals?.cost_idr === "number" ? data.totals.cost_idr : null,
          tokens:
            typeof data.totals?.total_tokens === "number"
              ? data.totals.total_tokens
              : null,
          requests:
            typeof data.totals?.requests === "number" ? data.totals.requests : null,
        });
        setUsageStatus(rows.length ? "ready" : "empty");
      })
      .catch(() => {
        if (alive) {
          setUsageRows([]);
          setUsageStatus("error");
        }
      });
    return () => {
      alive = false;
    };
  }, [period, sortBy]);

  const copy = async (text: string, which: "id" | "link") => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === "id") {
        setCopiedId(true);
        setTimeout(() => setCopiedId(false), 1500);
      } else {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 1500);
      }
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="gw-acc">
      <div className="gw-wrap">
        <div className="gw-acc-top">
          <h1 className="gw-acc-title">Dashboard</h1>
          <span className="gw-acc-chip">
            <Ico d={I.tool} />
            Playground · Maintenance
          </span>
          <button type="button" className="gw-acc-print" onClick={() => window.print()}>
            <Ico d={I.print} />
            Cetak
          </button>
          <button
            type="button"
            className="gw-acc-print gw-acc-logout"
            onClick={() => {
              try {
                sessionStorage.removeItem("nutaraline_api_key");
              } catch {
                /* ignore */
              }
              router.push("/gateway/login");
            }}
          >
            <Ico d={I.logout} />
            Keluar
          </button>
        </div>

        <div className="gw-acc-tabs" role="tablist" aria-label="Menu saldo dan pemakaian">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              className={`gw-acc-tab${tab === t.key ? " is-active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              <Ico d={t.icon} />
              {t.label}
            </button>
          ))}
        </div>

        {tab === "ringkasan" && (
          <div className="gw-acc-grid2">
            <section className="gw-acc-card gw-acc-profile">
              <header className="gw-acc-head">
                <h2>
                  <Ico d={I.wallet} />
                  Informasi Akun
                </h2>
                <span className="gw-acc-pill is-warn">
                  <Ico d={I.lock} />
                  Dibekukan
                </span>
              </header>

              <div className="gw-acc-identity">
                <span className="gw-acc-avatar" aria-hidden="true">
                  AB
                </span>
                <div className="gw-acc-identity-main">
                  <b>ADITYA BAYU AJI</b>
                  <span>ID Akun - Private</span>
                  <div className="gw-acc-idrow">
                    <code>aditya-bayu-aji-3426cfed2ac2</code>
                    <button
                      type="button"
                      onClick={() => copy("aditya-bayu-aji-3426cfed2ac2", "id")}
                    >
                      <Ico d={I.copy} />
                      {copiedId ? "Tersalin" : "Salin ID"}
                    </button>
                  </div>
                </div>
              </div>

              <div className="gw-acc-balance-panel">
                <span className="gw-acc-k gw-acc-k-ico">
                  <Ico d={I.wallet} />
                  Saldo tersedia
                </span>
                <strong>Rp 952.973,22</strong>
                <div className="gw-acc-balance-sub">
                  <div>
                    <span>
                      <Ico d={I.wallet} />
                      Saldo total
                    </span>
                    <b>Rp 952.973,22</b>
                  </div>
                  <div>
                    <span>
                      <Ico d={I.lock} />
                      Dicadangkan
                    </span>
                    <b>Rp 0</b>
                  </div>
                </div>
              </div>

              <dl className="gw-acc-facts gw-acc-facts--cards">
                <div>
                  <dt>
                    <Ico d={I.box} />
                    Paket
                  </dt>
                  <dd>
                    <span className="gw-acc-tag">Prepaid</span>
                  </dd>
                </div>
                <div>
                  <dt>
                    <Ico d={I.card} />
                    Penagihan
                  </dt>
                  <dd>
                    <span className="gw-acc-tag is-live">Aktif</span>
                  </dd>
                </div>
              </dl>

              <div className="gw-acc-note-card">
                <Ico d={I.clock} />
                <span>Riwayat: NutaraPass berakhir 2/11/2026, 07.53.47.</span>
              </div>

              <div className="gw-acc-privacy">
                <div>
                  <b>Sembunyikan Nama di Leaderboard</b>
                  <span>
                    Nama tampilan Anda tidak akan muncul di daftar publik.
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hideLeaderboard}
                  aria-label="Sembunyikan Nama di Leaderboard"
                  className={`gw-acc-switch${hideLeaderboard ? " is-on" : ""}`}
                  onClick={() => setHideLeaderboard((v) => !v)}
                >
                  <i aria-hidden="true" />
                </button>
              </div>
            </section>

            <section className="gw-acc-card gw-acc-usage">
              <header className="gw-acc-head">
                <h2>
                  <Ico d={I.pulse} />
                  Riwayat Pemakaian
                </h2>
                <span className="gw-acc-pill">
                  <Ico d={I.calendar} />
                  Semua waktu
                </span>
              </header>

              <div className="gw-acc-stat-grid">
                <div className="gw-acc-stat">
                  <span>
                    <Ico d={I.bolt} />
                    Total token
                  </span>
                  <b>5.215.711.161</b>
                </div>
                <div className="gw-acc-stat">
                  <span>
                    <Ico d={I.send} />
                    Request
                  </span>
                  <b>37.456</b>
                </div>
              </div>

              <div className="gw-acc-io">
                <div className="gw-acc-io-item is-in">
                  <span>
                    <Ico d={I.arrowIn} />
                    Input
                  </span>
                  <b>5.186.250.172</b>
                </div>
                <div className="gw-acc-io-item is-out">
                  <span>
                    <Ico d={I.arrowOut} />
                    Output
                  </span>
                  <b>29.460.989</b>
                </div>
              </div>

              <div className="gw-acc-progress">
                <div className="gw-acc-progress-bar" aria-hidden="true">
                  <i className="is-in" style={{ width: "82%" }} />
                  <i className="is-out" style={{ width: "18%" }} />
                </div>
                <div className="gw-acc-progress-legend">
                  <span>
                    <Ico d={I.arrowIn} />
                    Input <b>5.186.250.172</b>
                  </span>
                  <span>
                    <Ico d={I.arrowOut} />
                    Output <b>29.460.989</b>
                  </span>
                </div>
              </div>

              <div className="gw-acc-save-row">
                <div>
                  <span className="gw-acc-k gw-acc-k-ico">
                    <Ico d={I.trend} />
                    Hemat Pemakaian
                  </span>
                  <small>Rate sekarang · sebagian riwayat · sebelum biaya paket</small>
                </div>
                <strong>Rp234.105,17</strong>
              </div>

              <div className="gw-acc-compare">
                <span className="gw-acc-compare-title">
                  <Ico d={I.receipt} />
                  Setara harga Prepaid sekarang
                </span>
              </div>
              <dl className="gw-acc-compare-list">
                <div>
                  <dt>Nilai pemakaian</dt>
                  <dd>Rp356.174,57</dd>
                </div>
                <div>
                  <dt>Dibayar dari saldo</dt>
                  <dd>Rp122.069,4</dd>
                </div>
                <div>
                  <dt>Nilai benefit</dt>
                  <dd>Rp234.105,17</dd>
                </div>
                <div>
                  <dt>Riwayat belum terharga</dt>
                  <dd>912 token</dd>
                </div>
              </dl>
            </section>
          </div>
        )}

        {tab === "kuota" && (
          <div className="gw-acc-stack">
            <section className="gw-acc-card gw-acc-quota">
              <header className="gw-acc-head">
                <h2>
                  <Ico d={I.bolt} />
                  Kuota Harian
                </h2>
                <span className="gw-acc-pill">
                  <Ico d={I.clock} />
                  Harian
                </span>
              </header>

              <div className="gw-acc-quota-body">
                <div className="gw-acc-gauge-wrap">
                  <div
                    className="gw-acc-gauge"
                    role="img"
                    aria-label="Kuota harian 100% tersedia"
                  >
                    <svg viewBox="0 0 140 140" aria-hidden="true">
                      <defs>
                        <linearGradient id="gwAccGauge" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#6aa2ff" />
                          <stop offset="55%" stopColor="#1a6bff" />
                          <stop offset="100%" stopColor="#0057ff" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="70"
                        cy="70"
                        r="64"
                        fill="none"
                        stroke="#dce7f9"
                        strokeWidth="2"
                        strokeDasharray="1 6"
                        strokeLinecap="round"
                      />
                      <circle cx="70" cy="70" r="54" fill="#f7faff" />
                      <circle cx="70" cy="70" r="54" fill="none" stroke="#e8eef7" strokeWidth="13" />
                      <circle
                        cx="70"
                        cy="70"
                        r="54"
                        fill="none"
                        stroke="url(#gwAccGauge)"
                        strokeWidth="13"
                        strokeDasharray="339.292"
                        strokeDashoffset="0"
                        strokeLinecap="round"
                        transform="rotate(-90 70 70)"
                      />
                    </svg>
                    <span>
                      <b>100%</b>
                      <small>tersedia</small>
                    </span>
                  </div>
                  <p className="gw-acc-gauge-val">
                    <b>15.000.000</b> / 15.000.000 Token
                  </p>
                </div>

                <div className="gw-acc-quota-info">
                  <div className="gw-acc-quota-main">
                    <span className="gw-acc-k gw-acc-k-ico">
                      <Ico d={I.wallet} />
                      Sisa kuota
                    </span>
                    <strong>
                      15.000.000 <small>/ 15.000.000 Token</small>
                    </strong>
                  </div>

                  <div className="gw-acc-quota-stats">
                    <div>
                      <span className="gw-acc-k gw-acc-k-ico">
                        <Ico d={I.pulse} />
                        Terpakai
                      </span>
                      <b>0</b>
                    </div>
                    <div>
                      <span className="gw-acc-k gw-acc-k-ico">
                        <Ico d={I.refresh} />
                        Dalam proses
                      </span>
                      <b>0</b>
                    </div>
                  </div>

                  <div className="gw-acc-quota-foot">
                    <span className="gw-acc-mini">
                      <Ico d={I.clock} />
                      Reset 00.00 WIB
                    </span>
                    <span className="gw-acc-mini">
                      <Ico d={I.box} />
                      6 Model Tercakup
                    </span>
                  </div>
                  <div className="gw-acc-covered">
                    {COVERED_MODELS.map((m) => (
                      <span key={m.id} className="gw-acc-covered-item">
                        <span className="gw-acc-covered-ico" aria-hidden="true">
                          <ModelLogo id={m.id} />
                        </span>
                        {m.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="gw-acc-card">
              <header className="gw-acc-head">
                <h2>
                  Bonus LoRA{" "}
                  <span className="gw-acc-pill">
                    <Ico d={I.wallet} />
                    Prepaid
                  </span>
                </h2>
                <button type="button" className="gw-acc-btn">
                  <Ico d={I.swap} />
                  Tukar bonus
                </button>
              </header>
              <div className="gw-acc-bonus-grid">
                {BONUS_LORA.map((b) => (
                  <article key={b.id} className="gw-acc-bonus">
                    <header>
                      <span className="gw-acc-bonus-ico" aria-hidden="true">
                        <ModelLogo id={b.id} />
                      </span>
                      <b>{b.name}</b>
                      <span className={`gw-acc-pill${b.active ? " is-ok" : " is-off"}`}>
                        {b.active ? "100% tersisa" : "Tidak aktif"}
                      </span>
                    </header>
                    {b.active ? (
                      <>
                        <strong className="gw-acc-bonus-big">2.000.000</strong>
                        <span className="gw-acc-sub">/ 2.000.000 token</span>
                        <div className="gw-acc-bar">
                          <i />
                        </div>
                        <div className="gw-acc-bonus-foot">
                          <span>Terpakai 0</span>
                          <span>Dalam proses 0</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <strong className="gw-acc-bonus-off">Tidak tersedia</strong>
                        <span className="gw-acc-sub">Tidak aktif</span>
                        <p className="gw-acc-note">Tidak termasuk tier ini</p>
                      </>
                    )}
                  </article>
                ))}
              </div>
            </section>

            <section className="gw-acc-card">
              <button
                type="button"
                className="gw-acc-accordion"
                aria-expanded={redeemOpen}
                onClick={() => setRedeemOpen((v) => !v)}
              >
                <span>
                  <Ico d={I.refresh} />
                  Riwayat Penukaran
                </span>
                <span aria-hidden="true">{redeemOpen ? "−" : "+"}</span>
              </button>
              {redeemOpen && (
                <ul className="gw-acc-history">
                  {REDEEM_HISTORY.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              )}
            </section>

          </div>
        )}

        {tab === "pemakaian" && (
          <div className="gw-acc-stack">
            <section className="gw-acc-card gw-acc-inflight">
              <header className="gw-acc-head">
                <h2>
                  <Ico d={I.send} />
                  Request Dalam Proses
                </h2>
              </header>
              <div className="gw-acc-pools">
                {POOL_PROGRESS.map((p) => (
                  <div
                    key={p.label}
                    className={`gw-acc-pool${p.label === "Gabungan pool" ? " is-wide" : ""}`}
                  >
                    <div className="gw-acc-pool-head">
                      <span>
                        <Ico d={I.send} />
                        {p.label}
                      </span>
                      <b>{p.count}</b>
                    </div>
                    <div className="gw-acc-pool-bar" aria-hidden="true">
                      {Array.from({ length: p.seg }).map((_, i) => (
                        <i key={i} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="gw-acc-card">
              <h2 className="gw-acc-h2">
                <Ico d={I.chart} />
                Riwayat Pemakaian Per Model
              </h2>
              <div className="gw-acc-filters" ref={filterRef}>
                <div className="gw-acc-ff">
                  <span className="gw-acc-k gw-acc-k-ico">
                    <Ico d={I.calendar} />
                    Periode
                  </span>
                  <div className="gw-acc-dd">
                    <button
                      type="button"
                      className="gw-acc-select-wrap gw-acc-dd-btn"
                      aria-haspopup="listbox"
                      aria-expanded={openFilter === "period"}
                      onClick={() =>
                        setOpenFilter((v) => (v === "period" ? null : "period"))
                      }
                    >
                      <Ico d={I.clock} />
                      <span>
                        {period === "24h" ? "24 jam terakhir" : "Semua waktu"}
                      </span>
                    </button>
                    {openFilter === "period" && (
                      <div
                        className="gw-acc-dd-menu"
                        role="listbox"
                        aria-label="Periode"
                      >
                        {[
                          { v: "all", l: "Semua waktu", ic: I.clock },
                          { v: "24h", l: "24 jam terakhir", ic: I.refresh },
                        ].map((o) => (
                          <button
                            key={o.v}
                            type="button"
                            role="option"
                            aria-selected={period === o.v}
                            className={`gw-acc-dd-opt${period === o.v ? " is-active" : ""}`}
                            onClick={() => {
                              setPeriod(o.v);
                              setOpenFilter(null);
                            }}
                          >
                            <span className="gw-acc-dd-opt-main">
                              <Ico d={o.ic} />
                              {o.l}
                            </span>
                            {period === o.v && (
                              <svg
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
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="gw-acc-ff">
                  <span className="gw-acc-k gw-acc-k-ico">
                    <Ico d={I.sort} />
                    Urutkan
                  </span>
                  <div className="gw-acc-dd">
                    <button
                      type="button"
                      className="gw-acc-select-wrap gw-acc-dd-btn"
                      aria-haspopup="listbox"
                      aria-expanded={openFilter === "sort"}
                      onClick={() =>
                        setOpenFilter((v) => (v === "sort" ? null : "sort"))
                      }
                    >
                      <Ico d={I.trend} />
                      <span>
                        {sortBy === "tokens"
                          ? "Token terbanyak"
                          : sortBy === "requests"
                            ? "Request terbanyak"
                            : "Spending terbesar"}
                      </span>
                    </button>
                    {openFilter === "sort" && (
                      <div
                        className="gw-acc-dd-menu"
                        role="listbox"
                        aria-label="Urutkan"
                      >
                        {[
                          { v: "spend", l: "Spending terbesar", ic: I.trend },
                          { v: "tokens", l: "Token terbanyak", ic: I.tokens },
                          { v: "requests", l: "Request terbanyak", ic: I.pulse },
                        ].map((o) => (
                          <button
                            key={o.v}
                            type="button"
                            role="option"
                            aria-selected={sortBy === o.v}
                            className={`gw-acc-dd-opt${sortBy === o.v ? " is-active" : ""}`}
                            onClick={() => {
                              setSortBy(o.v);
                              setOpenFilter(null);
                            }}
                          >
                            <span className="gw-acc-dd-opt-main">
                              <Ico d={o.ic} />
                              {o.l}
                            </span>
                            {sortBy === o.v && (
                              <svg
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
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="gw-acc-summary3">
                <div>
                  <span className="gw-acc-k gw-acc-k-ico">
                    <Ico d={I.wallet} />
                    Spending
                  </span>
                  <b className="gw-acc-mid">
                    {usageTotals.cost !== null
                      ? `Rp ${usageTotals.cost.toLocaleString("id-ID", {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`
                      : "—"}
                  </b>
                </div>
                <div>
                  <span className="gw-acc-k gw-acc-k-ico">
                    <Ico d={I.tokens} />
                    Token diproses
                  </span>
                  <b className="gw-acc-mid">
                    {usageTotals.tokens !== null
                      ? usageTotals.tokens.toLocaleString("id-ID")
                      : "—"}
                  </b>
                </div>
                <div>
                  <span className="gw-acc-k gw-acc-k-ico">
                    <Ico d={I.pulse} />
                    Request
                  </span>
                  <b className="gw-acc-mid">
                    {usageTotals.requests !== null
                      ? usageTotals.requests.toLocaleString("id-ID")
                      : "—"}
                  </b>
                </div>
              </div>
              <h3 className="gw-acc-h3">Perbandingan spending per model</h3>
              {usageStatus !== "ready" && (
                <p className="gw-acc-usage-state">
                  {usageStatus === "loading" && "Memuat pemakaian akun…"}
                  {usageStatus === "nokey" && (
                    <>
                      Masuk dengan API key terlebih dahulu di{" "}
                      <a href="/gateway/login">halaman Masuk</a> untuk melihat
                      pemakaian akun Anda.
                    </>
                  )}
                  {usageStatus === "error" && "Gagal memuat pemakaian akun. Coba lagi nanti."}
                  {usageStatus === "empty" && "Belum ada pemakaian untuk akun ini pada periode ini."}
                </p>
              )}
              <ol className="gw-acc-wa">
                {usageRows.map((m) => (
                  <li
                    key={m.rank}
                    className={openRank === m.rank ? "is-open" : undefined}
                    onClick={() =>
                      setOpenRank((cur) => (cur === m.rank ? null : m.rank))
                    }
                  >
                    <span className="gw-acc-wa-rank">{m.rank}</span>
                    <div className="gw-acc-wa-main">
                      <div className="gw-acc-wa-top">
                        <span className="gw-acc-wa-model">
                          <span className="gw-acc-wa-ico" aria-hidden="true">
                            <ModelLogo id={m.id} />
                          </span>
                          {m.name}
                        </span>
                        <span className="gw-acc-wa-spend">
                          <b>{m.spend}</b>
                          <small>spending</small>
                        </span>
                      </div>
                      <div className="gw-acc-wa-bar">
                        <i style={{ width: `${m.bar}%` }} />
                      </div>
                      <div className="gw-acc-wa-meta">
                        <span className="gw-acc-wa-meta-stats">
                          <span>
                            <Ico d={I.tokens} />
                            {m.tokens}
                          </span>
                          <span>
                            <Ico d={I.pulse} />
                            {m.requests}
                          </span>
                        </span>
                        <span>{m.pct}</span>
                      </div>
                    </div>
                    <span className="gw-acc-wa-caret" aria-hidden="true">
                      {openRank === m.rank ? "⌃" : "⌄"}
                    </span>
                    {openRank === m.rank && (
                      <div className="gw-acc-wa-detail">
                        <div>
                          <span>Input</span>
                          <b>{m.input}</b>
                        </div>
                        <div>
                          <span>Output</span>
                          <b>{m.output}</b>
                        </div>
                        <div>
                          <span>Kuota gratis terpakai</span>
                          <b>0</b>
                        </div>
                        <div>
                          <span>Spending</span>
                          <b>{m.spend}</b>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        )}

        {tab === "transaksi" && (
          <div className="gw-acc-stack">
            <section className="gw-acc-card gw-acc-topblue">
              <header className="gw-acc-head">
                <h2>
                  <Ico d={I.receipt} />
                  Riwayat transaksi
                </h2>
              </header>
              <ul className="gw-acc-tx">
                {TRANSACTIONS.map((t, i) => (
                  <li key={i}>
                    <div>
                      <b>{t.title}</b>
                      <span>{t.meta}</span>
                    </div>
                    {t.pdf && (
                      <button type="button" className="gw-acc-pdf" aria-label={`Unduh PDF ${t.title}`}>
                        <Ico d={I.file} />
                        PDF
                      </button>
                    )}
                  </li>
                ))}
              </ul>
              <div className="gw-acc-tx-foot">
                <button type="button" className="gw-acc-btn" disabled>
                  Sebelumnya
                </button>
                <span>1/1</span>
                <button type="button" className="gw-acc-btn" disabled>
                  Berikutnya
                </button>
              </div>
              <p className="gw-acc-note">8 transaksi</p>
            </section>
          </div>
        )}

        {tab === "referral" && (
          <div className="gw-acc-stack">
            <section className="gw-acc-card gw-acc-topblue">
              <h2 className="gw-acc-h2">
                <Ico d={I.users} />
                Referral
              </h2>
              <p className="gw-acc-note">
                Komisi 10% masuk saldo prepaid. Berlaku untuk key yang dirujuk.
              </p>
              <p className="gw-acc-ref-stat">11 referral · 11 sudah bertransaksi</p>
              <div className="gw-acc-ref-cards">
                <div>
                  <span className="gw-acc-k gw-acc-k-ico">
                    <Ico d={I.users} />
                    Referral
                  </span>
                  <b>11</b>
                </div>
                <div>
                  <span className="gw-acc-k gw-acc-k-ico">
                    <Ico d={I.wallet} />
                    Penghasilan bersih
                  </span>
                  <b>Rp 15.800</b>
                </div>
              </div>
              <label className="gw-acc-ref-label" htmlFor="gw-acc-ref-link">
                Link referral Anda
              </label>
              <div className="gw-acc-ref-link">
                <input
                  id="gw-acc-ref-link"
                  type="text"
                  readOnly
                  value="https://nutaraline.co.uk/?ref=aditflash#purchase"
                />
                <button
                  type="button"
                  className="gw-acc-btn"
                  onClick={() => copy("https://nutaraline.co.uk/?ref=aditflash#purchase", "link")}
                >
                  <Ico d={copiedLink ? I.check : I.link} />
                  {copiedLink ? "Tersalin" : "Salin link"}
                </button>
              </div>
              <p className="gw-acc-note">
                Nama referral permanen: aditflash · Link lama tetap berlaku.
              </p>
              <ul className="gw-acc-ref-list">
                {REFERRALS.map((r, i) => (
                  <li key={i}>
                    <div>
                      <b>{r.name}</b>
                      <span>{r.meta}</span>
                    </div>
                    <b>{r.amount}</b>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
