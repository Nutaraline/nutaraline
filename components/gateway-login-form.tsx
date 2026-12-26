"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

/** Form login Gateway: input API Key dengan toggle visibilitas + tombol bersihkan. */
export default function GatewayLoginForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const validate = (v: string): string | null => {
    if (!v.trim()) return "API Key Tidak Valid!";
    if (!v.startsWith("sk-")) return "API Key Tidak Valid!";
    if (v.length > 255) return "API Key Tidak Valid!";
    return null;
  };

  const clear = () => {
    setValue("");
    setError(null);
    setTouched(false);
    inputRef.current?.focus();
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);
    const nextError = validate(value);
    setError(nextError);
    if (nextError) {
      inputRef.current?.focus();
      return;
    }
    try {
      sessionStorage.setItem("nutaraline_api_key", value.trim());
    } catch {
      /* ignore */
    }
    router.push("/gateway/dashboard");
  };

  return (
    <form
      className="form login-form"
      method="post"
      action="/gateway/login"
      noValidate
      onSubmit={onSubmit}
    >
      <label className="field field--full">
        <span>
          Masukan API Key <em className="req" aria-hidden="true">*</em>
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
            maxLength={255}
            minLength={3}
            pattern="sk-.*"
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
      {error && (
        <p className="login-error" id="api-key-error" role="alert">
          {error}
        </p>
      )}

      <div className="login-submit-row">
        <button className="send" type="submit">
          Masuk <span aria-hidden="true">→</span>
        </button>
        <button
          type="button"
          className="clear-btn"
          onClick={clear}
          disabled={value.length === 0}
        >
          Bersihkan
        </button>
      </div>
    </form>
  );
}
