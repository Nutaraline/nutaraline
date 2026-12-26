import ServiceArt from "@/components/service-art";
import { Reveal } from "@/components/ui/reveal";
import { SERVICES } from "@/lib/content";
import { MoreLink } from "@/components/sections/more-link";
import { SecHead } from "@/components/sections/sec-head";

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
