"use client";

import { Icon } from "@/components/ui/icon";
import { formatDateTimeId, formatNumber, formatRupiah } from "@/lib/format";
import {
  ACCOUNT_ICONS as I,
  BILLING_LABEL,
  planLabelOf,
  type Account,
} from "./types";

export function statusLabelOf(account: Account): string {
  if (account.blocked) return "Dibekukan";
  if (account.active) return "Aktif";
  if (account.status === "exhausted") return "Model gratis tersedia";
  return "Nonaktif";
}

export default function SummaryTab({
  account,
  copied,
  onCopy,
}: {
  account: Account;
  copied: boolean;
  onCopy: () => void;
}) {
  const statusLabel = statusLabelOf(account);
  const planLabel = planLabelOf(account);
  const inTok = account.prompt_tokens ?? 0;
  const outTok = account.completion_tokens ?? 0;
  const sumIo = inTok + outTok;
  const inPct = sumIo > 0 ? Math.round((inTok / sumIo) * 100) : 0;

  const history: string[] = [];
  if (!account.trial_active && account.trial_until && account.trial_until > 0) {
    history.push(`Trial berakhir ${formatDateTimeId(account.trial_until)}`);
  }
  if (
    !account.subscription_active &&
    account.subscription_until &&
    account.subscription_until > 0
  ) {
    history.push(`NutaraPass berakhir ${formatDateTimeId(account.subscription_until)}`);
  }

  return (
    <div
      className="gw-acc-grid2"
      role="tabpanel"
      id="gw-panel-ringkasan"
      aria-labelledby="gw-tab-ringkasan"
    >
      <section className="gw-acc-card gw-acc-profile">
        <header className="gw-acc-head">
          <h2>
            <Icon d={I.wallet} />
            Informasi Akun
          </h2>
          <span
            className={`gw-acc-pill${account.active && !account.blocked ? " is-ok" : " is-warn"}`}
          >
            <Icon d={I.lock} />
            {statusLabel}
          </span>
        </header>

        <div className="gw-acc-identity">
          <span className="gw-acc-avatar" aria-hidden="true">
            {(account.username || "?").trim().charAt(0).toUpperCase()}
          </span>
          <div className="gw-acc-identity-main">
            <b>{account.username.toUpperCase()}</b>
            <span>{planLabel}</span>
            <div className="gw-acc-idrow">
              <code>{account.username}</code>
              <button type="button" onClick={onCopy}>
                <Icon d={I.copy} />
                {copied ? "Tersalin" : "Salin ID"}
              </button>
            </div>
          </div>
        </div>

        <div className="gw-acc-balance-panel">
          <span className="gw-acc-k gw-acc-k-ico">
            <Icon d={I.wallet} />
            Saldo tersedia
          </span>
          <strong>{formatRupiah(account.available_idr)}</strong>
          <div className="gw-acc-balance-sub">
            <div>
              <span>
                <Icon d={I.wallet} />
                Saldo total
              </span>
              <b>{formatRupiah(account.balance_idr)}</b>
            </div>
            <div>
              <span>
                <Icon d={I.lock} />
                Dicadangkan
              </span>
              <b>{formatRupiah(account.reserved_idr)}</b>
            </div>
          </div>
        </div>

        <dl className="gw-acc-facts gw-acc-facts--cards">
          <div>
            <dt>
              <Icon d={I.box} />
              Paket
            </dt>
            <dd>
              <span className="gw-acc-tag">
                {account.lifetime_unmetered
                  ? "Unmetered"
                  : account.subscription_active
                    ? "NutaraPass"
                    : account.trial_active
                      ? "Trial"
                      : "Prepaid"}
              </span>
            </dd>
          </div>
          <div>
            <dt>
              <Icon d={I.card} />
              Penagihan
            </dt>
            <dd>
              <span className={`gw-acc-tag${account.active ? " is-live" : ""}`}>
                {BILLING_LABEL[account.billing_status] ?? (account.billing_status || "—")}
              </span>
            </dd>
          </div>
        </dl>

        {history.length > 0 && (
          <div className="gw-acc-note-card">
            <Icon d={I.clock} />
            <span>Riwayat: {history.join(" · ")}.</span>
          </div>
        )}

        <div className="gw-acc-privacy">
          <div>
            <b>Sembunyikan Nama di Leaderboard</b>
            <span>
              Status saat ini: {account.hide_username ? "disembunyikan" : "ditampilkan"}.
              Perubahan memerlukan verifikasi ulang di halaman Masuk.
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={account.hide_username}
            aria-label="Sembunyikan Nama di Leaderboard"
            disabled
            className={`gw-acc-switch${account.hide_username ? " is-on" : ""}`}
          >
            <i aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="gw-acc-card gw-acc-usage">
        <header className="gw-acc-head">
          <h2>
            <Icon d={I.pulse} />
            Statistik Pemakaian
          </h2>
          <span className="gw-acc-pill">
            <Icon d={I.calendar} />
            Total akun
          </span>
        </header>

        <div className="gw-acc-stat-grid">
          <div className="gw-acc-stat">
            <span>
              <Icon d={I.bolt} />
              Total token
            </span>
            <b>{formatNumber(account.total_tokens ?? sumIo)}</b>
          </div>
          <div className="gw-acc-stat">
            <span>
              <Icon d={I.pulse} />
              Request
            </span>
            <b>{formatNumber(account.requests)}</b>
          </div>
        </div>

        <div className="gw-acc-io">
          <div className="gw-acc-io-item is-in">
            <span>
              <Icon d={I.arrowIn} />
              Input
            </span>
            <b>{formatNumber(account.prompt_tokens)}</b>
          </div>
          <div className="gw-acc-io-item is-out">
            <span>
              <Icon d={I.arrowOut} />
              Output
            </span>
            <b>{formatNumber(account.completion_tokens)}</b>
          </div>
        </div>

        <div className="gw-acc-progress">
          <div className="gw-acc-progress-bar" aria-hidden="true">
            <i className="is-in" style={{ width: `${inPct}%` }} />
            <i className="is-out" style={{ width: `${100 - inPct}%` }} />
          </div>
          <div className="gw-acc-progress-legend">
            <span>
              <Icon d={I.arrowIn} />
              Input <b>{formatNumber(account.prompt_tokens)}</b>
            </span>
            <span>
              <Icon d={I.arrowOut} />
              Output <b>{formatNumber(account.completion_tokens)}</b>
            </span>
          </div>
        </div>

        <dl className="gw-acc-compare-list">
          <div>
            <dt>Status akun</dt>
            <dd>{statusLabel}</dd>
          </div>
          <div>
            <dt>Paket</dt>
            <dd>{planLabel}</dd>
          </div>
          <div>
            <dt>Penagihan</dt>
            <dd>{BILLING_LABEL[account.billing_status] ?? (account.billing_status || "—")}</dd>
          </div>
          <div>
            <dt>Saldo tersedia</dt>
            <dd>{formatRupiah(account.available_idr)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
