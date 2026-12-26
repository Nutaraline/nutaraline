"use client";

import { useMemo, useRef, useState } from "react";
import type { CatalogModel } from "@/lib/gateway";
import ModelLogo from "@/components/model-logo";

const fmt = (n: number) => n.toLocaleString("id-ID");

const HEAD_ICONS = {
  model: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  capacity: "M4 19V5m0 14h16M8 15l3-4 3 3 4-6",
  support: "M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Zm-3 9 2 2 4-4",
  price: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
};

const CAP_ICONS: Record<string, string> = {
  Text: "M6 4h12v16H6V4Zm3 4h6M9 12h6M9 16h4",
  Vision: "M3 5h18v14H3V5Zm3 10 4-4 3 3 3-3 4 4M8 9h.01",
  Reasoning: "M10 3a3 3 0 0 0-3 3v1a3 3 0 0 0 0 6v1a3 3 0 0 0 3 3h1V3h-1Zm4 0a3 3 0 0 1 3 3v1a3 3 0 0 1 0 6v1a3 3 0 0 1-3 3h-1V3h1Z",
  Tools:
    "M14 6l4 4m-9 4-6 6 2 2 6-6m-2-2c-5-6 1-12 5-10l-3 3 4 4 3-3c2 4-4 10-9 6",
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

/** Tabel Model & Harga pada dokumentasi, datanya dari katalog live /v1/models. */
export default function DocsModels({ models }: { models: CatalogModel[] }) {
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
    <div className="gw-docs-models">
      <p className="gw-docs-models-intro">
        Daftar ini diperbarui dari <code>GET /api/v1/models</code>. Harga dalam
        rupiah per <b>1.000.000 token</b>.
      </p>

      <label className="gw-docs-search">
        <span>Cari model</span>
        <input
          type="search"
          placeholder="Nama atau ID model"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Cari model"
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
                  <Ico d={HEAD_ICONS.capacity} />
                  Kapasitas
                </span>
              </th>
              <th>
                <span className="gw-docs-th">
                  <Ico d={HEAD_ICONS.support} />
                  Dukungan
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
              const hasDiscount =
                typeof m.unlimitedInput === "number" ||
                typeof m.unlimitedOutput === "number";
              const caps = [
                "Text",
                ...(m.vision ? ["Vision"] : []),
                ...(m.reasoning ? ["Reasoning"] : []),
                ...(m.tools ? ["Tools"] : []),
              ];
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
                    <div className="gw-docs-kv">
                      <span>Konteks</span>
                      <b>{fmt(m.contextWindow)}</b>
                    </div>
                    <div className="gw-docs-kv">
                      <span>Output maks.</span>
                      <b>{fmt(m.maxOutput)}</b>
                    </div>
                  </td>
                  <td>
                    <ul className="gw-docs-caps">
                      {caps.map((c) => (
                        <li key={c}>
                          <span aria-hidden="true">
                            <Ico d={CAP_ICONS[c] ?? CAP_ICONS.Text} />
                          </span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>
                    <div className="gw-docs-prices">
                      <div>
                        <span>Input</span>
                        <b>Rp{fmt(m.inputPrice)}</b>
                      </div>
                      <div>
                        <span>Output</span>
                        <b>Rp{fmt(m.outputPrice)}</b>
                      </div>
                    </div>
                    <p className="gw-docs-pay">
                      {m.unlimited
                        ? "Bonus dulu, lalu saldo"
                        : "Saldo prabayar"}
                    </p>
                    {hasDiscount && (
                      <div className="gw-docs-bonus">
                        <div className="gw-docs-bonus-head">
                          <Ico d="M12 3 4 7v10l8 4 8-4V7l-8-4Zm0 0v18M4 7l8 4 8-4" />
                          Bonus &amp; Diskon
                        </div>
                        <div className="gw-docs-bonus-body">
                          <div>
                            <span>NutaraPass input</span>
                            <b>
                              {typeof m.unlimitedInput === "number"
                                ? `Rp${fmt(m.unlimitedInput)}`
                                : "—"}
                            </b>
                          </div>
                          <div>
                            <span>NutaraPass output</span>
                            <b>
                              {typeof m.unlimitedOutput === "number"
                                ? `Rp${fmt(m.unlimitedOutput)}`
                                : "—"}
                            </b>
                          </div>
                          {typeof m.unlimitedDiscount === "number" && (
                            <span className="gw-docs-bonus-note">
                              Diskon <b>{m.unlimitedDiscount}%</b> dari harga
                              prabayar
                            </span>
                          )}
                        </div>
                      </div>
                    )}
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
