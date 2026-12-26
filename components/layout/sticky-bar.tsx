"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";

/**
 * Bar navigasi: selalu ada sejak layar pertama (latar transparan menimpa hero),
 * lalu mengeras — terang, blur, garis bawah — begitu halaman mulai di-scroll.
 */
export function StickyBar({
  darkTop = false,
  showCta = true,
  ctaHref = "/kontak",
  ctaLabel = "Konsultasi Sekarang",
}: {
  darkTop?: boolean;
  showCta?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
} = {}) {
  const [on, setOn] = useState(false);
  /* menu mobile diikat ke pathname: rute berubah -> menu otomatis tertutup
     tanpa setState sinkron di dalam effect */
  const [openPath, setOpenPath] = useState<string | null>(null);
  const pathname = usePathname();
  const open = openPath === pathname;
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  /* Esc menutup panel dan mengembalikan fokus ke tombol menu */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPath(null);
        burgerRef.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  /* fokus pindah ke tautan pertama saat panel terbuka */
  useEffect(() => {
    if (!open) return;
    const first = navRef.current?.querySelector<HTMLElement>("a");
    first?.focus();
  }, [open]);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setOn(scrollY > 8);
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

  return (
    <div className={`bar${darkTop ? " bar-dark" : ""}${on ? " on" : ""}${open ? " nav-open" : ""}`}>
      <Link className="brand" href="/" aria-label="Nutaraline — beranda">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="brand-lockup"
          src="/assets/icon/01-horizontal-icon-text.png"
          alt="Nutaraline"
          width={711}
          height={204}
        />
      </Link>
      <nav id="site-nav" aria-label="Halaman" ref={navRef}>
        {NAV.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenPath(null)}
              className={active ? "is-active" : undefined}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
        {showCta && (
          <Link
            className="nav-cta"
            href={ctaHref}
            onClick={() => setOpenPath(null)}
          >
            {ctaLabel}
          </Link>
        )}
      </nav>
      <div className="bar-right">
        <button
          ref={burgerRef}
          className="burger"
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        {showCta && (
          <Link className="cta" href={ctaHref}>
            {ctaLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
