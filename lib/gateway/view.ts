import type { CatalogModel, GatewayData, ModelItem } from "./types";

/**
 * Pemetaan data mentah API Gateway menjadi view-model siap render.
 * Fungsi murni: tidak menyentuh jaringan / DOM, mudah diuji.
 */
export function buildGatewayView({ dash, live }: GatewayData) {
  const stats = dash?.stats ?? {};

  const hasData = Boolean(dash);
  const tokensAll = stats.tokensAllTime ?? 0;
  const tokens24h = stats.tokens24h ?? 0;
  const requestsAll = stats.requestsAllTime ?? 0;
  const ok24h = stats.ok24h ?? 0;
  const err24h = stats.error24h ?? 0;
  const rps = stats.rps10s ?? 0;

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
  const models: ModelItem[] = leader.map((m) => ({
    id: m.model,
    name: names.get(m.model) ?? m.model,
    tokens: m.total_tokens,
    requests: m.requests,
    archived: Boolean(m.archived),
    logo:
      logos.get(m.model) ??
      (m.model.toLowerCase().includes("deepseek") ? "deepseek" : undefined),
  }));

  const top: ModelItem =
    models[0] ?? { id: "", name: "—", tokens: 0, requests: 0, archived: false };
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
    live?.successfulTokensCurrentMinute ?? live?.successfulTokens60s ?? 0;
  const liveRequests =
    live?.successfulRequestsCurrentMinute ?? live?.successfulRequests60s ?? 0;
  const online = live?.onlineUsers5m ?? 0;

  return {
    hasData,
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
    avgLatencyMs: stats.avgLatencyMs ?? 0,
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
