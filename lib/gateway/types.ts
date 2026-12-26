/** Tipe data Gateway Nutaraline (client-safe, tanpa dependensi server). */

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
