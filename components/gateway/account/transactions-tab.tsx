"use client";

import { Icon } from "@/components/ui/icon";
import { formatDateTimeId, formatRupiah } from "@/lib/format";
import { ACCOUNT_ICONS as I, TX_STATUS_LABEL, type TxItem } from "./types";

export default function TransactionsTab({
  status,
  items,
  page,
  pages,
  total,
  pdfBusy,
  onPage,
  onRetry,
  onDownload,
}: {
  status: "idle" | "loading" | "ready" | "error";
  items: TxItem[];
  page: number;
  pages: number;
  total: number;
  pdfBusy: string | null;
  onPage: (page: number) => void;
  onRetry: () => void;
  onDownload: (id: string) => void;
}) {
  return (
    <div
      className="gw-acc-stack"
      role="tabpanel"
      id="gw-panel-transaksi"
      aria-labelledby="gw-tab-transaksi"
    >
      <section className="gw-acc-card gw-acc-topblue">
        <header className="gw-acc-head">
          <h2>
            <Icon d={I.receipt} />
            Riwayat transaksi
          </h2>
          {status === "loading" && <span className="gw-acc-pill">Memuat…</span>}
        </header>
        {status === "error" && (
          <p className="gw-acc-usage-state" role="status">
            Riwayat transaksi belum tersedia.{" "}
            <button type="button" className="gw-acc-btn" onClick={onRetry}>
              Coba lagi
            </button>
          </p>
        )}
        {status === "ready" && items.length === 0 && (
          <p className="gw-acc-note">Belum ada transaksi untuk key ini.</p>
        )}
        <ul className="gw-acc-tx">
          {items.map((t) => (
            <li key={t.id}>
              <div>
                <b>
                  {t.product_name ?? "Transaksi"} ·{" "}
                  {formatRupiah(t.payable_idr ?? t.amount_idr ?? null, false)}
                </b>
                <span>
                  {TX_STATUS_LABEL[t.status ?? ""] ?? "Diproses"} ·{" "}
                  {t.created_at ? formatDateTimeId(t.created_at) : "—"}
                </span>
              </div>
              {t.status === "approved" && (
                <button
                  type="button"
                  className="gw-acc-pdf"
                  aria-label={`Unduh PDF ${t.product_name ?? t.id}`}
                  disabled={pdfBusy === t.id}
                  onClick={() => onDownload(t.id)}
                >
                  <Icon d={I.file} />
                  {pdfBusy === t.id ? "…" : "PDF"}
                </button>
              )}
            </li>
          ))}
        </ul>
        <div className="gw-acc-tx-foot">
          <button
            type="button"
            className="gw-acc-btn"
            disabled={page <= 1 || status === "loading"}
            onClick={() => onPage(page - 1)}
          >
            Sebelumnya
          </button>
          <span>
            {page}/{pages}
          </span>
          <button
            type="button"
            className="gw-acc-btn"
            disabled={page >= pages || status === "loading"}
            onClick={() => onPage(page + 1)}
          >
            Berikutnya
          </button>
        </div>
        {status === "ready" && (
          <p className="gw-acc-note">{total.toLocaleString("id-ID")} transaksi</p>
        )}
      </section>
    </div>
  );
}
