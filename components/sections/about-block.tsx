import ServiceArt from "@/components/service-art";
import { Reveal } from "@/components/ui/reveal";
import { MISI, SERVICES, VISI } from "@/lib/content";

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
                  Semua Yang Anda Butuhkan Untuk Mengembangkan Bisnis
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
