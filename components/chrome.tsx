"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { NAV, waLink } from "@/lib/site";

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

/**
 * Tombol tetap kanan-bawah: jalur cepat ke WhatsApp untuk yang tidak mau
 * mengisi formulir. Gaya menyatu dengan bar — panel gelap, garis biru tipis,
 * huruf kecil kapital; hanya ikonnya yang berwarna.
 */
export function WhatsAppFab() {
  return (
    <a
      className="wa"
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Butuh bantuan? Chat via WhatsApp"
    >
      <span className="wa-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" role="presentation" focusable="false">
          <path d="M12 2a9.9 9.9 0 0 0-8.5 15L2 22l5.2-1.4A9.9 9.9 0 1 0 12 2Zm0 18.1a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.1 8.1 0 1 1 12 20.1Z" />
          <path d="M17.4 14.1c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-3.6-3.2c-.3-.5.3-.5.8-1.4.1-.2 0-.4 0-.5l-.9-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.8 4.2 1.7.7 2.4.8 3.3.7.5-.1 1.6-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.2-.3-.3-.6-.4Z" />
        </svg>
      </span>
      <span className="wa-txt">
        <span>Butuh bantuan?</span>
        <b>Chat WhatsApp</b>
      </span>
    </a>
  );
}
