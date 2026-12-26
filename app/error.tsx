"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[nutaraline] client error", error.digest ?? error.message);
  }, [error]);

  return (
    <main id="main-content" className="min-h-[60vh]">
      <div className="wrap" style={{ paddingBlock: "clamp(64px, 12vw, 140px)" }}>
        <p className="tt-eyebrow">Terjadi kesalahan</p>
        <h1
          style={{
            fontFamily: 'GeistSans, "GeistSans Fallback"',
            fontSize: "clamp(34px, 6vw, 64px)",
            fontWeight: 450,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            color: "var(--ink)",
          }}
        >
          Halaman gagal dimuat
        </h1>
        <p style={{ marginTop: 12, maxWidth: "60ch", color: "var(--ink-2)" }}>
          Coba muat ulang halaman atau kembali ke beranda. Jika masalah berlanjut,
          hubungi kami di cs@nutaraline.co.id.
        </p>
        <p style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button type="button" className="send" onClick={() => reset()}>
            Coba Lagi
          </button>
          <Link className="clear-btn" href="/">
            Beranda
          </Link>
        </p>
      </div>
    </main>
  );
}
