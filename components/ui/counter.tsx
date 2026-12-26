"use client";

import { memo, useEffect, useRef, useState } from "react";

/** Angka yang berubah dianimasikan halus (count-up/down) saat data polling berubah. */
export const Counter = memo(function Counter({
  value,
  decimals = 0,
}: {
  value: number;
  decimals?: number;
}) {
  const [shown, setShown] = useState(value);
  const curRef = useRef(value);
  const rafRef = useRef(0);

  useEffect(() => {
    const from = curRef.current;
    const target = Number.isFinite(value) ? value : 0;
    if (from === target) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const id = requestAnimationFrame(() => {
        curRef.current = target;
        setShown(target);
      });
      return () => cancelAnimationFrame(id);
    }
    const dur = 900;
    const t0 = performance.now();
    cancelAnimationFrame(rafRef.current);
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      const val = from + (target - from) * e;
      curRef.current = val;
      setShown(val);
      if (k < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        curRef.current = target;
        setShown(target);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);

  const out = decimals > 0 ? shown : Math.round(shown);
  return (
    <>
      {out.toLocaleString("id-ID", {
        minimumFractionDigits: decimals > 0 ? decimals : 0,
        maximumFractionDigits: decimals > 0 ? decimals : 0,
      })}
    </>
  );
});
