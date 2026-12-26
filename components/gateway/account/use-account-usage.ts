"use client";

import { useCallback, useEffect, useState } from "react";
import { formatRupiah } from "@/lib/format";
import type { SpendingRow } from "./types";

type UsageStatus = "loading" | "ready" | "error" | "empty";
type Totals = { cost: number | null; tokens: number | null; requests: number | null };

type UsageResponse = {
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
  totals?: { cost_idr?: number | null; total_tokens?: number; requests?: number };
};

const num = (n: number | undefined) => (n ?? 0).toLocaleString("id-ID");

/** Muat pemakaian per model untuk periode & urutan terpilih. */
export function useAccountUsage(
  period: string,
  sortBy: string,
  onUnauthorized: () => void,
) {
  const [status, setStatus] = useState<UsageStatus>("loading");
  const [rows, setRows] = useState<SpendingRow[]>([]);
  const [totals, setTotals] = useState<Totals>({
    cost: null,
    tokens: null,
    requests: null,
  });
  const [tick, setTick] = useState(0);

  const retry = useCallback(() => setTick((n) => n + 1), []);

  useEffect(() => {
    let alive = true;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    queueMicrotask(() => {
      if (alive) setStatus("loading");
    });

    fetch(`/api/gateway/account-usage?period=${period}&sort=${sortBy}`, {
      cache: "no-store",
      signal: ctrl.signal,
    })
      .then(async (res) => {
        if (res.status === 401) {
          if (alive) onUnauthorized();
          return null;
        }
        if (!res.ok) throw new Error("bad");
        return (await res.json()) as UsageResponse;
      })
      .then((data) => {
        if (!alive || !data) return;
        const items = data.items ?? [];
        const totalCost =
          typeof data.totals?.cost_idr === "number" ? data.totals.cost_idr : 0;
        const maxCost = Math.max(
          ...items.map((x) => (typeof x.cost_idr === "number" ? x.cost_idr : 0)),
          1,
        );
        const mapped: SpendingRow[] = items.map((x, i) => {
          const cost = typeof x.cost_idr === "number" ? x.cost_idr : 0;
          return {
            rank: String(x.rank ?? i + 1).padStart(2, "0"),
            id: x.model ?? "",
            name: x.name ?? x.model ?? "—",
            spend: formatRupiah(cost),
            tokens: `${num(x.total_tokens)} token`,
            requests: `${num(x.requests)} request`,
            pct: `${
              totalCost > 0
                ? ((cost / totalCost) * 100).toLocaleString("id-ID", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })
                : "0"
            }% dari total`,
            bar: Math.max(2, Math.round((cost / maxCost) * 100)),
            input: num(x.prompt_tokens),
            output: num(x.completion_tokens),
          };
        });
        setRows(mapped);
        setTotals({
          cost: typeof data.totals?.cost_idr === "number" ? data.totals.cost_idr : null,
          tokens: typeof data.totals?.total_tokens === "number" ? data.totals.total_tokens : null,
          requests: typeof data.totals?.requests === "number" ? data.totals.requests : null,
        });
        setStatus(mapped.length ? "ready" : "empty");
      })
      .catch(() => {
        if (!alive) return;
        setRows([]);
        setStatus("error");
      })
      .finally(() => clearTimeout(timer));

    return () => {
      alive = false;
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [period, sortBy, tick, onUnauthorized]);

  return { status, rows, totals, retry };
}
