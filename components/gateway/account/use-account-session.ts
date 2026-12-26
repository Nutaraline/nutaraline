"use client";

import { useCallback, useEffect, useState } from "react";
import type { Account } from "./types";

/** Ambil sesi akun dari cookie httpOnly (via /api/gateway/session). */
export function useAccountSession(onUnauthorized: () => void) {
  const [account, setAccount] = useState<Account | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const load = useCallback(() => {
    setStatus("loading");
    fetch("/api/gateway/session", { cache: "no-store" })
      .then(async (res) => {
        if (res.status === 401) {
          onUnauthorized();
          return null;
        }
        if (!res.ok) throw new Error("bad");
        return (await res.json()) as { account?: Account };
      })
      .then((data) => {
        if (!data) return;
        if (!data.account) throw new Error("empty");
        setAccount(data.account);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, [onUnauthorized]);

  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, [load]);

  return { account, status, reload: load };
}
