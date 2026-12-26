"use client";

import { useEffect, useRef, useState } from "react";
import { isValidTopupAmount, TOPUP_MAX_AMOUNT, TOPUP_MIN_AMOUNT } from "@/lib/validation";
import { ORDER_STATE_LABEL, type GatewayConfig, type KeyType, type Order, type PackageId } from "./types";

/** State & efek pemesanan QRIS: config, Turnstile, buat order, polling status, QR. */
export function useTopupOrder({
  keyType,
  pkg,
  amountNum,
  apiKey,
  referral,
}: {
  keyType: KeyType;
  pkg: PackageId;
  amountNum: number;
  apiKey: string;
  referral: string;
}) {
  const [config, setConfig] = useState<GatewayConfig | null>(null);
  const [configError, setConfigError] = useState(false);
  const [captchaError, setCaptchaError] = useState(false);
  const [captchaToken, setCaptchaToken] = useState("");
  const [resetSignal, setResetSignal] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [qrUrl, setQrUrl] = useState("");
  const [orderMsg, setOrderMsg] = useState("");
  const pollRef = useRef<number | null>(null);

  const prepaidCfg = config?.products?.prepaid;
  const passCfg = config?.products?.unlimited_14d;
  const minAmount = prepaidCfg?.min_amount_idr ?? TOPUP_MIN_AMOUNT;
  const maxAmount = prepaidCfg?.max_amount_idr ?? TOPUP_MAX_AMOUNT;
  const passPrice = passCfg?.price_idr ?? 20_000;
  const passDays = passCfg?.duration_days ?? 10;
  const passName = `NutaraPass ${passDays} Hari`;
  const amountValid = isValidTopupAmount(amountNum, minAmount, maxAmount);

  useEffect(() => {
    let alive = true;
    fetch("/api/gateway/config", { cache: "no-store" })
      .then(async (r) => {
        if (!r.ok) throw new Error("config");
        return (await r.json()) as GatewayConfig;
      })
      .then((data) => {
        if (alive) setConfig(data);
      })
      .catch(() => {
        if (alive) setConfigError(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  const orderId = order?.id ?? "";
  const orderToken = order?.order_token ?? "";
  const orderStatus = order?.status ?? "";

  useEffect(() => {
    if (!orderId || !orderToken) return;
    if (["approved", "expired", "cancelled"].includes(orderStatus)) return;
    let alive = true;
    let qrLoaded = false;

    const poll = async () => {
      try {
        const res = await fetch(`/api/gateway/orders/${encodeURIComponent(orderId)}`, {
          cache: "no-store",
          headers: { "X-Order-Token": orderToken },
        });
        if (!res.ok) return;
        const next = (await res.json()) as Order;
        if (!alive) return;
        setOrder((cur) => (cur ? { ...cur, ...next, order_token: cur.order_token } : cur));
      } catch {
        /* coba lagi di tick berikutnya */
      }
    };

    const loadQr = async () => {
      if (qrLoaded || orderStatus !== "pending") return;
      try {
        const res = await fetch(`/api/gateway/orders/${encodeURIComponent(orderId)}/qr`, {
          cache: "no-store",
          headers: { "X-Order-Token": orderToken },
        });
        if (!res.ok) return;
        const blob = await res.blob();
        if (!alive) return;
        const url = URL.createObjectURL(blob);
        setQrUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        qrLoaded = true;
      } catch {
        /* QR belum siap */
      }
    };

    loadQr();
    pollRef.current = window.setInterval(() => {
      if (document.hidden) return;
      poll();
      loadQr();
    }, 5000);
    return () => {
      alive = false;
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [orderId, orderToken, orderStatus]);

  useEffect(
    () => () => {
      if (qrUrl) URL.revokeObjectURL(qrUrl);
    },
    [qrUrl],
  );

  const resetOrder = () => {
    if (qrUrl) URL.revokeObjectURL(qrUrl);
    setQrUrl("");
    setOrder(null);
    setOrderMsg("");
    setErrorMsg("");
    setCaptchaToken("");
    setResetSignal((n) => n + 1);
  };

  const setCaptcha = (token: string) => {
    setCaptchaToken(token);
    if (token) setCaptchaError(false);
  };

  const submitOrder = async (canSubmit: boolean) => {
    if (!canSubmit) return;
    if (config?.turnstile.enabled && !captchaToken) {
      setErrorMsg("Selesaikan verifikasi Cloudflare terlebih dahulu.");
      return;
    }
    setErrorMsg("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/gateway/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key_action: keyType === "baru" ? "new" : "existing",
          product: pkg === "saldo" ? "prepaid" : "unlimited_14d",
          amount: amountNum,
          referral_code: referral.trim(),
          turnstile_token: captchaToken,
          key: keyType === "lama" ? apiKey.trim() : "",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as Order & { message?: string };
      if (!res.ok) {
        setErrorMsg(data.message ?? "Gagal membuat pesanan. Coba lagi.");
        setCaptchaToken("");
        setResetSignal((n) => n + 1);
        return;
      }
      setOrder(data);
      setOrderMsg(ORDER_STATE_LABEL[data.status ?? "creating"] ?? "Pesanan dibuat");
      setCaptchaToken("");
      setResetSignal((n) => n + 1);
    } catch {
      setErrorMsg("Koneksi gagal. Periksa jaringan lalu coba lagi.");
      setCaptchaToken("");
      setResetSignal((n) => n + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return {
    config,
    configError,
    captchaError,
    setCaptchaError,
    captchaToken,
    setCaptcha,
    resetSignal,
    submitting,
    errorMsg,
    order,
    qrUrl,
    orderMsg,
    minAmount,
    maxAmount,
    passPrice,
    passName,
    amountValid,
    resetOrder,
    submitOrder,
  };
}
