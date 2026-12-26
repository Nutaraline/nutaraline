"use client";

import { useEffect, useRef, useState } from "react";

/** Garis progres scroll tipis di atas — indikator halus, bukan dekorasi. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const read = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      el.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };

    read();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <div className="progress" ref={ref} aria-hidden="true" />;
}

/** Angka naik sekali saat masuk viewport. Nilai non-numerik dibiarkan apa adanya. */
export function CountUp({
  value,
  suffix = "",
  duration = 900,
}: {
  value: string;
  suffix?: string;
  duration?: number;
}) {
  const numeric = /^\d+$/.test(value) ? Number(value) : null;
  const finalText = `${value}${suffix}`;
  const [text, setText] = useState(numeric === null ? finalText : `0${suffix}`);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (numeric === null) return;
    const el = ref.current;
    if (!el) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !("IntersectionObserver" in window)) {
      // lewat rAF supaya state React tetap sinkron dengan teks final
      const id = requestAnimationFrame(() => setText(finalText));
      return () => cancelAnimationFrame(id);
    }

    let raf = 0;
    let started = false;

    const run = () => {
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        // easeOutCubic — angka melambat di akhir, terasa "mendarat"
        const e = 1 - Math.pow(1 - k, 3);
        setText(`${Math.round(numeric * e)}${suffix}`);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            started = true;
            run();
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [numeric, finalText, suffix, duration]);

  return (
    <span ref={ref} aria-label={finalText}>
      {text}
    </span>
  );
}
