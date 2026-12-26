"use client";

import { useEffect, useRef, useState } from "react";
import ModelLogo from "@/components/model-logo";
import { Icon } from "@/components/ui/icon";
import { formatRupiah } from "@/lib/format";
import { ACCOUNT_ICONS as I, type SpendingRow } from "./types";

const PERIODS = [
  { v: "all", l: "Semua waktu", ic: I.clock },
  { v: "24h", l: "24 jam terakhir", ic: I.refresh },
] as const;

const SORTS = [
  { v: "spend", l: "Spending terbesar", ic: I.trend },
  { v: "tokens", l: "Token terbanyak", ic: I.tokens },
  { v: "requests", l: "Request terbanyak", ic: I.pulse },
] as const;

export default function UsageTab({
  status,
  rows,
  totals,
  period,
  sortBy,
  onPeriod,
  onSort,
  onRetry,
}: {
  status: "loading" | "ready" | "error" | "empty";
  rows: SpendingRow[];
  totals: { cost: number | null; tokens: number | null; requests: number | null };
  period: string;
  sortBy: string;
  onPeriod: (v: string) => void;
  onSort: (v: string) => void;
  onRetry: () => void;
}) {
  const [openFilter, setOpenFilter] = useState<"period" | "sort" | null>(null);
  const [openRank, setOpenRank] = useState<string | null>(null);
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

  return (
    <div
      className="gw-acc-stack"
      role="tabpanel"
      id="gw-panel-pemakaian"
      aria-labelledby="gw-tab-pemakaian"
    >
      <section className="gw-acc-card">
        <h2 className="gw-acc-h2">
          <Icon d={I.chart} />
          Riwayat Pemakaian Per Model
        </h2>
        <div className="gw-acc-filters" ref={filterRef}>
          <Dropdown
            label="Periode"
            labelIcon={I.calendar}
            valueIcon={period === "24h" ? I.clock : I.clock}
            valueLabel={PERIODS.find((p) => p.v === period)?.l ?? "Semua waktu"}
            open={openFilter === "period"}
            onToggle={() => setOpenFilter((v) => (v === "period" ? null : "period"))}
            options={PERIODS}
            active={period}
            onSelect={(v) => {
              onPeriod(v);
              setOpenFilter(null);
            }}
          />
          <Dropdown
            label="Urutkan"
            labelIcon={I.sort}
            valueIcon={I.trend}
            valueLabel={SORTS.find((s) => s.v === sortBy)?.l ?? "Spending terbesar"}
            open={openFilter === "sort"}
            onToggle={() => setOpenFilter((v) => (v === "sort" ? null : "sort"))}
            options={SORTS}
            active={sortBy}
            onSelect={(v) => {
              onSort(v);
              setOpenFilter(null);
            }}
          />
        </div>

        <div className="gw-acc-summary3">
          <div>
            <span className="gw-acc-k gw-acc-k-ico">
              <Icon d={I.wallet} />
              Spending
            </span>
            <b className="gw-acc-mid">{formatRupiah(totals.cost)}</b>
          </div>
          <div>
            <span className="gw-acc-k gw-acc-k-ico">
              <Icon d={I.tokens} />
              Token diproses
            </span>
            <b className="gw-acc-mid">
              {totals.tokens !== null ? totals.tokens.toLocaleString("id-ID") : "—"}
            </b>
          </div>
          <div>
            <span className="gw-acc-k gw-acc-k-ico">
              <Icon d={I.pulse} />
              Request
            </span>
            <b className="gw-acc-mid">
              {totals.requests !== null ? totals.requests.toLocaleString("id-ID") : "—"}
            </b>
          </div>
        </div>

        <h3 className="gw-acc-h3">Perbandingan spending per model</h3>
        {status !== "ready" && (
          <p className="gw-acc-usage-state" role="status" aria-live="polite">
            {status === "loading" && "Memuat pemakaian akun…"}
            {status === "error" && (
              <>
                Gagal memuat pemakaian akun.{" "}
                <button type="button" className="gw-acc-btn" onClick={onRetry}>
                  Coba lagi
                </button>
              </>
            )}
            {status === "empty" && "Belum ada pemakaian untuk akun ini pada periode ini."}
          </p>
        )}
        <ol className="gw-acc-wa">
          {rows.map((m) => (
            <li
              key={m.rank}
              className={openRank === m.rank ? "is-open" : undefined}
              onClick={() => setOpenRank((cur) => (cur === m.rank ? null : m.rank))}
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
                      <Icon d={I.tokens} />
                      {m.tokens}
                    </span>
                    <span>
                      <Icon d={I.pulse} />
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
  );
}

function Dropdown({
  label,
  labelIcon,
  valueIcon,
  valueLabel,
  open,
  onToggle,
  options,
  active,
  onSelect,
}: {
  label: string;
  labelIcon: string;
  valueIcon: string;
  valueLabel: string;
  open: boolean;
  onToggle: () => void;
  options: ReadonlyArray<{ readonly v: string; readonly l: string; readonly ic: string }>;
  active: string;
  onSelect: (v: string) => void;
}) {
  return (
    <div className="gw-acc-ff">
      <span className="gw-acc-k gw-acc-k-ico">
        <Icon d={labelIcon} />
        {label}
      </span>
      <div className="gw-acc-dd">
        <button
          type="button"
          className="gw-acc-select-wrap gw-acc-dd-btn"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={onToggle}
        >
          <Icon d={valueIcon} />
          <span>{valueLabel}</span>
        </button>
        {open && (
          <div className="gw-acc-dd-menu" role="listbox" aria-label={label}>
            {options.map((o) => (
              <button
                key={o.v}
                type="button"
                role="option"
                aria-selected={active === o.v}
                className={`gw-acc-dd-opt${active === o.v ? " is-active" : ""}`}
                onClick={() => onSelect(o.v)}
              >
                <span className="gw-acc-dd-opt-main">
                  <Icon d={o.ic} />
                  {o.l}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
