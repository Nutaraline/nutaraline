"use client";

import { Icon } from "@/components/ui/icon";
import { formatDateTimeId, formatRupiah } from "@/lib/format";
import { ACCOUNT_ICONS as I, BILLING_LABEL, type Account } from "./types";

export default function QuotaTab({ account }: { account: Account }) {
  return (
    <div
      className="gw-acc-stack"
      role="tabpanel"
      id="gw-panel-kuota"
      aria-labelledby="gw-tab-kuota"
    >
      <section className="gw-acc-card">
        <header className="gw-acc-head">
          <h2>
            <Icon d={I.bolt} />
            Paket &amp; Kuota
          </h2>
          <span className="gw-acc-pill">
            <Icon d={I.clock} />
            Real-time
          </span>
        </header>
        <dl className="gw-acc-compare-list">
          <div>
            <dt>Paket aktif</dt>
            <dd>
              {account.lifetime_unmetered
                ? "Unmetered owner"
                : account.subscription_active
                  ? "NutaraPass"
                  : account.trial_active
                    ? "Trial"
                    : "Prepaid"}
            </dd>
          </div>
          <div>
            <dt>NutaraPass aktif sampai</dt>
            <dd>{formatDateTimeId(account.subscription_until)}</dd>
          </div>
          <div>
            <dt>Trial aktif sampai</dt>
            <dd>{formatDateTimeId(account.trial_until)}</dd>
          </div>
          <div>
            <dt>Tanpa potongan saldo</dt>
            <dd>{account.unmetered ? "Ya" : "Tidak"}</dd>
          </div>
          <div>
            <dt>Status penagihan</dt>
            <dd>{BILLING_LABEL[account.billing_status] ?? (account.billing_status || "—")}</dd>
          </div>
          <div>
            <dt>Saldo tersedia</dt>
            <dd>{formatRupiah(account.available_idr)}</dd>
          </div>
        </dl>
        <p className="gw-acc-note">
          Kuota harian dan cakupan model per paket tersedia di{" "}
          <a href="/gateway/models">halaman Model</a>. Untuk memperpanjang paket, buka{" "}
          <a href="/gateway/topup">Isi Saldo</a>.
        </p>
      </section>
    </div>
  );
}
