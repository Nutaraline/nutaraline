import { Reveal } from "@/components/ui/reveal";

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
