"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import SummaryTab from "@/components/gateway/account/summary-tab";
import QuotaTab from "@/components/gateway/account/quota-tab";
import UsageTab from "@/components/gateway/account/usage-tab";
import TransactionsTab from "@/components/gateway/account/transactions-tab";
import ReferralTab from "@/components/gateway/account/referral-tab";
import { ACCOUNT_ICONS as I, ACCOUNT_TABS, type TabKey } from "@/components/gateway/account/types";
import { useAccountSession } from "@/components/gateway/account/use-account-session";
import { useAccountUsage } from "@/components/gateway/account/use-account-usage";
import { useAccountTransactions } from "@/components/gateway/account/use-account-transactions";

/** Orkestrator dashboard akun: menyusun tab, hook data, dan aksi logout. */
export default function GatewayAccountDashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("ringkasan");
  const [copied, setCopied] = useState(false);
  const [period, setPeriod] = useState("all");
  const [sortBy, setSortBy] = useState("spend");

  const toLogin = useCallback(() => {
    router.replace("/gateway/masuk");
  }, [router]);

  const session = useAccountSession(toLogin);
  const usage = useAccountUsage(period, sortBy, toLogin);
  const tx = useAccountTransactions(toLogin);
  const { load: loadTx, status: txStatus } = tx;

  useEffect(() => {
    if (tab !== "transaksi" || txStatus !== "idle") return;
    const t = setTimeout(() => loadTx(1), 0);
    return () => clearTimeout(t);
  }, [tab, txStatus, loadTx]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard tidak tersedia */
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/gateway/session", { method: "DELETE" });
    } catch {
      /* tetap arahkan ke login */
    }
    router.push("/gateway/masuk");
    router.refresh();
  };

  if (session.status !== "ready" || !session.account) {
    return (
      <div className="gw-acc">
        <div className="gw-wrap">
          <div className="gw-acc-top">
            <h1 className="gw-acc-title">Dashboard</h1>
          </div>
          <section className="gw-acc-card">
            <p className="gw-acc-usage-state" role="status" aria-live="polite">
              {session.status === "loading" && "Memuat data akun…"}
              {session.status === "error" && (
                <>
                  Gagal memuat data akun.{" "}
                  <button type="button" className="gw-acc-btn" onClick={session.reload}>
                    Coba lagi
                  </button>
                </>
              )}
            </p>
          </section>
        </div>
      </div>
    );
  }

  const account = session.account;

  return (
    <div className="gw-acc">
      <div className="gw-wrap">
        <div className="gw-acc-top">
          <h1 className="gw-acc-title">Dashboard</h1>
          <button type="button" className="gw-acc-print" onClick={() => window.print()}>
            <Icon d={I.print} />
            Cetak
          </button>
          <button type="button" className="gw-acc-print gw-acc-logout" onClick={logout}>
            <Icon d={I.logout} />
            Keluar
          </button>
        </div>

        <div className="gw-acc-tabs" role="tablist" aria-label="Menu saldo dan pemakaian">
          {ACCOUNT_TABS.map((t) => (
            <button
              key={t.key}
              id={`gw-tab-${t.key}`}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              aria-controls={`gw-panel-${t.key}`}
              tabIndex={tab === t.key ? 0 : -1}
              className={`gw-acc-tab${tab === t.key ? " is-active" : ""}`}
              onClick={() => setTab(t.key)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const idx = ACCOUNT_TABS.findIndex((x) => x.key === t.key);
                const next =
                  (idx + (e.key === "ArrowRight" ? 1 : -1) + ACCOUNT_TABS.length) %
                  ACCOUNT_TABS.length;
                const key = ACCOUNT_TABS[next].key;
                setTab(key);
                document.getElementById(`gw-tab-${key}`)?.focus();
              }}
            >
              <Icon d={t.icon} />
              {t.label}
            </button>
          ))}
        </div>

        {tab === "ringkasan" && (
          <SummaryTab
            account={account}
            copied={copied}
            onCopy={() => copy(account.username)}
          />
        )}
        {tab === "kuota" && <QuotaTab account={account} />}
        {tab === "pemakaian" && (
          <UsageTab
            status={usage.status}
            rows={usage.rows}
            totals={usage.totals}
            period={period}
            sortBy={sortBy}
            onPeriod={setPeriod}
            onSort={setSortBy}
            onRetry={usage.retry}
          />
        )}
        {tab === "transaksi" && (
          <TransactionsTab
            status={tx.status}
            items={tx.items}
            page={tx.page}
            pages={tx.pages}
            total={tx.total}
            pdfBusy={tx.pdfBusy}
            onPage={tx.load}
            onRetry={() => tx.load(tx.page)}
            onDownload={tx.downloadInvoice}
          />
        )}
        {tab === "referral" && <ReferralTab />}
      </div>
    </div>
  );
}
