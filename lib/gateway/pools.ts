/** Pemetaan data mentah /api/model-pools menjadi daftar pool siap render. */

export type PoolModelInfo = {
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

export type PoolGroup = {
  id: string;
  name: string;
  models: string[];
  availability?: { state?: string; percent?: number | null };
};

export type PoolsDashShape = {
  catalog?: Array<{ id: string; name?: string; logo?: string }>;
  archivedModels?: Array<{ id?: string; name?: string }>;
};

export type PoolsShape = {
  groups?: PoolGroup[];
  models?: Record<string, PoolModelInfo>;
};

export type PoolsApiCorpus = { pools: PoolsShape | null; dash: PoolsDashShape | null };

export type PoolViewGroup = {
  id: string;
  name: string;
  state: string;
  percent: number | null;
  models: Array<{ id: string; name: string; logo?: string }>;
  window?: PoolModelInfo["window"];
};

export function buildPoolGroups(data: PoolsApiCorpus | null): PoolViewGroup[] {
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

  const groups: PoolViewGroup[] = (pools?.groups ?? []).map((g) => {
    const firstInfo = g.models.map((id) => pools?.models?.[id]).find((m) => m?.window);
    const availability = g.availability ?? {};
    const state = availability.state ?? "unverified";
    let percent: number | null = null;
    if (state === "unavailable") percent = 0;
    else if (state === "available" && typeof availability.percent === "number")
      percent = Math.max(0, Math.min(100, availability.percent));
    else if (g.id === "pool-cline") percent = 100;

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

  // Gabungkan seluruh pool pendukung menjadi NutaraPass Pool.
  const dedicated = groups.find((g) => g.id === "pool-river") ?? groups[0];
  const others = groups.filter((g) => g !== dedicated);
  if (dedicated && others.length) {
    const flex = others.find((g) => g.id === "pool-river-flex") ?? others[0];
    const seen = new Set<string>();
    const models = others
      .flatMap((g) => g.models)
      .filter((m) => {
        if (seen.has(m.id)) return false;
        seen.add(m.id);
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name, "id"));
    const nutara: PoolViewGroup = {
      id: "pool-nutarapass",
      name: "NutaraPass Pool",
      state: flex?.state ?? "available",
      percent: flex?.percent ?? 100,
      window: flex?.window,
      models,
    };
    return [dedicated, nutara];
  }
  return groups;
}

export function poolStatusLabel(state: string): string {
  if (state === "available") return "Tersedia";
  if (state === "unavailable") return "Tidak tersedia";
  return "Belum terverifikasi";
}

export function formatPoolReset(ts?: number): string {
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

export const formatPoolNumber = (n: number | undefined): string =>
  typeof n === "number" && Number.isFinite(n) ? n.toLocaleString("id-ID") : "—";
