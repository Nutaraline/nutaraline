"use client";

import { useEffect, useRef } from "react";

type TurnstileApi = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
      theme?: "light" | "dark" | "auto";
      size?: "normal" | "compact" | "flexible";
      action?: string;
      retry?: "auto" | "never";
      "refresh-expired"?: "auto" | "manual" | "never";
      "refresh-timeout"?: "auto" | "manual" | "never";
    },
  ) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise: Promise<void> | null = null;

/** Muat skrip Turnstile sekali saja. */
export function loadTurnstile(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_SRC}"]`,
    );
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("turnstile_script")));
      return;
    }
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("turnstile_script"));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

/** Widget Cloudflare Turnstile (explicit render). */
export default function TurnstileWidget({
  siteKey,
  action,
  onToken,
  onError,
  resetSignal = 0,
}: {
  siteKey: string;
  /** Harus sama dengan action yang diharapkan backend (balance/checkout/privacy). */
  action?: string;
  onToken: (token: string) => void;
  onError?: () => void;
  resetSignal?: number;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const idRef = useRef<string | null>(null);
  const cbRef = useRef(onToken);
  const errRef = useRef(onError);

  useEffect(() => {
    cbRef.current = onToken;
    errRef.current = onError;
  }, [onToken, onError]);

  useEffect(() => {
    let alive = true;
    if (!siteKey) return;
    loadTurnstile()
      .then(() => {
        if (!alive || !hostRef.current || !window.turnstile) return;
        if (idRef.current) return;
        idRef.current = window.turnstile.render(hostRef.current, {
          sitekey: siteKey,
          ...(action ? { action } : {}),
          theme: "light",
          callback: (token) => cbRef.current(token),
          "expired-callback": () => cbRef.current(""),
          "error-callback": () => {
            cbRef.current("");
            errRef.current?.();
          },
        });
      })
      .catch(() => {
        cbRef.current("");
        errRef.current?.();
      });
    return () => {
      alive = false;
      if (idRef.current && window.turnstile) {
        try {
          window.turnstile.remove(idRef.current);
        } catch {
          /* widget sudah hilang */
        }
      }
      idRef.current = null;
    };
  }, [siteKey, action]);

  useEffect(() => {
    if (!resetSignal || !idRef.current || !window.turnstile) return;
    cbRef.current("");
    try {
      window.turnstile.reset(idRef.current);
    } catch {
      /* ignore */
    }
  }, [resetSignal]);

  return <div className="gw-turnstile" ref={hostRef} />;
}
