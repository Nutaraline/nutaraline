import Link from "next/link";
import ContactForm from "@/components/contact-form";
import ServiceArt from "@/components/service-art";
import { Reveal } from "@/components/chrome";
import { CASES, FAQ, MISI, POSTS, SERVICES, VISI } from "@/lib/content";
import { SITE, waLink } from "@/lib/site";

/* Blok-blok halaman. Dipakai dua kali: versi ringkas di beranda, versi penuh
   di route masing-masing (/tentang, /layanan, ...). Satu sumber data → teks
   yang dibaca user dan crawler selalu sama. */

export function SecHead({
  eyebrow,
  title,
  idx,
  id,
}: {
  eyebrow?: string;
  title: string;
  idx?: string;
  id?: string;
}) {
  return (
    <Reveal>
      <div className="head">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={id}>{title}</h2>
        </div>
        {idx && <span className="idx">{idx}</span>}
      </div>
    </Reveal>
  );
}

export function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <Reveal>
      <div className="more-wrap">
        <Link className="more" href={href}>
          {label}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Reveal>
  );
}

/* ------------------------------- TENTANG ------------------------------- */
const ABOUT_TEXT =
  "Kami mulai dari angka penghematan yang terukur — jam kerja, transaksi, dan kecepatan layanan — lalu membangun sistem yang andal dan siap dipakai.";

export function AboutBlock({ full = false }: { full?: boolean }) {
  return (
    <section id="about" className="sect" aria-labelledby="about-title">
      <div className="wrap">
        {full ? (
          <>
            <h2 id="about-title" className="sr-only">
              Tentang Nutaraline
            </h2>

            <Reveal>
              <div className="about-wide">
                <p>{ABOUT_TEXT}</p>
              </div>
            </Reveal>

            <div className="vm">
              <Reveal>
                <div className="vm-row">
                  <div className="vm-head-row">
                    <h3 className="vm-head">Visi</h3>
                    <span className="vm-kicker">Arah jangka panjang</span>
                  </div>
                  <p className="vm-lead">{VISI}</p>
                </div>
              </Reveal>

              <Reveal>
                <div className="vm-row">
                  <div className="vm-head-row">
                    <h3 className="vm-head">Misi</h3>
                    <span className="vm-kicker">Cara kami bekerja</span>
                  </div>
                  <div className="vm-body">
                    <ol className="vm-list">
                      {MISI.map((m) => (
                        <li key={m}>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </Reveal>
            </div>
          </>
        ) : (
          <>
            <div className="about-grid">
              <Reveal className="about-cell about-intro">
                <h2 id="about-title">
                  Everything you need to Grow Your Business
                </h2>
                <p className="about-text">{ABOUT_TEXT}</p>
              </Reveal>

              {SERVICES.slice(0, 4).map((svc, i) => (
                <Reveal key={svc.n} className="about-cell">
                  <article className="svc about-card">
                    <div className="svc-art">
                      <ServiceArt index={i} />
                      <span className="n">{svc.n}</span>
                    </div>
                    <h3>{svc.title}</h3>
                    <p>{svc.desc}</p>
                    <div className="tags">
                      {svc.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

          </>
        )}
      </div>
    </section>
  );
}

/* ------------------------------- LAYANAN ------------------------------- */
export function ServicesBlock({ full = false }: { full?: boolean }) {
  const list = full ? SERVICES : SERVICES.slice(0, 3);
  return (
    <section id="services" className="sect sect--flat" aria-labelledby="services-title">
      <div className="wrap">
        {full ? (
          <h2 id="services-title" className="sr-only">
            Layanan
          </h2>
        ) : (
          <SecHead
            eyebrow="Solusi yang kami berikan"
            title="Layanan"
            idx="02 / Services"
            id="services-title"
          />
        )}

        <Reveal stagger>
          <div className={full ? "svc-grid svc-grid--2" : "svc-grid"}>
            {list.map((s, i) => (
              <article className="svc" key={s.n}>
                <div className="svc-art">
                  <ServiceArt index={i} />
                  <span className="n">{s.n}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        {!full && <MoreLink href="/layanan" label="Lihat Semua Layanan Kami" />}
      </div>
    </section>
  );
}

/* -------------------------------- KARYA -------------------------------- */
export function CasesBlock({ full = false }: { full?: boolean }) {
  const list = full ? CASES : CASES.slice(0, 3);
  return (
    <section id="cases" className="sect" aria-labelledby="cases-title">
      <div className="wrap">
        {full ? (
          <h2 id="cases-title" className="sr-only">
            Hasil yang sudah terbukti
          </h2>
        ) : (
          <SecHead title="Hasil yang sudah terbukti" id="cases-title" />
        )}

        <Reveal stagger>
          <div className={full ? "work" : "work work--3"}>
            {list.map((c) => (
              <article className="case" key={c.fig}>
                <div className="visual">
                  <span className="fig">{c.fig}</span>
                  <span className="kind">{c.kind}</span>
                </div>
                <div className="case-body">
                  <h3>{c.title}</h3>
                  <div className="meta">
                    {c.meta.map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                  <p>{c.desc}</p>
                  <div className="result">
                    {c.result.map((r) => (
                      <b key={r}>{r}</b>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        {!full && <MoreLink href="/karya" label="Lihat semua karya" />}
      </div>
    </section>
  );
}

/* --------------------------- CARA KAMI BEKERJA --------------------------- */
const PROCESS = [
  { n: "01", title: "Discovery", desc: "Analisis kebutuhan dan regulasi." },
  { n: "02", title: "Design", desc: "Prototyping UI/UX dan arsitektur." },
  { n: "03", title: "Build", desc: "Pengembangan dengan sprint review." },
  { n: "04", title: "Deploy", desc: "UAT, Launch, dan Handover." },
  { n: "05", title: "Support", desc: "Maintenance dan monitoring." },
] as const;

const PROCESS_ICONS = [
  // Discovery: kaca pembesar
  <svg key="disc" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="6" />
    <path d="m20 20-3.5-3.5" />
  </svg>,
  // Design: pena & penggaris
  <svg key="design" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 20h4l10-10-4-4L4 16v4Z" />
    <path d="m13 6 2-2 4 4-2 2" />
  </svg>,
  // Build: kurung kode
  <svg key="build" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
  </svg>,
  // Deploy: panah naik ke cloud
  <svg key="deploy" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 15V4M8 8l4-4 4 4" />
    <path d="M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" />
  </svg>,
  // Support: perisai
  <svg key="support" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
];

export function ProcessBlock() {
  return (
    <section id="process" className="sect" aria-labelledby="process-title">
      <div className="wrap">
        <Reveal>
          <div className="process-head">
            <h2 id="process-title" className="process-title">
              Cara Kami Bekerja
            </h2>
          </div>
        </Reveal>
        <Reveal stagger>
          <ol className="process-cards">
            {PROCESS.map((step, i) => (
              <li className="process-card" key={step.n}>
                <span className="process-no" aria-hidden="true">
                  {step.n}
                </span>
                <span className="process-icon">{PROCESS_ICONS[i]}</span>
                <h3 className="process-name">{step.title}</h3>
                <p className="process-desc">{step.desc}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- ARTIKEL ------------------------------- */
export function PostsBlock({ full = false }: { full?: boolean }) {
  const list = full ? POSTS : POSTS.slice(0, 3);
  return (
    <section id="blog" className="sect sect--flat" aria-labelledby="blog-title">
      <div className="wrap">
        {full ? (
          <h2 id="blog-title" className="sr-only">
            Artikel
          </h2>
        ) : (
          <SecHead
            eyebrow="Bacaan untuk keputusan"
            title="Artikel"
            idx="04 / Journal"
            id="blog-title"
          />
        )}

        <Reveal stagger>
          <div className="posts">
            {list.map((p) => (
              <article className="post" key={p.slug}>
                <time dateTime={p.iso}>{p.date}</time>
                <h3>
                  <Link href={`/artikel/${p.slug}`}>{p.title}</Link>
                </h3>
                <span className="cat">{p.cat}</span>
              </article>
            ))}
          </div>
        </Reveal>

        {!full && <MoreLink href="/artikel" label="Baca semua artikel" />}
      </div>
    </section>
  );
}

/* --------------------------------- FAQ --------------------------------- */
export function FaqBlock({ full = false }: { full?: boolean }) {
  return (
    <section id="faq" className="sect" aria-labelledby="faq-title">
      <div className="wrap">
        {full ? (
          <>
            <h2 id="faq-title" className="sr-only">
              FAQ
            </h2>
            <Reveal stagger>
              <div className="faq">
                {FAQ.map((f, i) => (
                  <details key={f.q}>
                    <summary>
                      <span className="qn">{String(i + 1).padStart(2, "0")}</span>
                      <span className="qt">{f.q}</span>
                      <span className="qi" aria-hidden="true" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </>
        ) : (
          <div className="faq-split">
            <Reveal className="faq-left">
              <h2 id="faq-title" className="faq-split-title">
                You got questions?
                <br />
                We got answers.
              </h2>
            </Reveal>

            <Reveal className="faq-right">
              <div className="faq-list">
                {FAQ.map((f) => (
                  <details key={f.q}>
                    <summary>
                      <span className="qt">{f.q}</span>
                      <span className="qi" aria-hidden="true" />
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------- KONTAK -------------------------------- */
export function ContactsBlock({ minimal = false }: { minimal?: boolean }) {
  return (
    <section id="contacts" className="sect sect--flat" aria-labelledby="contacts-title">
      <div className="wrap">
        {minimal ? (
          <h2 id="contacts-title" className="sr-only">
            Kontak
          </h2>
        ) : (
          <SecHead title="Kontak" id="contacts-title" />
        )}

        <Reveal>
          <div className="info contact-info-top">
            <dl>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </dd>
              </div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={waLink()} target="_blank" rel="noopener noreferrer">
                    {SITE.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt>Basis</dt>
                <dd>Yogyakarta, Indonesia</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- FOOTER -------------------------------- */
export function FooterBlock() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-mark">Nutaraline</div>
        <div className="foot-bar">
          <span>
            © 2026 Nutaraline. Konsultan IT Indonesia — PT. Nugraha Indotama Nusantara.
          </span>
        </div>
      </div>
    </footer>
  );
}
