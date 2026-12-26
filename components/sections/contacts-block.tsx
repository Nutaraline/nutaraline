import ContactForm from "@/components/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { SITE, waLink } from "@/lib/site";
import { SecHead } from "@/components/sections/sec-head";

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
