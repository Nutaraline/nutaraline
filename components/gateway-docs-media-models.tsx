"use client";

import { useMemo, useRef, useState } from "react";
import type { CatalogModel } from "@/lib/gateway";
import ModelLogo from "@/components/model-logo";

const PROVIDER: Record<string, string> = {
  gateway: "Nutaraline",
  flux: "Black Forest Labs",
  bytedance: "ByteDance",
  gemini: "Google",
  google: "Google",
  openai: "OpenAI",
  ideogram: "Ideogram",
  krea: "Krea",
  minimax: "MiniMax",
  inception: "Inception",
};

const HEAD_ICONS = {
  model: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  provider: "M4 21V5l8-3 8 3v16M9 9h6M9 13h6M9 17h6",
  type: "M3 5h18v14H3V5Zm3 10 4-4 3 3 3-3 4 4M8 9h.01",
  price: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
};

const TYPE_ICON: Record<string, string> = {
  image: "M3 5h18v14H3V5Zm3 10 4-4 3 3 3-3 4 4M8 9h.01",
  video: "M3 6h13v12H3V6Zm16 4 3-2v8l-3-2v-4Z",
};

function Ico({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Katalog model gambar & video di dokumentasi (data live /api/v1/models). */
export default function DocsMediaModels({
  models,
}: {
  models: CatalogModel[];
}) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(id);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), 1500);
    } catch {
      /* ignore */
    }
  };

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorted = [...models].sort((a, b) =>
      a.name.localeCompare(b.name, "id"),
    );
    if (!q) return sorted;
    return sorted.filter(
      (m) =>
        m.name.toLowerCase().includes(q) || m.id.toLowerCase().includes(q),
    );
  }, [models, query]);

  return (
    <div className="gw-docs-models gw-docs-media-models">
      <p className="gw-docs-models-intro">
        Rupiah per request dari saldo prabayar; harga bergantung konfigurasi dan
        jumlah hasil. Katalog aktif:{" "}
        <code className="gw-docs-endpoint-code">GET /api/v1/models</code>. Buka
        model untuk konfigurasi terverifikasi; images = jumlah referensi.
      </p>
      <label className="gw-docs-search">
        <span>Cari model</span>
        <input
          type="search"
          placeholder="Nama atau ID model"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Cari model gambar dan video"
        />
      </label>

      <div className="gw-docs-models-scroll">
        <table className="gw-docs-models-table">
          <thead>
            <tr>
              <th>
                <span className="gw-docs-th">
                  <Ico d={HEAD_ICONS.model} />
                  Model
                </span>
              </th>
              <th>
                <span className="gw-docs-th">
                  <Ico d={HEAD_ICONS.provider} />
                  Provider
                </span>
              </th>
              <th>
                <span className="gw-docs-th">
                  <Ico d={HEAD_ICONS.type} />
                  Tipe
                </span>
              </th>
              <th>
                <span className="gw-docs-th">
                  <Ico d={HEAD_ICONS.price} />
                  Harga &amp; paket
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {list.map((m) => {
              const mediaType =
                m.mediaType ??
                (m.id.startsWith("video/") ? "video" : "image");
              const providerKey = (m.logo ?? "gateway").toLowerCase();
              const provider = PROVIDER[providerKey] ?? "Nutaraline";
              const min = m.priceMin;
              const max = m.priceMax;
              const priceLabel =
                typeof min === "number" && typeof max === "number"
                  ? min === max
                    ? `Rp${min}`
                    : `Rp${min}–${max}`
                  : typeof min === "number"
                    ? `Rp${min}`
                    : "—";
              return (
                <tr key={m.id}>
                  <td className="gw-docs-td-model">
                    <div className="gw-docs-model-id">
                      <span className="gw-docs-model-ico" aria-hidden="true">
                        <ModelLogo id={m.id} logo={m.logo} />
                      </span>
                      <div>
                        <b>{m.name}</b>
                        <button
                          type="button"
                          className="gw-docs-model-copy"
                          onClick={() => copyId(m.id)}
                          title="Salin model ID"
                          aria-label={`Salin model ID ${m.id}`}
                        >
                          <code>{m.id}</code>
                          {copied === m.id ? (
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              focusable="false"
                            >
                              <path
                                d="M20 6 9 17l-5-5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                              focusable="false"
                            >
                              <rect
                                x="9"
                                y="9"
                                width="11"
                                height="11"
                                rx="2"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                              />
                              <path
                                d="M5 15V6a2 2 0 0 1 2-2h9"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                              />
                            </svg>
                          )}
                        </button>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="gw-docs-provider">{provider}</span>
                  </td>
                  <td>
                    <span className={`gw-docs-type is-${mediaType}`}>
                      <Ico d={TYPE_ICON[mediaType] ?? TYPE_ICON.image} />
                      {mediaType === "video" ? "Video" : "Gambar"}
                    </span>
                  </td>
                  <td>
                    <div className="gw-docs-media-price">
                      <b>{priceLabel}</b>
                      <span>per {m.pricingUnit ?? "request"}</span>
                    </div>
                    <p className="gw-docs-pay">Saldo prabayar</p>
                  </td>
                </tr>
              );
            })}
            {list.length === 0 && (
              <tr>
                <td colSpan={4} className="gw-docs-models-empty">
                  Tidak ada model yang cocok dengan pencarian.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
