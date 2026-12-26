"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[nutaraline] global error", error.digest ?? error.message);
  }, [error]);

  return (
    <html lang="id">
      <body
        style={{
          fontFamily: '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif',
          background: "#fdfcff",
          color: "#0b1220",
          padding: "clamp(32px, 8vw, 96px)",
        }}
      >
        <h1 style={{ fontSize: 32, fontWeight: 600 }}>Terjadi kesalahan</h1>
        <p style={{ marginTop: 12, maxWidth: "60ch" }}>
          Aplikasi gagal dimuat. Muat ulang halaman atau kembali ke beranda.
        </p>
        <p style={{ marginTop: 24, display: "flex", gap: 12 }}>
          <button type="button" onClick={() => reset()}>
            Coba Lagi
          </button>
          <Link href="/">Beranda</Link>
        </p>
      </body>
    </html>
  );
}
