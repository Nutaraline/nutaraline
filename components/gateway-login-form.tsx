"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import TurnstileWidget from "@/components/turnstile";
import { Icon } from "@/components/ui/icon";
import { API_KEY_MAX, isValidLoginKey } from "@/lib/validation";

type Config = { turnstile: { enabled: boolean; site_key: string } };

/** Form login Gateway: API key diverifikasi ke server + Turnstile, sesi disimpan httpOnly. */
export default function GatewayLoginForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [config, setConfig] = useState<Config | null>(null);
  const [configError, setConfigError] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const startedRef = useRef(false);

  const validate = (v: string): string | null =>
    isValidLoginKey(v) ? null : "API Key Tidak Valid!";

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    let alive = true;
    // Sudah punya sesi? Langsung ke dashboard.
    fetch("/api/gateway/session", { cache: "no-store" })
      .then((r) => {
        if (alive && r.ok) router.replace("/gateway/dashboard");
      })
      .catch(() => {});
    fetch("/api/gateway/config", { cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) throw new Error("config");
        const data = (await r.json()) as Config;
        if (alive) setConfig(data);
      })
      .catch(() => {
        if (alive) setConfigError(true);
      });
    return () => {
      alive = false;
    };
  }, [router]);

  const clear = () => {
    setValue("");
    setError(null);
    setTouched(false);
    setCaptchaToken("");
    setResetSignal((n) => n + 1);
    inputRef.current?.focus();
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setTouched(true);
    const nextError = validate(value);
    if (nextError) {
      setError(nextError);
      inputRef.current?.focus();
      return;
    }
    if (config?.turnstile.enabled && !captchaToken) {
      setError("Selesaikan verifikasi Cloudflare terlebih dahulu.");
      return;
    }
    if (configError) {
      setError("Layanan verifikasi tidak tersedia. Muat ulang halaman lalu coba lagi.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/gateway/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: value.trim(),
          turnstile_token: captchaToken,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) {
        setError(data.message ?? "API Key Tidak Valid!");
        setCaptchaToken("");
        setResetSignal((n) => n + 1);
        return;
      }
      router.push("/gateway/dashboard");
      router.refresh();
    } catch {
      setError("Koneksi gagal. Periksa jaringan lalu coba lagi.");
      setCaptchaToken("");
      setResetSignal((n) => n + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      className="form login-form"
      method="post"
      action="/gateway/masuk"
      noValidate
      onSubmit={onSubmit}
    >
      <label className="field field--full">
        <span>
          <Icon d="M15 7a4 4 0 1 1-3.5 5.9L9 15.4V17H7v2H5v2H2v-3l7.1-7.1A4 4 0 0 1 15 7Z" />Masukkan API Key <em className="req" aria-hidden="true">*</em>
        </span>
        <div className="login-input-wrap">
          <input
            ref={inputRef}
            name="apiKey"
            type={show ? "text" : "password"}
            required
            autoComplete="off"
            placeholder="Masukkan API Key Anda"
            value={value}
            maxLength={API_KEY_MAX}
            minLength={3}
            pattern="sk-.*"
            disabled={submitting}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? "api-key-error" : undefined}
            onBlur={() => {
              setTouched(true);
              setError(validate(value));
            }}
            onChange={(e) => {
              const next = e.target.value;
              setValue(next);
              if (touched || error) {
                setError(validate(next));
              }
            }}
          />
          <button
            type="button"
            className="eye-toggle"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Sembunyikan API Key" : "Tampilkan API Key"}
            title={show ? "Sembunyikan" : "Tampilkan"}
          >
            {show ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M3 3l18 18M10.6 10.6a2.5 2.5 0 0 0 3.4 3.4M9.9 5.2A10.6 10.6 0 0 1 12 5c5 0 8.7 3.4 10 7-.5 1.4-1.4 2.7-2.6 3.8M6.3 6.9C4.5 8 3.2 9.4 2 12c1.3 3.6 5 7 10 7 1.5 0 2.9-.3 4.1-.8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  d="M2 12c1.3-3.6 5-7 10-7s8.7 3.4 10 7c-1.3 3.6-5 7-10 7S3.3 15.6 2 12Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="2.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            )}
          </button>
        </div>
      </label>

      {config?.turnstile.enabled && config.turnstile.site_key && (
        <div className="login-captcha">
          <TurnstileWidget
            siteKey={config.turnstile.site_key}
            action="balance"
            onToken={(token) => {
              setCaptchaToken(token);
              if (token) setCaptchaError(false);
            }}
            onError={() => setCaptchaError(true)}
            resetSignal={resetSignal}
          />
          {captchaError && (
            <p className="login-error" role="alert">
              Verifikasi Cloudflare gagal dimuat. Periksa koneksi atau matikan
              pemblokir iklan, lalu muat ulang halaman.
            </p>
          )}
        </div>
      )}
      {configError && (
        <p className="login-error" role="alert">
          Layanan verifikasi tidak tersedia. Muat ulang halaman lalu coba lagi.
        </p>
      )}
      {error && (
        <p className="login-error" id="api-key-error" role="alert">
          {error}
        </p>
      )}

      <div className="login-submit-row">
        <button className="send" type="submit" disabled={submitting || !config}>
          <Icon d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h11m-4-4 4 4-4 4" />
          {submitting ? "Memeriksa…" : "Masuk"}
        </button>
        <button
          type="button"
          className="clear-btn"
          onClick={clear}
          disabled={value.length === 0 || submitting}
        >
          <Icon d="M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v5m4-5v5" />
          Bersihkan
        </button>
      </div>
    </form>
  );
}
