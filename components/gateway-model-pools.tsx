"use client";

import { memo, useEffect, useState } from "react";
import ModelLogo from "@/components/model-logo";

type PoolModelInfo = {
  availability?: {
    state?: string;
    percent?: number | null;
    source_state?: string;
  };
  window?: {
    limit_tokens?: number;
    used_tokens?: number;
    used_percent?: number;
    reset_at?: number;
    window_seconds?: number;
  };
};

type PoolGroup = {
  id: string;
  name: string;
  models: string[];
  availability?: { state?: string; percent?: number | null };
};

type DashShape = {
  catalog?: Array<{ id: string; name?: string; logo?: string }>;
  archivedModels?: Array<{ id?: string; name?: string }>;
};

type PoolsShape = {
  groups?: PoolGroup[];
  models?: Record<string, PoolModelInfo>;
};

type ViewGroup = {
  id: string;
  name: string;
  state: string;
  percent: number | null;
  models: Array<{ id: string; name: string; logo?: string }>;
  window?: PoolModelInfo["window"];
};

type ApiCorpus = { pools: PoolsShape | null; dash: DashShape | null };

function buildGroups(data: ApiCorpus | null): { groups: ViewGroup[]; updated: number } {
  const pools = data?.pools;
  const catalog = data?.dash?.catalog ?? [];
  const archived = data?.dash?.archivedModels ?? [];
  const names = new Map<string, string>();
  const logos = new Map<string, string>();
  for (const c of catalog) {
    names.set(c.id, c.name ?? c.id);
    if (c.logo) logos.set(c.id, c.logo);
  }
  for (const a of archived) if (a.id) names.set(a.id, a.name ?? a.id);

  const groups = (pools?.groups ?? []).map((g) => {
    const firstInfo = g.models
      .map((id) => pools?.models?.[id])
      .find((m) => m?.window);
    const availability = g.availability ?? {};
    const state = availability.state ?? "unverified";
    let percent: number | null = null;
    if (state === "unavailable") percent = 0;
    else if (state === "available" && typeof availability.percent === "number")
      percent = Math.max(0, Math.min(100, availability.percent));
    else if (g.name === "Stable Pool") percent = 100;

    return {
      id: g.id,
      name: g.name,
      state,
      percent,
      window: firstInfo?.window,
      models: g.models
        .map((id) => ({
          id,
          name: names.get(id) ?? id,
          logo:
            logos.get(id) ??
            (id.toLowerCase().includes("deepseek") ? "deepseek" : undefined),
        }))
        .sort((a, b) => a.name.localeCompare(b.name, "id")),
    };
  });

  /* Gabungkan Stable Pool + Flex Pool menjadi NutaraPass Pool (pemakaian ikut Flex). */
  const dedicated = groups.find((g) => g.id === "pool-river") ?? groups[0];
  const others = groups.filter((g) => g !== dedicated);
  if (dedicated && others.length) {
    const flex =
      others.find((g) => g.id === "pool-river-flex") ?? others[0];
    const mergedModels = others.flatMap((g) => g.models);
    const seen = new Set<string>();
    const models = mergedModels
      .filter((m) => {
        if (seen.has(m.id)) return false;
        seen.add(m.id);
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name, "id"));
    const nutara: ViewGroup = {
      id: "pool-nutarapass",
      name: "NutaraPass Pool",
      state: flex?.state ?? "available",
      percent: flex?.percent ?? 100,
      window: flex?.window,
      models,
    };
    return { groups: [dedicated, nutara], updated: Date.now() };
  }
  return { groups, updated: Date.now() };
}

function resetLabel(ts?: number) {
  if (!ts) return "—";
  const d = new Date(ts * 1000);
  return `${d.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    timeZone: "Asia/Jakarta",
  })}, ${d.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  })} WIB`;
}

const num = (n: number | undefined) =>
  typeof n === "number" && Number.isFinite(n) ? n.toLocaleString("id-ID") : "—";

function statusLabel(state: string) {
  if (state === "available") return "Tersedia";
  if (state === "unavailable") return "Tidak tersedia";
  return "Belum terverifikasi";
}

const PoolsView = memo(function PoolsView({
  groups,
}: {
  groups: ViewGroup[];
}) {
  return (
    <div className="gw-pools">
      {groups.map((g) => {
        const unlimited = g.percent === null && g.state === "available";
        const win = g.window;
        const flexUsed = typeof win?.used_percent === "number" ? win.used_percent : null;
        const meterPct = unlimited
          ? 100
          : g.name.toLowerCase().includes("flex")
            ? Math.max(0, Math.min(100, 100 - (flexUsed ?? 0)))
            : (g.percent ?? 0);
        const isFlex = Boolean(win);

        return (
          <section key={g.id} className="gw-pool" aria-label={g.name}>
            <header className="gw-pool-head">
              <h3>{g.name}</h3>
              <span className={`gw-pool-status is-${g.state}`}>
                <i aria-hidden="true" />
                {statusLabel(g.state)}
              </span>
            </header>

            <ul className="gw-pool-models">
              {g.models.map((m) => (
                <li key={m.id}>
                  <span className="gw-pool-ico" aria-hidden="true">
                    <ModelLogo id={m.id} logo={m.logo} />
                  </span>
                  <span>{m.name}</span>
                </li>
              ))}
            </ul>

            {unlimited ? (
              <div className="gw-pool-limit">
                <span>Tanpa batas</span>
                <b className="gw-pool-inf">∞</b>
              </div>
            ) : isFlex && win ? (
              <div className="gw-pool-usage">
                <div className="gw-pool-usage-row">
                  <span>Terpakai / 5 jam</span>
                  <b>
                    {num(win.used_tokens)}{" "}
                    <span className="gw-pool-limit-val">
                      / {num(win.limit_tokens)}
                    </span>
                  </b>
                </div>
                <div className="gw-pool-meter" aria-hidden="true">
                  <i
                    style={{
                      width: `${Math.max(2, Math.min(100, flexUsed ?? 0))}%`,
                    }}
                  />
                </div>
                <span className="gw-pool-reset">
                  Reset {resetLabel(win.reset_at)}
                </span>
              </div>
            ) : (
              <div className="gw-pool-quota">
                <div className="gw-pool-usage-row">
                  <span>Sisa kuota</span>
                  <b>{g.percent !== null ? `${Math.round(g.percent)}%` : "—"}</b>
                </div>
                <div className="gw-pool-meter" aria-hidden="true">
                  <i style={{ width: `${meterPct}%` }} />
                </div>
                <span className="gw-pool-reset">Pool Normal dan Stabil</span>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
});

function PoolSkeleton() {
  return (
    <section className="gw-pool gw-pool-skeleton" aria-hidden="true">
      <header className="gw-pool-head">
        <span className="gw-sk gw-sk-title" />
        <span className="gw-sk gw-sk-pill" />
      </header>
      <ul className="gw-pool-models">
        {Array.from({ length: 7 }).map((_, i) => (
          <li key={i}>
            <span className="gw-sk gw-sk-ico" />
            <span className="gw-sk gw-sk-line" style={{ width: `${58 + ((i * 13) % 34)}%` }} />
          </li>
        ))}
      </ul>
      <div className="gw-pool-quota">
        <div className="gw-pool-usage-row">
          <span className="gw-sk gw-sk-label" />
          <span className="gw-sk gw-sk-value" />
        </div>
        <div className="gw-sk gw-sk-meter" />
        <span className="gw-sk gw-sk-caption" />
      </div>
    </section>
  );
}

/** Tab Model: pool model (Dedicated LoRA / Stable / Flex) dari API model-pools. */
export default function GatewayModelPools() {
  const [data, setData] = useState<ApiCorpus | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const res = await fetch("/api/gateway/pools", { cache: "no-store" });
        if (!res.ok) throw new Error("bad");
        const next = (await res.json()) as ApiCorpus;
        if (alive) {
          setData(next);
          setFailed(false);
        }
      } catch {
        if (alive) setFailed(true);
      }
    };
    load();
    const id = setInterval(load, 10000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  const { groups } = buildGroups(data);

  if (!groups.length) {
    if (failed) {
      return (
        <section className="gw-tab-panel">
          <div className="gw-wrap">
            <p className="gw-tab-placeholder">
              <b>Model Pool</b>
              <span>Gagal memuat data pool.</span>
            </p>
          </div>
        </section>
      );
    }
    return (
      <section className="gw-tab-panel gw-pools-panel">
        <div className="gw-wrap">
          <div
            className="gw-pools"
            aria-busy="true"
            aria-label="Memuat data pool"
          >
            <PoolSkeleton />
            <PoolSkeleton />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="gw-tab-panel gw-pools-panel">
      <div className="gw-wrap">
        <PoolsView groups={groups} />
      </div>
    </section>
  );
}
