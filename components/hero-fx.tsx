"use client";

import { useEffect, useRef } from "react";

/**
 * Efek latar hero: partikel biru yang bergerak pelan dan saling terhubung
 * (canvas 2D ringan) + sorot cahaya yang mengikuti pointer.
 * Menghormati prefers-reduced-motion dan berhenti saat hero tidak terlihat.
 */
export default function HeroFx() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const section = host.closest<HTMLElement>(".nx-hero");
    const ctx = canvas.getContext("2d");
    if (!section || !ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    let raf = 0;
    let visible = true;

    type Dot = { x: number; y: number; vx: number; vy: number; r: number };
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;

    const setup = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(14, Math.min(46, Math.floor(w / 30)));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.3 + 0.7,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const link = Math.min(130, Math.max(90, w * 0.1));

      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        if (d.y < -10) d.y = h + 10;
        if (d.y > h + 10) d.y = -10;
      }

      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < link) {
            const alpha = (1 - dist / link) * 0.14;
            ctx.strokeStyle = `rgba(0, 87, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const d of dots) {
        ctx.fillStyle = "rgba(0, 87, 255, 0.38)";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      raf = 0;
      if (!visible || reduce.matches) return;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !reduce.matches) raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      if (!fine.matches || reduce.matches) return;
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      section.style.setProperty("--nx-mx", `${x.toFixed(2)}%`);
      section.style.setProperty("--nx-my", `${y.toFixed(2)}%`);
    };
    const onLeave = () => {
      section.style.setProperty("--nx-mx", "50%");
      section.style.setProperty("--nx-my", "42%");
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          start();
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.05 },
    );

    let ro: ResizeObserver | null = null;
    setup();
    io.observe(section);
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(() => {
        setup();
      });
      ro.observe(host);
    }

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        start();
      }
    };

    addEventListener("resize", setup, { passive: true });
    section.addEventListener("pointermove", onPointer, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    const motionListener = () => {
      if (reduce.matches) {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        ctx.clearRect(0, 0, w, h);
      } else {
        start();
      }
    };
    reduce.addEventListener("change", motionListener);
    start();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro?.disconnect();
      removeEventListener("resize", setup);
      section.removeEventListener("pointermove", onPointer);
      section.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", motionListener);
    };
  }, []);

  return (
    <div className="nx-fx" ref={hostRef} aria-hidden="true">
      <canvas className="nx-particles" ref={canvasRef} />
      <div className="nx-spot" />
    </div>
  );
}
