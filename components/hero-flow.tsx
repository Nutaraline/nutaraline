"use client";

import { useEffect, useRef } from "react";

/**
 * Latar hero: jaringan 15 node operasional bisnis yang tersebar merata,
 * dengan hub AI di tengah. Jalur melengkung menghubungkan node dan paket
 * data mengalir di sepanjang jalur. Kanvas 2D ringan; berhenti di luar
 * viewport/tab tersembunyi, statis saat prefers-reduced-motion.
 */

type Node = {
  label: string;
  x: number; // relatif 0..1
  y: number;
  phase: number;
  amp: number;
};

const NODES: Node[] = [
  /* band atas: di atas wordmark NUTARALINE */
  { label: "Kasir", x: 0.07, y: 0.18, phase: 0.2, amp: 6 },
  { label: "Portal", x: 0.275, y: 0.13, phase: 2.3, amp: 6 },
  { label: "Pelanggan", x: 0.725, y: 0.14, phase: 1.1, amp: 6 },
  { label: "Pembayaran", x: 0.93, y: 0.17, phase: 3.4, amp: 6 },
  { label: "Stok", x: 0.16, y: 0.3, phase: 1.4, amp: 6 },
  { label: "Pesanan", x: 0.1, y: 0.64, phase: 3.1, amp: 6 },
  /* AI di tengah-atas, di atas teks NUTARALINE */
  { label: "AI", x: 0.5, y: 0.24, phase: 4.2, amp: 4 },
  { label: "Gudang", x: 0.9, y: 0.64, phase: 2.6, amp: 6 },
  { label: "Cabang", x: 0.86, y: 0.29, phase: 5.2, amp: 6 },
  /* band bawah: di bawah konten */
  { label: "Chatbot", x: 0.36, y: 0.93, phase: 0.9, amp: 6 },
  { label: "Notifikasi", x: 0.64, y: 0.93, phase: 5.8, amp: 6 },
  { label: "Laporan", x: 0.9, y: 0.93, phase: 5.0, amp: 6 },
  { label: "Audit", x: 0.1, y: 0.93, phase: 0.9, amp: 6 },
];

const LINKS: Array<[number, number]> = [
  /* hub AI (6) ke 12 node lain */
  [6, 0],
  [6, 1],
  [6, 2],
  [6, 3],
  [6, 4],
  [6, 5],
  [6, 7],
  [6, 8],
  [6, 9],
  [6, 10],
  [6, 11],
  [6, 12],
  /* jalur antar node operasional */
  [0, 1],
  [1, 2],
  [2, 3],
  [4, 5],
  [7, 8],
  [9, 10],
  [10, 11],
  [11, 12],
  [12, 4],
];

export default function HeroFlow() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let visible = true;
    let w = 0;
    let h = 0;
    const t0 = performance.now();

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
    };

    /** posisi node pada waktu t (ms) — bergerak sangat pelan */
    const nodePos = (n: Node, t: number) => {
      const drift = reduce.matches ? 0 : 1;
      return {
        x: n.x * w + Math.sin(t * 0.00018 + n.phase) * n.amp * drift,
        y:
          n.y * h +
          Math.cos(t * 0.00015 + n.phase * 1.3) * n.amp * 0.8 * drift,
      };
    };

    const bezier = (
      ax: number,
      ay: number,
      bx: number,
      by: number,
    ): [number, number] => {
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2;
      const nx = -(by - ay);
      const ny = bx - ax;
      const len = Math.hypot(nx, ny) || 1;
      const bend = Math.min(64, Math.hypot(bx - ax, by - ay) * 0.16);
      return [mx + (nx / len) * bend, my + (ny / len) * bend];
    };

    const quadPoint = (
      ax: number,
      ay: number,
      cx: number,
      cy: number,
      bx: number,
      by: number,
      p: number,
    ) => {
      const q = 1 - p;
      return {
        x: q * q * ax + 2 * q * p * cx + p * p * bx,
        y: q * q * ay + 2 * q * p * cy + p * p * by,
      };
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      const t = reduce.matches ? 0 : time;
      const pts = NODES.map((n) => nodePos(n, t));
      const scale = Math.max(0.72, Math.min(1, w / 1280));

      // jalur penghubung
      LINKS.forEach(([a, b], idx) => {
        const A = pts[a];
        const B = pts[b];
        const [cx, cy] = bezier(A.x, A.y, B.x, B.y);

        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.quadraticCurveTo(cx, cy, B.x, B.y);
        ctx.strokeStyle = "rgba(0, 87, 255, 0.2)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // paket data yang berjalan di jalur
        if (!reduce.matches) {
          const p = (((time / 4200 + idx * 0.113) % 1) + 1) % 1;
          const head = quadPoint(A.x, A.y, cx, cy, B.x, B.y, p);
          const tailP = Math.max(0, p - 0.07);
          const tail = quadPoint(A.x, A.y, cx, cy, B.x, B.y, tailP);

          const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
          grad.addColorStop(0, "rgba(0, 112, 243, 0)");
          grad.addColorStop(1, "rgba(0, 112, 243, 0.7)");
          ctx.beginPath();
          ctx.moveTo(tail.x, tail.y);
          ctx.lineTo(head.x, head.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 0.7;
          ctx.stroke();

          const halo = ctx.createRadialGradient(
            head.x,
            head.y,
            0,
            head.x,
            head.y,
            5,
          );
          halo.addColorStop(0, "rgba(0, 112, 243, 0.55)");
          halo.addColorStop(1, "rgba(0, 112, 243, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(head.x, head.y, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // node + label
      NODES.forEach((n, i) => {
        const P = pts[i];
        const pulse = reduce.matches
          ? 0
          : (Math.sin(time * 0.0011 + i * 0.9) + 1) / 2;

        // cincin denyut
        ctx.beginPath();
        ctx.arc(P.x, P.y, (3 + pulse * 4) * scale, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(0, 87, 255, ${(0.4 - pulse * 0.25).toFixed(3)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();

        // titik node (AI di tengah diberi sedikit lebih besar)
        ctx.beginPath();
        ctx.arc(P.x, P.y, (i === 6 ? 3.2 : 2.6) * scale, 0, Math.PI * 2);
        ctx.fillStyle = i === 6 ? "rgba(0, 87, 255, 0.92)" : "rgba(0, 87, 255, 0.82)";
        ctx.fill();

        // label kecil (AI di bawah titik; node kanan ditulis ke kiri agar tidak terpotong)
        ctx.font = `${Math.round(10 * scale)}px "Plus Jakarta Sans", "Segoe UI", Arial, sans-serif`;
        ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(11, 18, 32, 0.56)";
        if (i === 6) {
          ctx.textAlign = "center";
          ctx.fillText(n.label, P.x, P.y + 15 * scale);
        } else {
          const alignRight = n.x > 0.78;
          ctx.textAlign = alignRight ? "right" : "left";
          ctx.fillText(n.label, P.x + (alignRight ? -10 : 10) * scale, P.y - 1);
        }
      });
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || reduce.matches) return;
      draw(now - t0);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || !visible || reduce.matches) return;
      raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) start();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 },
    );

    let ro: ResizeObserver | null = null;
    setup();
    io.observe(host);
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(() => {
        setup();
        if (!raf && visible && !reduce.matches) draw(performance.now() - t0);
      });
      ro.observe(host);
    }

    const onVisibility = () => {
      if (document.hidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!document.hidden) {
        start();
      }
    };
    const onMotion = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      draw(performance.now() - t0);
      start();
    };

    addEventListener("resize", setup, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener("change", onMotion);
    start();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro?.disconnect();
      removeEventListener("resize", setup);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div className="nx-flow" ref={hostRef} aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
