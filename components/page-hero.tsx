import Link from "next/link";
import type { ReactNode } from "react";

type Meta = { k: string; v: string };

/**
 * Kepala halaman route dalam. Sengaja memakai bahasa desain yang sama dengan
 * kepala section di beranda: eyebrow + judul Anton + label idx di kanan,
 * semuanya di dalam .wrap. Rel meta memakai pola strip seperti komponen
 * statistik (garis atas/bawah + pemisah kolom).
 */
export default function PageHero({
  index,
  eyebrow,
  title,
  lead,
  crumbLabel,
  crumbHref,
  parentCrumb,
  meta = [],
  titleClassName,
  children,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  crumbLabel?: string;
  crumbHref?: string;
  parentCrumb?: { label: string; href: string };
  meta?: Meta[];
  titleClassName?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <div className="head ph-head">
          <div>
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/">Beranda</Link>
              <span aria-hidden="true">/</span>
              {parentCrumb && (
                <>
                  <Link href={parentCrumb.href}>{parentCrumb.label}</Link>
                  <span aria-hidden="true">/</span>
                </>
              )}
              {crumbHref ? (
                <Link href={crumbHref}>{crumbLabel ?? title}</Link>
              ) : (
                <span aria-current="page">{crumbLabel ?? title}</span>
              )}
            </nav>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 id="page-title" className={titleClassName}>
              {title}
            </h1>
          </div>
          {index && <span className="idx">{index}</span>}
        </div>

        {lead && <p className="page-lead">{lead}</p>}

        {meta.length > 0 && (
          <dl className="ph-meta">
            {meta.map((m) => (
              <div key={m.k}>
                <dt>{m.k}</dt>
                <dd>{m.v}</dd>
              </div>
            ))}
          </dl>
        )}

        {children}
      </div>
    </header>
  );
}
