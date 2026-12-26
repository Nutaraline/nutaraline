"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ModelLogo from "@/components/model-logo";
import type { CatalogModel } from "@/lib/gateway";

type KeyType = "baru" | "lama";
type PackageId = "saldo" | "unlimited10";

const PACKAGES: Array<{
  id: PackageId;
  name: string;
  desc: string;
  priceLabel: string;
}> = [
  {
    id: "saldo",
    name: "Saldo Prabayar",
    desc: "Bayar sesuai pemakaian · Saldo tanpa kadaluwarsa.",
    priceLabel: "Mulai Rp10.000",
  },
  {
    id: "unlimited10",
    name: "NutaraPass 10 Hari",
    desc: "Akses semua model NutaraPass Pool dengan Limit Harian.",
    priceLabel: "Rp 20.000",
  },
];

const FLEX_MODELS = [
  { id: "deepseek-v4.1-flash-1017:flex", name: "DeepSeek V4.1 Flash 1017 Flex" },
  { id: "glm-5.3", name: "GLM 5.3" },
  { id: "gpt-oss-120b", name: "GPT-OSS 120B Flex" },
  { id: "mercury-3", name: "Mercury 3" },
  { id: "nutaraline-auto", name: "Nutaraline Auto" },
  { id: "qwen3.8-27b-fast", name: "Qwen 3.8 27B Fast Flex" },
  { id: "qwen3.8-27b", name: "Qwen 3.8 27B Flex" },
];



const BONUS_MODELS = [
  {
    id: "deepseek-v4.1-flash-1017",
    name: "DeepSeek V4.1 Flash 1017 LoRA",
    note: "Kuota bonus 10.000.000 token/hari",
  },
];

const fmt = (n: number) => n.toLocaleString("id-ID");
const MIN_AMOUNT = 10000;
const MAX_AMOUNT = 1000000;

/** Tab Topup Gateway: pilih key, paket, nominal saldo, referral, lalu lanjut ke QRIS. */
export default function GatewayTopup({ catalog = [] }: { catalog?: CatalogModel[] }) {
  const router = useRouter();
  const [keyType, setKeyType] = useState<KeyType>("baru");
  const [pkg, setPkg] = useState<PackageId>("saldo");
  const [amount, setAmount] = useState("10000");
  const [referral, setReferral] = useState("");

  const amountNum = Number(amount.replace(/\D/g, "") || "0");
  const amountValid = amountNum >= MIN_AMOUNT && amountNum <= MAX_AMOUNT;
  const selected = PACKAGES.find((p) => p.id === pkg) ?? PACKAGES[0];
  const summaryPrice =
    pkg === "saldo" ? `Rp ${fmt(amountNum)}` : selected.priceLabel;
  const canSubmit = pkg === "saldo" ? amountValid : true;
  const bonusModels = catalog
    .filter(
      (m) =>
        typeof m.unlimitedInput === "number" ||
        typeof m.unlimitedOutput === "number",
    )
    .sort((a, b) => a.name.localeCompare(b.name, "id"));

  return (
    <div className="gw-topup">
      <div className="gw-topup-main">
        <div className="gw-topup-seg" role="group" aria-label="Jenis API key">
          <button
            type="button"
            className={`gw-topup-seg-btn${keyType === "baru" ? " is-active" : ""}`}
            aria-pressed={keyType === "baru"}
            onClick={() => setKeyType("baru")}
          >
            Key baru
          </button>
          <button
            type="button"
            className={`gw-topup-seg-btn${keyType === "lama" ? " is-active" : ""}`}
            aria-pressed={keyType === "lama"}
            onClick={() => setKeyType("lama")}
          >
            Key lama
          </button>
        </div>

        <div className="gw-topup-note">
          <span>
            Key baru tidak memindahkan saldo atau paket lama.
          </span>
          <button
            type="button"
            className="gw-topup-help"
            onClick={() => router.push("/kontak")}
          >
            Bantuan
          </button>
        </div>

        <h3 className="gw-topup-h">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M4 7h16v12H4V7Zm4-3h8M8 11h8M8 15h5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Pilih Paket Anda
        </h3>

        <div
          className="gw-topup-pkgs"
          role="radiogroup"
          aria-label="Pilih paket"
        >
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
                  <b>{p.name}</b>
                  <span>{p.desc}</span>
                </span>
                <span className="gw-topup-pkg-right">
                  <strong>{p.priceLabel}</strong>
                  <span
                    className={`gw-topup-radio${active ? " is-active" : ""}`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>

        {pkg === "unlimited10" && (
          <div className="gw-benefit">
            <div className="gw-benefit-toggle">
              <span>Show Benefit</span>
            </div>
            <div className="gw-benefit-body">
                <div className="gw-benefit-sec">
                  <h4>NutaraPass Pool</h4>
                  <p className="gw-benefit-desc">
                    Sharing pool dengan penggunaan yang wajar.
                  </p>
                  <ul className="gw-benefit-list gw-benefit-list--pool">
                    {FLEX_MODELS.map((m) => (
                      <li key={m.id}>
                        <span className="gw-benefit-ico" aria-hidden="true">
                          <ModelLogo id={m.id} />
                        </span>
                        {m.name}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="gw-benefit-sec">
                  <h4>Kuota Bonus Model</h4>
                  <p className="gw-benefit-desc">
                    Bonus token per API key. Setelah bonus habis, saldo memakai
                    tarif khusus Unlimited (diskon dari Prapaid).
                  </p>
                  <ul className="gw-benefit-list">
                    {BONUS_MODELS.map((m) => (
                      <li key={m.id}>
                        <span className="gw-benefit-ico" aria-hidden="true">
                          <ModelLogo id={m.id} />
                        </span>
                        <span className="gw-benefit-text">
                          <b>{m.name}</b>
                          <span>{m.note}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="gw-benefit-sec">
                  <h4>Diskon Model</h4>
                  <p className="gw-benefit-desc">
                    Tarif khusus NutaraPass untuk model di bawah ini.
                  </p>
                  <ul className="gw-benefit-list">
                    {bonusModels.map((m) => {
                      const input = m.unlimitedInput;
                      const output = m.unlimitedOutput;
                      const priceParts: string[] = [];
                      if (typeof input === "number")
                        priceParts.push(`Rp ${fmt(input)}`);
                      if (typeof output === "number")
                        priceParts.push(`Rp ${fmt(output)}`);
                      return (
                        <li key={m.id}>
                          <span className="gw-benefit-ico" aria-hidden="true">
                            <ModelLogo id={m.id} logo={m.logo} />
                          </span>
                          <span className="gw-benefit-text">
                            <b>{m.name}</b>
                            <span>
                              {priceParts.length > 0 ? (
                                <>
                                  NutaraPass: {priceParts.join(" / ")}
                                  {typeof m.unlimitedDiscount === "number" && (
                                    <>
                                      {" "}
                                      <strong className="gw-benefit-discount">
                                        [Diskon: {m.unlimitedDiscount}%]
                                      </strong>
                                    </>
                                  )}
                                </>
                              ) : (
                                "NutaraPass"
                              )}
                            </span>
                          </span>
                        </li>
                      );
                    })}
                    {bonusModels.length === 0 && (
                      <li>
                        <span className="gw-benefit-text">
                          <span>Belum ada data diskon NutaraPass.</span>
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
            </div>
          </div>
        )}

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
              disabled={pkg !== "saldo"}
              aria-describedby="gw-topup-amount-hint"
              aria-invalid={
                pkg === "saldo" && amount !== "" && !amountValid
                  ? "true"
                  : undefined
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
                const n = Number(raw);
                setAmount(String(Math.min(MAX_AMOUNT, Math.max(0, n))));
              }}
            />
          </div>
          <span
            id="gw-topup-amount-hint"
            className={`gw-topup-hint${
              pkg === "saldo" && amount !== "" && !amountValid
                ? " is-error"
                : ""
            }`}
          >
            {pkg === "saldo" && amount !== "" && !amountValid
              ? `Nominal harus Rp ${fmt(MIN_AMOUNT)}–Rp ${fmt(MAX_AMOUNT)}`
              : `Rp ${fmt(MIN_AMOUNT)}–Rp ${fmt(MAX_AMOUNT)}`}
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
      </div>

      <div className="gw-topup-foot">
        <div className="gw-topup-summary">
          <span>{keyType === "baru" ? "Key baru" : "Key lama"}</span>
          <i aria-hidden="true">·</i>
          <span>{selected.name}</span>
          <i aria-hidden="true">·</i>
          <span>{summaryPrice}</span>
          {referral.trim() && (
            <>
              <i aria-hidden="true">·</i>
              <span>Kode referral: {referral.trim()}</span>
            </>
          )}
        </div>
        <button
          type="button"
          className="gw-topup-submit"
          disabled={!canSubmit}
        >
          Lanjut ke QRIS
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
          <a href="/faq">Syarat Layanan</a>.
        </p>
      </div>
    </div>
  );
}
