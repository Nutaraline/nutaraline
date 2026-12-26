import { Reveal } from "@/components/ui/reveal";
import { FAQ } from "@/lib/content";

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
                Ada pertanyaan?
                <br />
                Kami punya jawabannya.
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
