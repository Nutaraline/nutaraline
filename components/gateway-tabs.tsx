"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  {
    label: "Monitoring",
    href: "/gateway",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M3 12h4l3-8 4 16 3-8h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Model",
    href: "/gateway/models",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Isi Saldo",
    href: "/gateway/topup",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Masuk",
    href: "/gateway/login",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M3 12h11m-4-4 4 4-4 4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Dokumentasi API",
    href: "/gateway/dokumen",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M5 4h14v16H5V4Zm3 4h8M8 12h8M8 16h5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Ketentuan Layanan",
    href: "/gateway/tos",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M6 3h9l4 4v14H6V3Zm8 0v5h5M9 13h6M9 17h6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

/** Tab menu Gateway berbasis route (link), active mengikuti pathname. */
export default function GatewayTabs() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const activeRef = useRef<HTMLAnchorElement | null>(null);

  // Tab aktif (mis. Dokumentasi API di urutan ke-5) digulir ke tengah agar terlihat di mobile.
  useEffect(() => {
    const nav = navRef.current;
    const el = activeRef.current;
    if (!nav || !el) return;
    const t = setTimeout(() => {
      const target =
        el.offsetLeft - nav.clientWidth / 2 + el.clientWidth / 2;
      nav.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
    }, 60);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <div className="gw-tabs">
      <nav className="gw-tabs-inner" aria-label="Menu gateway" ref={navRef}>
        {TABS.map((t) => {
          const active =
            pathname === t.href ||
            (t.href !== "/gateway" && pathname.startsWith(`${t.href}/`));
          return (
            <Link
              key={t.href}
              href={t.href}
              ref={active ? activeRef : undefined}
              aria-current={active ? "page" : undefined}
              className={`gw-tab${active ? " is-active" : ""}`}
            >
              <span className="gw-tab-ico">{t.icon}</span>
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
