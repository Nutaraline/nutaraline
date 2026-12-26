"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Reveal halus saat masuk viewport; hormati prefers-reduced-motion lewat CSS. */
export function Reveal({
  children,
  className = "",
  stagger = false,
}: {
  children: ReactNode;
  className?: string;
  /** anak-anaknya muncul berurutan (dipakai untuk grid kartu) */
  stagger?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            el.classList.add("in");
            io.unobserve(el);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${stagger ? "rv rv-stagger" : "rv"} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
