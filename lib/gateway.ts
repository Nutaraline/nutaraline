/**
 * Data gateway Nutaraline — diambil realtime dari API yang sama dengan
 * template web (https://nutaraline.co.uk/dashboard/api).
 * Set GATEWAY_API_ORIGIN=http://127.0.0.1:8181 untuk memakai dev-proxy lokal.
 */

export type LeaderRow = {
  model: string;
  total_tokens: number;
  requests: number;
  archived?: boolean;
};

export type Live = {
  successfulTokensCurrentMinute?: number;
  successfulTokens60s?: number;
  successfulRequestsCurrentMinute?: number;
  successfulRequests60s?: number;
  onlineUsers5m?: number;
};

export type RecentRow = {
  id: number;
  ts: number;
  model: string;
  promptTokens?: number;
  completionTokens?: number;
  totalTokens?: number;
  status?: number;
  latencyMs?: number;
  stream?: boolean;
};

export type LeaderboardRow = {
  username?: string;
  display_name?: string;
  total_tokens?: number;
  requests?: number;
  rank?: number;
  favorite_model?: string;
  favorite_model_name?: string;
};

export type LeaderboardPage = {
  items?: LeaderboardRow[];
  total?: number;
  pages?: number;
  page?: number;
  page_size?: number;
};

export type PerfBand = {
  sampleCount?: number;
  avgLatencyMs?: number;
};

export type PerfHour = {
  start?: number;
  end?: number;
  requests?: number;
  successfulRequests?: number;
  totalTokens?: number;
  promptTokens?: number;
  completionTokens?: number;
};

export type PerfModel = {
  model: string;
  archived?: boolean;
  requests?: number;
  successfulRequests?: number;
  totalTokens?: number;
  latency?: {
    sampleCount?: number;
    avgLatencyMs?: number;
    bands?: Record<string, PerfBand>;
  };
  usageHourly?: PerfHour[];
};

export type Dash = {
  generatedAt?: number;
  modelPerformance24h?: {
    windowStart?: number;
    windowEnd?: number;
    bucketSeconds?: number;
    models?: PerfModel[];
  };
  leaderboard?: LeaderboardRow[];
  leaderboard_page_1?: LeaderboardPage;
  leaderboardPagination?: LeaderboardPage;
  stats?: {
    tokensAllTime?: number;
    tokens24h?: number;
    requestsAllTime?: number;
    ok24h?: number;
    error24h?: number;
    rps10s?: number;
    avgLatencyMs?: number;
  };
  recent?: RecentRow[];
  modelLeaderboard?: LeaderRow[];
  catalog?: Array<{
    id: string;
    name?: string;
    logo?: string;
    billing_policy?: string;
    type?: string;
    pricing_unit?: string;
    price_idr_min?: number;
    price_idr_max?: number;
    availability?: string;
    unlimited_policy?: { covered?: boolean };
    capabilities?: {
      contextWindow?: number;
      maxOutput?: number;
      vision?: boolean;
      reasoning?: boolean;
      tools?: boolean;
    };
    architecture?: { input_modalities?: string[]; output_modalities?: string[] };
    pricing?: {
      input?: number;
      output?: number;
      paid_unlimited?: {
        input?: number;
        output?: number;
        discount_percent?: number;
      };
    };
    popularity?: { users?: number; requests?: number; tokens?: number };
  }>;
  archivedModels?: Array<{
    id?: string;
    name?: string;
    inputTokens?: number;
    outputTokens?: number;
    legacyUnsplitTokens?: number;
    requests?: number;
    pricing?: { input?: number; output?: number };
    dailyUsage?: Array<{
      date?: string;
      inputTokens?: number;
      outputTokens?: number;
      tokens?: number;
      requests?: number;
    }>;
  }>;
};

export type GatewayData = { dash: Dash | null; live: Live | null };

export type CatalogModel = {
  id: string;
  name: string;
  logo?: string;
  vision: boolean;
  reasoning: boolean;
  tools: boolean;
  inputImage: boolean;
  kind: "text" | "image" | "video" | "decision";
  modalities: string[];
  contextWindow: number;
  maxOutput: number;
  inputPrice: number;
  outputPrice: number;
  unlimited: boolean;
  unlimitedInput?: number;
  unlimitedOutput?: number;
  unlimitedDiscount?: number;
  users: number;
  requests: number;
  tokens: number;
  mediaType?: string;
  pricingUnit?: string;
  priceMin?: number;
  priceMax?: number;
  availability?: string;
};

export type ArchivedDay = {
  date: string;
  inputTokens: number;
  outputTokens: number;
  tokens: number;
  requests: number;
};

export type ArchivedModel = {
  id: string;
  name: string;
  logo?: string;
  inputTokens: number;
  outputTokens: number;
  legacyTokens: number;
  requests: number;
  inputPrice: number;
  outputPrice: number;
  dailyUsage: ArchivedDay[];
};

export type ModelItem = {
  id: string;
  name: string;
  tokens: number;
  requests: number;
  archived: boolean;
  logo?: string;
};

export const MODELS_FALLBACK: ModelItem[] = [
  { id: "deepseek-v4.1-flash", name: "DeepSeek V4.1 Flash LoRA", tokens: 321978459656, requests: 2183532, archived: true, logo: "deepseek" },
  { id: "deepseek-v4.1-flash-1017", name: "DeepSeek V4.1 Flash 1017 LoRA", tokens: 218509339855, requests: 1925732, archived: false, logo: "deepseek" },
  { id: "deepseek-v4.1-flash-1017:flex", name: "DeepSeek V4.1 Flash 1017 Flex", tokens: 195041808052, requests: 1773435, archived: false, logo: "deepseek" },
  { id: "mercury-3", name: "Mercury 3", tokens: 105232414227, requests: 914650, archived: false, logo: "inception" },
  { id: "muse-spark-1.3", name: "Muse Spark 1.3", tokens: 64075381978, requests: 459533, archived: true },
];

export function gatewayOrigin() {
  return (process.env.GATEWAY_API_ORIGIN ?? "https://nutaraline.co.uk").replace(
    /\/$/,
    "",
  );
}

export async function fetchGateway(page = 1): Promise<GatewayData> {
  const origin = gatewayOrigin();
  const get = <T,>(url: string) =>
    fetch(url, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    }).then((r) => (r.ok ? (r.json() as Promise<T>) : null));

  const p = Math.max(1, Math.floor(page));
  try {
    const [dash, act] = await Promise.all([
      get<Dash>(`${origin}/dashboard/api?leaderboard_page=${p}`),
      get<{ live?: Live }>(`${origin}/dashboard/api?activity=1`),
    ]);
    return { dash, live: act?.live ?? null };
  } catch {
    return { dash: null, live: null };
  }
}

export function buildGatewayView({ dash, live }: GatewayData) {
  const stats = dash?.stats ?? {};

  const tokensAll = stats.tokensAllTime ?? 1451963694143;
  const tokens24h = stats.tokens24h ?? 18227761165;
  const requestsAll = stats.requestsAllTime ?? 13126866;
  const ok24h = stats.ok24h ?? 167830;
  const err24h = stats.error24h ?? 279;
  const rps = stats.rps10s ?? 1.8;

  const names = new Map<string, string>();
  const logos = new Map<string, string>();
  for (const c of dash?.catalog ?? []) {
    names.set(c.id, c.name ?? c.id);
    if (c.logo) logos.set(c.id, c.logo);
  }
  for (const a of dash?.archivedModels ?? [])
    if (a.id) {
      names.set(a.id, a.name ?? a.id);
      if (a.id.includes("deepseek")) logos.set(a.id, "deepseek");
    }

  const leader = (dash?.modelLeaderboard ?? []).slice(0, 5);
  const models: ModelItem[] =
    leader.length === 5
      ? leader.map((m) => ({
          id: m.model,
          name: names.get(m.model) ?? m.model,
          tokens: m.total_tokens,
          requests: m.requests,
          archived: Boolean(m.archived),
          logo:
            logos.get(m.model) ??
            (m.model.toLowerCase().includes("deepseek") ? "deepseek" : undefined),
        }))
      : MODELS_FALLBACK;

  const top = models[0];
  const sumTop = models.reduce((a, m) => a + m.tokens, 0) || 1;
  const sumTopReq = models.reduce((a, m) => a + m.requests, 0);
  const others: ModelItem = {
    id: "lainnya",
    name: "Lainnya",
    tokens: Math.max(0, tokensAll - sumTop),
    requests: Math.max(0, requestsAll - sumTopReq),
    archived: false,
  };
  const chartModels = [...models, others];
  const topShare = ((top.tokens / sumTop) * 100).toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const liveTokens =
    live?.successfulTokensCurrentMinute ?? live?.successfulTokens60s ?? 13074483;
  const liveRequests =
    live?.successfulRequestsCurrentMinute ?? live?.successfulRequests60s ?? 129;
  const online = live?.onlineUsers5m ?? 44;

  return {
    tokensAll,
    tokens24h,
    requestsAll,
    ok24h,
    err24h,
    rps,
    models,
    chartModels,
    top,
    topShare,
    liveTokens,
    liveRequests,
    online,
    avgLatencyMs: stats.avgLatencyMs ?? 8535,
    generatedAt: dash?.generatedAt ?? 0,
    leaderboard: (
      dash?.leaderboard && dash.leaderboard.length
        ? dash.leaderboard
        : (dash?.leaderboard_page_1?.items ?? [])
    ).map((r, i) => {
      const fid = r.favorite_model ?? "";
      const rawFav = r.favorite_model_name ?? (fid || "—");
      const favoriteArchived = /\(arsip\)/i.test(rawFav);
      const favorite = rawFav.replace(/\s*\(arsip\)\s*/i, "").trim() || "—";
      return {
        key: `${r.username ?? "u"}-${i}`,
        name: r.display_name ?? r.username ?? "Hidden",
        rank: r.rank ?? i + 1,
        tokens: r.total_tokens ?? 0,
        requests: r.requests ?? 0,
        favorite,
        favoriteArchived,
        logo:
          logos.get(fid) ??
          (fid.toLowerCase().includes("deepseek") ? "deepseek" : undefined),
      };
    }),
    catalog: (dash?.catalog ?? []).map((c) => {
      const id = c.id;
      const caps = c.capabilities ?? {};
      const arch = c.architecture ?? {};
      const isImage = id.startsWith("image/");
      const isVideo = id.startsWith("video/");
      const kind: CatalogModel["kind"] = isImage
        ? "image"
        : isVideo
          ? "video"
          : "text";
      const pu = c.pricing?.paid_unlimited;
      return {
        id,
        name: c.name ?? id,
        logo:
          c.logo ??
          (id.toLowerCase().includes("deepseek") ? "deepseek" : undefined),
        vision: Boolean(caps.vision),
        reasoning: Boolean(caps.reasoning),
        tools: Boolean(caps.tools),
        inputImage: (arch.input_modalities ?? []).includes("image"),
        modalities: (arch.input_modalities ?? []).map((m) =>
          m === "image"
            ? "Vision"
            : m === "audio"
              ? "Audio"
              : m === "video"
                ? "Video"
                : m === "pdf"
                  ? "PDF"
                  : "Teks",
        ),
        kind,
        contextWindow: caps.contextWindow ?? 0,
        maxOutput: caps.maxOutput ?? 0,
        inputPrice: c.pricing?.input ?? 0,
        outputPrice: c.pricing?.output ?? 0,
        unlimited: Boolean(c.unlimited_policy?.covered) || Boolean(pu),
        unlimitedInput: pu?.input,
        unlimitedOutput: pu?.output,
        unlimitedDiscount: pu?.discount_percent,
        users: c.popularity?.users ?? 0,
        requests: c.popularity?.requests ?? 0,
        tokens: c.popularity?.tokens ?? 0,
        mediaType: c.type,
        pricingUnit: c.pricing_unit,
        priceMin: c.price_idr_min,
        priceMax: c.price_idr_max,
        availability: c.availability,
      };
    }),
    perf: {
      windowStart: dash?.modelPerformance24h?.windowStart ?? 0,
      windowEnd: dash?.modelPerformance24h?.windowEnd ?? 0,
      models: (dash?.modelPerformance24h?.models ?? []).map((m) => ({
        id: m.model,
        name: names.get(m.model) ?? m.model,
        logo:
          logos.get(m.model) ??
          (m.model.toLowerCase().includes("deepseek") ? "deepseek" : undefined),
        archived: Boolean(m.archived),
        requests: m.requests ?? 0,
        successful: m.successfulRequests ?? 0,
        tokens: m.totalTokens ?? 0,
        avgLatencyMs: m.latency?.avgLatencyMs ?? 0,
        bands: m.latency?.bands ?? {},
        hourly: (m.usageHourly ?? []).map((h) => ({
          start: h.start ?? 0,
          end: h.end ?? 0,
          requests: h.requests ?? 0,
          tokens: h.totalTokens ?? 0,
          promptTokens: h.promptTokens ?? 0,
          completionTokens: h.completionTokens ?? 0,
        })),
      })),
    },
    leaderboardPagination: {
      total: dash?.leaderboardPagination?.total ?? dash?.leaderboard_page_1?.total ?? 0,
      pages: dash?.leaderboardPagination?.pages ?? dash?.leaderboard_page_1?.pages ?? 1,
      page: dash?.leaderboardPagination?.page ?? dash?.leaderboard_page_1?.page ?? 1,
      pageSize:
        dash?.leaderboardPagination?.page_size ?? dash?.leaderboard_page_1?.page_size ?? 10,
    },
    archived: (dash?.archivedModels ?? [])
      .filter((m) => m.id)
      .map((m) => ({
        id: m.id as string,
        name: m.name ?? (m.id as string),
        logo: m.id?.toLowerCase().includes("deepseek")
          ? "deepseek"
          : undefined,
        inputTokens: m.inputTokens ?? 0,
        outputTokens: m.outputTokens ?? 0,
        legacyTokens: m.legacyUnsplitTokens ?? 0,
        requests: m.requests ?? 0,
        inputPrice: m.pricing?.input ?? 0,
        outputPrice: m.pricing?.output ?? 0,
        dailyUsage: (m.dailyUsage ?? []).map((d) => ({
          date: d.date ?? "",
          inputTokens: d.inputTokens ?? 0,
          outputTokens: d.outputTokens ?? 0,
          tokens: d.tokens ?? 0,
          requests: d.requests ?? 0,
        })),
      })),
    recent: (dash?.recent ?? []).slice(0, 10).map((r) => ({
      ...r,
      name: names.get(r.model) ?? r.model,
      logo:
        logos.get(r.model) ??
        (r.model.toLowerCase().includes("deepseek") ? "deepseek" : undefined),
    })),
  };
}

export const fmtNum = (n: number | undefined) =>
  typeof n === "number" && Number.isFinite(n)
    ? n.toLocaleString("id-ID")
    : "—";

export const fmtDec = (n: number | undefined) =>
  typeof n === "number" && Number.isFinite(n)
    ? n.toLocaleString("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : "—";


export async function fetchDecisionCatalog(): Promise<CatalogModel[]> {
  const origin = gatewayOrigin();
  try {
    const res = await fetch(`${origin}/v1/decisions/models`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      data?: Array<{
        id: string;
        name?: string;
        state?: string;
        input_price?: number;
        output_price?: number;
        declared_input_context?: number;
        provider_declared_modalities?: string[];
        pricing?: { input?: number; output?: number };
        popularity?: { users?: number; requests?: number; tokens?: number };
      }>;
    };
    return (data.data ?? [])
      .filter((m) => m.state !== "archived")
      .map((m) => {
        const raw = m.provider_declared_modalities ?? ["text"];
        const modalities = raw.map((x) =>
          x === "image"
            ? "Vision"
            : x === "audio"
              ? "Audio"
              : x === "video"
                ? "Video"
                : x === "pdf"
                  ? "PDF"
                  : "Teks",
        );
        return {
          id: m.id,
          name: m.name ?? m.id,
          logo: m.id.includes("gemini") ? "gemini" : undefined,
          vision: raw.includes("image"),
          reasoning: false,
          tools: false,
          inputImage: raw.includes("image"),
          kind: "decision" as const,
          modalities,
          contextWindow: m.declared_input_context ?? 0,
          maxOutput: 0,
          inputPrice: m.pricing?.input ?? m.input_price ?? 0,
          outputPrice: m.pricing?.output ?? m.output_price ?? 0,
          unlimited: false,
          unlimitedInput: undefined,
          unlimitedOutput: undefined,
          users: m.popularity?.users ?? 0,
          requests: m.popularity?.requests ?? 0,
          tokens: m.popularity?.tokens ?? 0,
        };
      });
  } catch {
    return [];
  }
}
