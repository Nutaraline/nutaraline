"use client";

import { CountUp } from "@/components/motion";
import { STATS } from "@/lib/content";

type Item = { v: string; suf?: string; label: string };

/**
 * Strip statistik. Varian "text" dipakai untuk data non-angka (badan hukum,
 * basis, fokus) — tanpa animasi hitung dan dengan ukuran huruf yang lebih
 * kecil supaya kalimatnya tetap terbaca.
 */
export default function StatsStrip({
  items = STATS,
  variant,
}: {
  items?: Item[];
  variant?: "text";
}) {
  return (
    <div className={`stats stats--${items.length}${variant ? " stats--text" : ""}`}>
      {items.map((s) => (
        <div className="stat" key={s.label}>
          <b className="stat-num">
            {variant === "text" ? s.v : <CountUp value={s.v} />}
            {s.suf && <em>{s.suf}</em>}
          </b>
          <span className="stat-lb">{s.label}</span>
          <i className="stat-bar" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}
