"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";

/**
 * Hero Nutaraline — port dari template MotionSites "Rustring / MK Consulting".
 * Struktur & CSS klasik (app/mk.css), animasi dipindah ke Web Animations API
 * lewat useEffect, magnet pointer pakai rAF + CSS custom properties.
 */
export default function MkHero() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  /* state awal ikut ter-render di server, jadi tidak ada mismatch saat hydrate */
  const [armed, setArmed] = useState(true);

  /* ---------- Entrance: nav fade, glyph clip-reveal, ring wipe, tagline ---------- */
  useEffect(() => {
    if (!armed) return;

    const scope = rootRef.current;
    if (!scope) return;

    const pick = (sel: string) => scope.querySelector<HTMLElement>(sel);
    const pickAll = (sel: string) =>
      Array.from(scope.querySelectorAll<HTMLElement>(sel));

    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    let complete = false;

    const finish = () => {
      if (complete) return;
      complete = true;
      setArmed(false);
      animations.forEach((a) => a.cancel());
      reducedMotion.removeEventListener("change", onPreferenceChange);
      clearTimeout(fallback);
    };

    const fallback = setTimeout(finish, 5000);

    const onPreferenceChange = () => {
      if (reducedMotion.matches) finish();
    };
    reducedMotion.addEventListener("change", onPreferenceChange);

    const play = (
      el: HTMLElement | null,
      frames: Keyframe[],
      delay: number,
      duration: number,
      easing: string,
    ) => {
      if (!el) return;
      animations.push(
        el.animate(frames, { delay, duration, easing, fill: "both" }),
      );
    };

    const start = () => {
      if (complete) return finish();
      if (reducedMotion.matches) return finish();

      pickAll(".title b").forEach((glyph, index) => {
        const delay = index < 2 ? 100 + index * 70 : 260 + (index - 2) * 42;
        play(
          glyph,
          [
            { clipPath: "inset(100% 0 0 0)" },
            { clipPath: "inset(0 0 0 0)" },
          ],
          delay,
          790,
          "cubic-bezier(.19,1,.22,1)",
        );
      });

      play(
        pick(".plat img"),
        [{ opacity: 0 }, { opacity: 1 }],
        620,
        830,
        "cubic-bezier(.25,.8,.25,1)",
      );

      play(
        pick(".plat svg"),
        [
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0 0 0)" },
        ],
        920,
        810,
        "cubic-bezier(.22,1,.36,1)",
      );

      Promise.all(animations.map((a) => a.finished)).then(finish, finish);
    };

    // Tunggu font + gambar siap sebentar supaya reveal tidak menampakkan font swap.
    const image = pick(".plat img") as HTMLImageElement | null;
    const readiness = Promise.all([
      document.fonts.ready,
      image ? image.decode().catch(() => {}) : Promise.resolve(),
    ]);
    let readinessTimeout: ReturnType<typeof setTimeout>;
    Promise.race([
      readiness,
      new Promise<void>((resolve) => {
        readinessTimeout = setTimeout(resolve, 1200);
      }),
    ]).then(
      () => {
        clearTimeout(readinessTimeout);
        try {
          start();
        } catch {
          finish();
        }
      },
      () => finish(),
    );

    return () => {
      clearTimeout(fallback);
      animations.forEach((a) => a.cancel());
      reducedMotion.removeEventListener("change", onPreferenceChange);
    };
  }, [armed]);

  /* ---------- Parallax tipis: grup bawah bergeser pelan saat hero di-scroll ---------- */
  useEffect(() => {
    const group = rootRef.current?.querySelector<HTMLElement>(".group");
    if (!group) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const read = () => {
      raf = 0;
      if (reduce.matches) {
        group.style.setProperty("--py", "0px");
        return;
      }
      const y = Math.min(scrollY, innerHeight);
      group.style.setProperty("--py", (y * 0.07).toFixed(2) + "px");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };

    read();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* ---------- Magnet: ring mengikuti pointer, redam dengan spring ---------- */
  useEffect(() => {
    const plat = rootRef.current?.querySelector<HTMLElement>(".plat");
    const swing = rootRef.current?.querySelector<HTMLElement>(".plat .swing");
    if (!plat || !swing || !Element.prototype.animate) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");

    // jam panjang: bikin progres tetap terhitung walau tab di-throttle
    const clock = document.documentElement.animate(
      [{ opacity: 1 }, { opacity: 1 }],
      { duration: 1e9 },
    );
    const now = () => Number(clock.currentTime) || 0;

    let px: number | null = null;
    let py: number | null = null;
    let cx = 0;
    let cy = 0;
    let cr = 0;
    let last = now();
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        px = e.clientX;
        py = e.clientY;
      }
    };
    const onLeave = () => {
      px = null;
      py = null;
    };

    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    addEventListener("blur", onLeave);

    const frame = () => {
      const t = now();
      const dt = Math.min(64, Math.max(0, t - last));
      last = t;

      const on = !reduce.matches && fine.matches;
      let tx = 0;
      let ty = 0;
      let tr = 0;

      if (on && px !== null && py !== null) {
        const r = plat.getBoundingClientRect();
        const ox = r.left + r.width * 0.5;
        const oy = r.top + r.height * 0.66;
        const dx = px - ox;
        const dy = py - oy;
        const d = Math.hypot(dx, dy);
        const reach = Math.max(r.width, 420) * 0.95;
        let pull = Math.max(0, 1 - d / reach);
        pull = pull * pull * (3 - 2 * pull);
        const k = Math.min(1, 52 / Math.max(1, d)) * pull;
        tx = dx * Math.max(k, 0.06 * pull);
        ty = dy * Math.max(k, 0.06 * pull) * 0.45;
        const len = Math.hypot(tx, ty);
        if (len > 34) {
          tx *= 34 / len;
          ty *= 34 / len;
        }
        tr = Math.max(-3.5, Math.min(3.5, -tx * 0.11));
      }

      const a = 1 - Math.exp(-dt / 140);
      cx += (tx - cx) * a;
      cy += (ty - cy) * a;
      cr += (tr - cr) * a;

      swing.style.setProperty("--mx", cx.toFixed(2) + "px");
      swing.style.setProperty("--my", cy.toFixed(2) + "px");
      swing.style.setProperty("--mr", cr.toFixed(3) + "deg");

      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      clock.cancel();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      removeEventListener("blur", onLeave);
    };
  }, []);

  /* posisi tiap glyph: diukur untuk advance Anton @288.6px (ref 1672); dengan Plus Jakarta Sans posisi tetap, lebar glyph bisa sedikit berbeda */
  const glyphs: Array<[string, number]> = [
    ["N", 72.02],
    ["U", 247.39],
    ["T", 415.71],
    ["A", 561.47],
    ["R", 733.17],
    ["A", 902.34],
    ["L", 1074.04],
    ["I", 1220.37],
    ["N", 1317.39],
    ["E", 1492.76],
  ];

  return (
    <div
      className={armed ? "hero entrance-prep" : "hero"}
      id="top"
      ref={rootRef}
    >
      <div className="stage">

        <div className="title" role="img" aria-label="Nutaraline">
          <span aria-hidden="true">
            {glyphs.map(([ch, x]) => (
              <b
                key={`${ch}-${x}`}
                style={{ "--x": x, "--sx": 1 } as React.CSSProperties}
              >
                {ch}
              </b>
            ))}
          </span>
        </div>

        <div className="group">
          <div className="group-inner">
            <div className="plat">
              <div className="swing">
                <img
                  src="/assets/mk/ring-light.webp"
                  alt="Cincin baja biru digantung rantai, dengan pekerja di atasnya"
                  width={1446}
                  height={1685}
                  decoding="async"
                  fetchPriority="high"
                />
                <svg
                  viewBox="0 -520 1446 1685"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient
                      id="gfill"
                      x1="300"
                      y1="0"
                      x2="1400"
                      y2="0"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#001233" />
                      <stop offset=".22" stopColor="#00318f" />
                      <stop offset="1" stopColor="#0057ff" />
                    </linearGradient>
                    <filter
                      id="glow"
                      x="-10%"
                      y="-40%"
                      width="120%"
                      height="180%"
                    >
                      <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b" />
                      <feFlood floodColor="#0057ff" floodOpacity=".35" />
                      <feComposite in2="b" operator="in" result="g" />
                      <feTurbulence
                        type="fractalNoise"
                        baseFrequency="1.1"
                        numOctaves="2"
                        seed="7"
                        result="n"
                      />
                      <feColorMatrix
                        in="n"
                        type="matrix"
                        values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.2 2.05"
                        result="nm"
                      />
                      <feComposite
                        in="SourceGraphic"
                        in2="nm"
                        operator="in"
                        result="core"
                      />
                      <feMerge>
                        <feMergeNode in="g" />
                        <feMergeNode in="core" />
                      </feMerge>
                    </filter>
                    <path id="rim" d="M 159 875 Q 723 647 1291 883" />
                  </defs>
                  <text
                    filter="url(#glow)"
                    fontFamily="Plus Jakarta Sans"
                    fontSize="134"
                    fill="url(#gfill)"
                    stroke="url(#gfill)"
                    strokeWidth="1"
                    textLength="1090"
                    lengthAdjust="spacingAndGlyphs"
                  >
                    <textPath href="#rim">WE BUILD YOUR STACK</textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
