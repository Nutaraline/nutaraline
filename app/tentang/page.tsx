import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import { Icon } from "@/components/ui/icon";
import JsonLd from "@/components/json-ld";
import { StickyBar, WhatsAppFab, Reveal } from "@/components/chrome";
import { ContactsBlock, FooterBlock, ProcessBlock } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";
import { MISI, PRINSIP, SERVICES, STATS, TUJUAN, VISI } from "@/lib/content";
import { SITE } from "@/lib/site";

const seo = {
  path: "/tentang",
  title: "Tentang",
  description:
    "Nutaraline - PT. Nugraha Indotama Nusantara - adalah konsultan IT di Yogyakarta yang membangun sistem bisnis, aplikasi AI, dan menjaga operasional digital tetap sehat.",
};

export const metadata: Metadata = pageMetadata(seo);

const ABOUT_TEXT =
  "Kami mulai dari angka penghematan yang terukur - jam kerja, transaksi, dan kecepatan layanan - lalu membangun sistem yang andal dan siap dipakai. Setiap proyek dimulai dari pemetaan proses bisnis, bukan dari daftar fitur.";


const SERVICE_ICON: Record<string, string> = {
  "01": "m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16",
  "02": "m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z",
  "03": "M4 7h16v10H4V7Zm4-4h8M8 11h8M8 14h5",
  "04": "M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Z",
  "05": "M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12Z",
  "06": "M14 6l4 4m-9 4-6 6 2 2 6-6m-2-2c-5-6 1-12 5-10l-3 3 4 4 3-3c2 4-4 10-9 6",
};

const PRINCIPLE_ICON: Record<string, string> = {
  "Hasil terukur": "M4 19V5m0 14h16M8 15l3-4 3 3 4-6",
  "Sederhana dan terawat":
    "M14 6l4 4m-9 4-6 6 2 2 6-6m-2-2c-5-6 1-12 5-10l-3 3 4 4 3-3c2 4-4 10-9 6",
  "Transparan sejak awal":
    "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  "Mitra jangka panjang":
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
};

export default function Page() {
  return (
    <>
      <StickyBar />
      <main id="main-content">
        <PageHero
          eyebrow=""
          title="Tentang"
          lead="Mitra teknologi untuk bisnis dan institusi di Indonesia: sistem yang menaikkan penjualan, memangkas biaya operasional, dan mempercepat layanan."
          crumbLabel="Tentang"
        >
          <div className="tt-hero-tags">
            <span>
              <Icon d="M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Z" />
              {SITE.legalName}
            </span>
            <span>
              <Icon d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
              {SITE.city}, Indonesia
            </span>
            <span>
              <Icon d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0" />
              Berdiri sejak {SITE.foundingYear}
            </span>
          </div>
        </PageHero>

        <section className="sect tt-sect" aria-label="Profil perusahaan">
          <div className="wrap">
            <div className="tt-intro">
              <Reveal>
                <div className="tt-intro-card">
                                    <h2>
                    Mitra teknologi yang membuat bisnis bergerak lebih cepat.
                  </h2>
                  <p>{ABOUT_TEXT}</p>
                </div>
              </Reveal>

              <Reveal stagger>
                <div className="tt-stats">
                  {STATS.map((s) => (
                    <div key={s.label} className="tt-stat">
                      <Icon
                        d={
                          s.label === "Proyek terselesaikan"
                            ? "M20 6 9 17l-5-5"
                            : s.label === "Layanan"
                              ? "M4 6h16M4 12h16M4 18h10"
                              : s.label === "Bidang usaha"
                                ? "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"
                                : "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0"
                        }
                      />
                      <div className="tt-stat-row">
                        <b>{s.v}</b>
                        <span>{s.suf ? `${s.suf.charAt(0).toUpperCase()}${s.suf.slice(1)} ${s.label.toLowerCase()}` : s.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal>
              <div className="tt-visi">
                <h2 className="tt-eyebrow">Visi</h2>
                <blockquote>{VISI}</blockquote>
              </div>
            </Reveal>

            <div className="tt-misi-head">
              <Reveal>
                                <h2>Misi</h2>
              </Reveal>
            </div>
            <Reveal stagger>
              <ol className="tt-misi">
                {MISI.map((m, i) => (
                  <li key={m}>
                    <span className="tt-misi-no">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p>{m}</p>
                  </li>
                ))}
              </ol>
            </Reveal>

            <div className="about-grid tt-goal-grid">
              <Reveal className="about-cell about-intro tt-goal-intro">
                <h2>Tujuan yang ingin kami capai</h2>
                <p className="about-text">
                  Hasil yang kami kejar di setiap proyek, dari peningkatan
                  penjualan hingga kemandirian tim internal.
                </p>
              </Reveal>
              {TUJUAN.map((t) => (
                <Reveal key={t.title}>
                  <article className="tt-tujuan-card">
                    <div className="tt-tujuan-title-row">
                      <span className="tt-tujuan-ico">
                        <Icon d={t.icon} />
                      </span>
                      <h3>{t.title}</h3>
                    </div>
                    <p>{t.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="sect tt-sect tt-sect--principles" aria-labelledby="tt-principle-title">
          <div className="wrap">
            <div className="about-grid tt-principles-grid">
              <Reveal className="about-cell about-intro tt-goal-intro tt-principles-intro">
                <h2 id="tt-principle-title">Nilai yang kami pegang</h2>
                <p className="about-text">
                  Nilai yang kami pegang dalam setiap proyek dan keputusan
                  teknis.
                </p>
              </Reveal>
              <div className="tt-principles-cards">
                {PRINSIP.map((p) => (
                  <Reveal key={p.title}>
                    <article className="tt-principle">
                      <div className="tt-principle-head">
                        <span className="tt-principle-ico">
                          <Icon d={PRINCIPLE_ICON[p.title] ?? PRINCIPLE_ICON["Hasil terukur"]} />
                        </span>
                        <h3>{p.title}</h3>
                      </div>
                      <p>{p.desc}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ProcessBlock />

        <section className="sect tt-sect tt-sect--services" aria-labelledby="tt-services-title">
          <div className="wrap">
            <div className="about-grid tt-services-grid">
              <Reveal className="about-cell about-intro tt-goal-intro tt-services-intro">
                <h2 id="tt-services-title">Apa yang kami kerjakan</h2>
                <p className="about-text">
                  Enam layanan utama untuk membangun dan menjaga sistem bisnis
                  Anda.
                </p>
              </Reveal>
              <Reveal className="tt-services-cards-wrap">
                <div className="tt-services-cards">
                  {SERVICES.map((s) => (
                    <Link key={s.n} href="/layanan" className="tt-svc">
                      <div className="tt-svc-head">
                        <span className="tt-svc-ico">
                          <Icon d={SERVICE_ICON[s.n] ?? SERVICE_ICON["01"]} />
                        </span>
                        <h3>{s.title}</h3>
                      </div>
                      <p>{s.desc}</p>
                      <div className="tt-svc-tags">
                        {s.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    </Link>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal>
              <div className="tt-identity-grid">
                <div className="tt-identity-head">
                  <h2>{SITE.name}</h2>
                </div>
                <div className="tt-identity">
                  <dl className="tt-identity-list">
                  <div>
                    <dt>Nama badan hukum</dt>
                    <dd>{SITE.legalName}</dd>
                  </div>
                  <div>
                    <dt>Bidang</dt>
                    <dd>Konsultan IT &amp; Software House</dd>
                  </div>
                  <div>
                    <dt>Lokasi</dt>
                    <dd>
                      {SITE.city}, {SITE.region}, Indonesia
                    </dd>
                  </div>
                  <div>
                    <dt>Berdiri sejak</dt>
                    <dd>{SITE.foundingYear}</dd>
                  </div>
                  <div>
                    <dt>Kontak resmi</dt>
                    <dd>
                      <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>WhatsApp</dt>
                    <dd>{SITE.whatsappDisplay}</dd>
                  </div>
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <div className="tt-contact">
          <ContactsBlock />
        </div>
      </main>
      <FooterBlock />
      <WhatsAppFab />
      <JsonLd path={seo.path} title={seo.title} description={seo.description} />
    </>
  );
}
