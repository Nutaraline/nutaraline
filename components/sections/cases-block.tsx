import { Reveal } from "@/components/ui/reveal";
import { CASES } from "@/lib/content";
import { MoreLink } from "@/components/sections/more-link";
import { SecHead } from "@/components/sections/sec-head";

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
