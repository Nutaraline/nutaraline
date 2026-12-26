import { Icon as Ico } from "@/components/ui/icon";
import { sanitizeHtml } from "@/lib/sanitize-html";

type TosSection = { id: string; title: string; html: string };

const ICONS: Record<string, string> = {
  cakupan: "M4 5h16v14H4V5Zm4 4h8M8 13h8",
  unlimited: "m13 2-9 12h7l-1 8L21 9h-8V2Z",
  harga: "M3 7V5h16v3M3 8h18v12H3V8Zm18 4h-6v4h6",
  pembayaran: "M3 6h18v12H3V6Zm0 4h18M7 15h4",
  "tanggung-jawab": "M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Zm-3 9 2 2 4-4",
  perubahan: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
};


/** Halaman Ketentuan Layanan /gateway/tos dengan TOC & section card. */
export default function GatewayTos({
  hero,
  sections,
}: {
  hero: string;
  sections: TosSection[];
}) {
  return (
    <div className="gw-docs gw-tos">
      <div
        className="gw-docs-inline-hero"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(hero) }}
      />

      <div className="gw-docs-layout">
        <aside className="gw-docs-toc" aria-label="Daftar isi ketentuan layanan">
          <span className="gw-docs-toc-label">Daftar Isi</span>
          <nav>
            {sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} className="gw-tos-toc-link">
                <span className="gw-docs-toc-no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Ico d={ICONS[s.id] ?? "M5 12h14"} />
                <span className="gw-docs-toc-text">{s.title}</span>
              </a>
            ))}
          </nav>
        </aside>

        <div className="gw-docs-content">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="gw-docs-sec">
              <header className="gw-docs-sec-head">
                <span className="gw-docs-sec-no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="gw-docs-sec-ico">
                  <Ico d={ICONS[s.id] ?? "M5 12h14"} />
                </span>
                <h2>{s.title}</h2>
              </header>
              <div
                className="gw-docs-sec-body"
                dangerouslySetInnerHTML={{ __html: sanitizeHtml(s.html) }}
              />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
