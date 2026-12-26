"use client";

import { useState } from "react";
import TurnstileWidget from "@/components/turnstile";
import { Icon } from "@/components/ui/icon";
import type { CatalogModel } from "@/lib/gateway/types";
import { API_KEY_WIDE_RE } from "@/lib/validation";
import BenefitPanel from "@/components/gateway/topup/benefit-panel";
import OrderPanel from "@/components/gateway/topup/order-panel";
import { PACKAGES } from "@/components/gateway/topup/constants";
import { useTopupOrder } from "@/components/gateway/topup/use-topup-order";
import type { KeyType, PackageId } from "@/components/gateway/topup/types";

const fmt = (n: number) => n.toLocaleString("id-ID");

/** Tab Isi Saldo Gateway: pilih key, paket, nominal, referral, lalu QRIS. */
export default function GatewayTopup({ catalog = [] }: { catalog?: CatalogModel[] }) {
  const [keyType, setKeyType] = useState<KeyType>("baru");
  const [pkg, setPkg] = useState<PackageId>("saldo");
  const [amount, setAmount] = useState("10000");
  const [referral, setReferral] = useState("");
  const [apiKey, setApiKey] = useState("");

  const amountNum = Number(amount.replace(/\D/g, "") || "0");
  const keyInputValid = keyType === "baru" || API_KEY_WIDE_RE.test(apiKey.trim());

  const state = useTopupOrder({ keyType, pkg, amountNum, apiKey, referral });
  const {
    config,
    configError,
    captchaError,
    setCaptcha,
    resetSignal,
    submitting,
    errorMsg,
    order,
    qrUrl,
    orderMsg,
    minAmount,
    maxAmount,
    passName,
    amountValid,
    resetOrder,
    submitOrder,
  } = state;

  const selected = PACKAGES.find((p) => p.id === pkg) ?? PACKAGES[0];
  const passLabel = `Rp ${fmt(state.passPrice)}`;
  const summaryPrice = pkg === "saldo" ? `Rp ${fmt(amountNum)}` : passLabel;
  const canSubmit =
    (pkg === "saldo" ? amountValid : true) &&
    keyInputValid &&
    !submitting &&
    Boolean(config);

  return (
    <div className="gw-topup">
      <fieldset
        className="gw-topup-main"
        disabled={submitting || Boolean(order)}
        aria-busy={submitting}
      >
        <div className="gw-topup-seg" role="group" aria-label="Jenis API key">
          {(["baru", "lama"] as const).map((k) => (
            <button
              key={k}
              type="button"
              className={`gw-topup-seg-btn${keyType === k ? " is-active" : ""}`}
              aria-pressed={keyType === k}
              onClick={() => setKeyType(k)}
            >
              {k === "baru" ? "Key baru" : "Key lama"}
            </button>
          ))}
        </div>

        <div className="gw-topup-note">
          <span>Key baru tidak memindahkan saldo atau paket lama.</span>
        </div>

        {keyType === "lama" && (
          <div className="gw-topup-field">
            <label htmlFor="gw-topup-key">API Key Tujuan</label>
            <div className="gw-topup-amount-wrap gw-topup-key-wrap">
              <input
                id="gw-topup-key"
                type="password"
                autoComplete="off"
                placeholder="sk-..."
                value={apiKey}
                maxLength={512}
                aria-invalid={
                  apiKey !== "" && !API_KEY_WIDE_RE.test(apiKey.trim())
                    ? "true"
                    : undefined
                }
                onChange={(e) => setApiKey(e.target.value)}
              />
            </div>
            {apiKey !== "" && !API_KEY_WIDE_RE.test(apiKey.trim()) && (
              <span className="gw-topup-hint is-error">
                API key tidak boleh mengandung spasi.
              </span>
            )}
          </div>
        )}

        <h3 className="gw-topup-h">
          <Icon d="M4 7h16v12H4V7Zm4-3h8M8 11h8M8 15h5" />
          Pilih Paket Anda
        </h3>

        <div className="gw-topup-pkgs" role="radiogroup" aria-label="Pilih paket">
          {PACKAGES.map((p) => {
            const active = pkg === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`gw-topup-pkg${active ? " is-active" : ""}`}
                onClick={() => setPkg(p.id)}
              >
                <span className="gw-topup-pkg-ico" aria-hidden="true">
                  {p.id === "saldo" ? (
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path
                        d="M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path
                        d="M8.5 15.5a4 4 0 1 1 0-7c3 0 4 7 7 7a4 4 0 1 0 0-7c-3 0-4 7-7 7Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span className="gw-topup-pkg-text">
                  <b>{p.id === "unlimited10" ? passName : p.name}</b>
                  <span>
                    {p.id === "unlimited10"
                      ? "Akses semua model NutaraPass Pool dengan Limit Harian."
                      : p.desc}
                  </span>
                </span>
                <span className="gw-topup-pkg-right">
                  <strong>
                    {p.id === "unlimited10" ? passLabel : `Mulai Rp${fmt(minAmount)}`}
                  </strong>
                  <span
                    className={`gw-topup-radio${active ? " is-active" : ""}`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {pkg === "unlimited10" && <BenefitPanel catalog={catalog} />}

        {pkg === "saldo" && (
          <div className="gw-topup-field">
            <label htmlFor="gw-topup-amount">Nominal Saldo · IDR</label>
            <div className="gw-topup-amount-wrap">
              <span className="gw-topup-currency" aria-hidden="true">
                Rp
              </span>
              <input
                id="gw-topup-amount"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="off"
                value={amount ? fmt(Number(amount)) : ""}
                aria-describedby="gw-topup-amount-hint"
                aria-invalid={
                  amount !== "" && !amountValid ? "true" : undefined
                }
                onKeyDown={(e) => {
                  if (
                    e.key.length === 1 &&
                    !/[0-9]/.test(e.key) &&
                    !e.ctrlKey &&
                    !e.metaKey
                  ) {
                    e.preventDefault();
                  }
                }}
                onChange={(e) => {
                  const raw = e.target.value.replace(/\D/g, "");
                  if (!raw) {
                    setAmount("");
                    return;
                  }
                  setAmount(String(Math.min(maxAmount, Number(raw))));
                }}
              />
            </div>
            <span
              id="gw-topup-amount-hint"
              className={`gw-topup-hint${amount !== "" && !amountValid ? " is-error" : ""}`}
            >
              {amount !== "" && !amountValid
                ? `Nominal Rp ${fmt(minAmount)}–Rp ${fmt(maxAmount)}, kelipatan Rp1.000`
                : `Rp ${fmt(minAmount)}–Rp ${fmt(maxAmount)}, kelipatan Rp1.000`}
            </span>
          </div>
        )}

        <div className="gw-topup-referral">
          <label className="gw-topup-referral-label" htmlFor="gw-topup-referral">
            Punya Kode Referral? (Opsional)
          </label>
          <input
            id="gw-topup-referral"
            type="text"
            className="gw-topup-referral-input"
            placeholder="Masukkan kode referral"
            value={referral}
            maxLength={64}
            onChange={(e) => setReferral(e.target.value)}
          />
        </div>
      </fieldset>

      <div className="gw-topup-foot">
        {order ? (
          <OrderPanel
            order={order}
            qrUrl={qrUrl}
            orderMsg={orderMsg}
            onReset={resetOrder}
          />
        ) : (
          <>
            <div className="gw-topup-summary">
              <span>{keyType === "baru" ? "Key baru" : "Key lama"}</span>
              <i aria-hidden="true">·</i>
              <span>{pkg === "unlimited10" ? passName : selected.name}</span>
              <i aria-hidden="true">·</i>
              <span>{summaryPrice}</span>
              {referral.trim() && (
                <>
                  <i aria-hidden="true">·</i>
                  <span>Kode referral: {referral.trim()}</span>
                </>
              )}
            </div>
            {config?.turnstile.enabled && config.turnstile.site_key && (
              <TurnstileWidget
                siteKey={config.turnstile.site_key}
                onToken={setCaptcha}
                onError={() => state.setCaptchaError(true)}
                resetSignal={resetSignal}
              />
            )}
            {captchaError && (
              <p className="gw-topup-hint is-error" role="alert">
                Verifikasi Cloudflare gagal dimuat. Periksa koneksi atau matikan
                pemblokir iklan, lalu muat ulang halaman.
              </p>
            )}
            {configError && (
              <p className="gw-topup-hint is-error" role="alert">
                Layanan pembayaran tidak tersedia. Muat ulang halaman lalu coba lagi.
              </p>
            )}
            {errorMsg && (
              <p className="gw-topup-hint is-error" role="alert">
                {errorMsg}
              </p>
            )}
            <button
              type="button"
              className="gw-topup-submit"
              disabled={!canSubmit}
              onClick={() => submitOrder(canSubmit)}
            >
              {submitting ? "Menyiapkan QRIS…" : "Lanjut ke QRIS"}
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M7 17 17 7M9 7h8v8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <p className="gw-topup-terms">
              Dengan melanjutkan, Anda menyetujui{" "}
              <a href="/gateway/tos">Ketentuan Layanan</a>.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
