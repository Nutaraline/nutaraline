"use client";

import { useCallback, useState } from "react";
import type { TxItem } from "./types";

type Status = "idle" | "loading" | "ready" | "error";

/** Kelola riwayat transaksi akun + unduh invoice. */
export function useAccountTransactions(onUnauthorized: () => void) {
  const [status, setStatus] = useState<Status>("idle");
  const [items, setItems] = useState<TxItem[]>([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [pdfBusy, setPdfBusy] = useState<string | null>(null);

  const load = useCallback(
    (target: number) => {
      setStatus("loading");
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      fetch(`/api/gateway/transactions?page=${target}`, {
        cache: "no-store",
        signal: ctrl.signal,
      })
        .then(async (res) => {
          if (res.status === 401) {
            onUnauthorized();
            return null;
          }
          if (!res.ok) throw new Error("bad");
          return (await res.json()) as {
            items?: TxItem[];
            page?: number;
            pages?: number;
            total?: number;
          };
        })
        .then((data) => {
          if (!data) return;
          setItems((data.items ?? []).filter((x) => /^[0-9a-f]{32}$/.test(x.id)));
          setPage(data.page ?? target);
          setPages(Math.max(1, data.pages ?? 1));
          setTotal(data.total ?? 0);
          setStatus("ready");
        })
        .catch(() => setStatus("error"))
        .finally(() => clearTimeout(timer));
      return () => {
        clearTimeout(timer);
        ctrl.abort();
      };
    },
    [onUnauthorized],
  );

  const downloadInvoice = useCallback(
    async (id: string) => {
      setPdfBusy(id);
      try {
        const res = await fetch(`/api/gateway/transactions/${id}/invoice`);
        if (res.status === 401) {
          onUnauthorized();
          return;
        }
        if (!res.ok) throw new Error("bad");
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `nutaraline-invoice-${id}.pdf`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch {
        /* tombol kembali aktif */
      } finally {
        setPdfBusy(null);
      }
    },
    [onUnauthorized],
  );

  return { status, items, page, pages, total, pdfBusy, load, downloadInvoice };
}
