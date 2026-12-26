import ModelLogo from "@/components/model-logo";
import { Icon } from "@/components/ui/icon";
import type { CatalogModel } from "@/lib/gateway/types";
import { BONUS_MODELS, FLEX_MODELS } from "./constants";

const fmt = (n: number) => n.toLocaleString("id-ID");

/** Panel benefit NutaraPass: pool, kuota bonus, dan diskon model dari katalog live. */
export default function BenefitPanel({ catalog }: { catalog: CatalogModel[] }) {
  const bonusModels = catalog
    .filter(
      (m) =>
        typeof m.unlimitedInput === "number" ||
        typeof m.unlimitedOutput === "number",
    )
    .sort((a, b) => a.name.localeCompare(b.name, "id"));

  return (
    <div className="gw-benefit">
      <div className="gw-benefit-toggle">
        <span>
          <Icon d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
          Show Benefit
        </span>
      </div>
      <div className="gw-benefit-body">
        <div className="gw-benefit-sec">
          <h4><Icon d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM3.5 7.5 12 12l8.5-4.5M12 12v9" />NutaraPass Pool</h4>
          <p className="gw-benefit-desc">Sharing pool dengan penggunaan yang wajar.</p>
          <ul className="gw-benefit-list gw-benefit-list--pool">
            {FLEX_MODELS.map((m) => (
              <li key={m.id}>
                <span className="gw-benefit-ico" aria-hidden="true">
                  <ModelLogo id={m.id} />
                </span>
                {m.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="gw-benefit-sec">
          <h4><Icon d="M12 3 5 6v6c0 4.4 3 7.3 7 9 4-1.7 7-4.6 7-9V6l-7-3Zm-3 9 2 2 4-4" />Kuota Bonus Model</h4>
          <p className="gw-benefit-desc">
            Bonus token per API key. Setelah bonus habis, saldo memakai tarif
            khusus NutaraPass (diskon dari Prapaid).
          </p>
          <ul className="gw-benefit-list">
            {BONUS_MODELS.map((m) => (
              <li key={m.id}>
                <span className="gw-benefit-ico" aria-hidden="true">
                  <ModelLogo id={m.id} />
                </span>
                <span className="gw-benefit-text">
                  <b>{m.name}</b>
                  <span>{m.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="gw-benefit-sec">
          <h4><Icon d="m20 12-8 8-9-9V4h7l10 8Zm-12-4h.01" />Diskon Model</h4>
          <p className="gw-benefit-desc">Tarif khusus NutaraPass untuk model di bawah ini.</p>
          <ul className="gw-benefit-list">
            {bonusModels.map((m) => {
              const priceParts: string[] = [];
              if (typeof m.unlimitedInput === "number")
                priceParts.push(`Rp ${fmt(m.unlimitedInput)}`);
              if (typeof m.unlimitedOutput === "number")
                priceParts.push(`Rp ${fmt(m.unlimitedOutput)}`);
              return (
                <li key={m.id}>
                  <span className="gw-benefit-ico" aria-hidden="true">
                    <ModelLogo id={m.id} logo={m.logo} />
                  </span>
                  <span className="gw-benefit-text">
                    <b>{m.name}</b>
                    <span>
                      {priceParts.length > 0 ? (
                        <>
                          NutaraPass: {priceParts.join(" / ")}
                          {typeof m.unlimitedDiscount === "number" && (
                            <>
                              {" "}
                              <strong className="gw-benefit-discount">
                                [Diskon: {m.unlimitedDiscount}%]
                              </strong>
                            </>
                          )}
                        </>
                      ) : (
                        "NutaraPass"
                      )}
                    </span>
                  </span>
                </li>
              );
            })}
            {bonusModels.length === 0 && (
              <li>
                <span className="gw-benefit-text">
                  <span>Belum ada data diskon NutaraPass.</span>
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
