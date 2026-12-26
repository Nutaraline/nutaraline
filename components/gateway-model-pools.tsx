"use client";

import { useEffect, useState } from "react";
import { PoolCard, PoolSkeleton } from "@/components/gateway/models/pool-card";
import { buildPoolGroups, type PoolsApiCorpus } from "@/lib/gateway/pools";

/** Tab Model: pool model (Dedicated LoRA Pool / NutaraPass Pool) dari API model-pools. */
export default function GatewayModelPools() {
  const [data, setData] = useState<PoolsApiCorpus | null>(null);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let alive = true;
    let busy = false;
    let current: AbortController | null = null;
    const load = async () => {
      if (busy || document.hidden) return;
      busy = true;
      current = new AbortController();
      const timer = setTimeout(() => current?.abort(), 12000);
      try {
        const res = await fetch("/api/gateway/pools", {
          cache: "no-store",
          signal: current.signal,
        });
        if (!res.ok) throw new Error("bad");
        const next = (await res.json()) as PoolsApiCorpus;
        if (alive) {
          setData(next);
          setFailed(false);
        }
      } catch {
        if (alive) setFailed(true);
      } finally {
        clearTimeout(timer);
        busy = false;
      }
    };
    load();
    const id = setInterval(load, 15000);
    const onVisible = () => {
      if (!document.hidden) load();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      alive = false;
      current?.abort();
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [retry]);

  const groups = buildPoolGroups(data);

  if (!groups.length) {
    if (failed) {
      return (
        <section className="gw-tab-panel">
          <div className="gw-wrap">
            <p className="gw-tab-placeholder" role="status">
              <b>Model Pool</b>
              <span>Gagal memuat data pool.</span>
              <button
                type="button"
                className="gw-acc-btn"
                onClick={() => {
                  setFailed(false);
                  setRetry((n) => n + 1);
                }}
              >
                Coba lagi
              </button>
            </p>
          </div>
        </section>
      );
    }
    return (
      <section className="gw-tab-panel gw-pools-panel">
        <div className="gw-wrap">
          <div className="gw-pools" aria-busy="true" aria-label="Memuat data pool">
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
        <div className="gw-pools">
          {groups.map((g) => (
            <PoolCard key={g.id} group={g} />
          ))}
        </div>
      </div>
    </section>
  );
}
