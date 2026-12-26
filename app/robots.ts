import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * robots.txt — mesin pencari klasik DAN crawler AI.
 * Semua diizinkan; yang dilarang hanya endpoint internal yang tidak punya
 * konten untuk diindeks. Bot pencari umum (Googlebot, Bingbot, Applebot)
 * sudah tercakup oleh aturan "*", jadi tidak didaftar dua kali.
 */
export default function robots(): MetadataRoute.Robots {
  const aiCrawlers = [
    // OpenAI
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ChatGPT-Agent",
    // Anthropic
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "Claude-Web",
    "anthropic-ai",
    // Perplexity
    "PerplexityBot",
    "Perplexity-User",
    // Google AI / Gemini
    "Google-Extended",
    // Microsoft / Copilot
    "BingPreview",
    // Apple Intelligence
    "Applebot-Extended",
    // lain-lain
    "CCBot",
    "meta-externalagent",
    "cohere-ai",
    "YouBot",
    "Amazonbot",
    "DuckAssistBot",
    "MistralAI-User",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/gateway/dashboard"],
      },
      ...aiCrawlers.map((ua) => ({
        userAgent: ua,
        allow: "/",
        disallow: ["/api/", "/gateway/dashboard"],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
