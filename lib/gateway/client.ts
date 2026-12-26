import "server-only";
import type { CatalogModel, Dash, GatewayData, Live } from "./types";
import { gatewayOrigin } from "@/lib/gateway-server";

/*
 * Akses data Gateway dari backend Nutaraline. Semua fetch dibungkus timeout
 * dan mengembalikan nilai kosong yang aman saat upstream gagal.
 */

export async function fetchGateway(page = 1): Promise<GatewayData> {
  const origin = gatewayOrigin();
  const get = <T,>(url: string) =>
    fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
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

export async function fetchDecisionCatalog(): Promise<CatalogModel[]> {
  const origin = gatewayOrigin();
  try {
    const res = await fetch(`${origin}/v1/decisions/models`, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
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
