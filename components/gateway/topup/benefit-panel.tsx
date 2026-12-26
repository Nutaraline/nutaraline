import ModelLogo from "@/components/model-logo";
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
        <span>Show Benefit</span>
      </div>
      <div className="gw-benefit-body">
        <div className="gw-benefit-sec">
          <h4>NutaraPass Pool</h4>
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
          <h4>Kuota Bonus Model</h4>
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
          <h4>Diskon Model</h4>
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
