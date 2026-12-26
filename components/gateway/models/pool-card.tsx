import ModelLogo from "@/components/model-logo";
import {
  formatPoolNumber,
  formatPoolReset,
  poolStatusLabel,
  type PoolViewGroup,
} from "@/lib/gateway/pools";

/** Satu kartu pool model: daftar model + meter pemakaian/kuota. */
export function PoolCard({ group: g }: { group: PoolViewGroup }) {
  const unlimited = g.percent === null && g.state === "available";
  const win = g.window;
  const flexUsed = typeof win?.used_percent === "number" ? win.used_percent : null;
  const meterPct = unlimited
    ? 100
    : g.name.toLowerCase().includes("flex")
      ? Math.max(0, Math.min(100, 100 - (flexUsed ?? 0)))
      : (g.percent ?? 0);
  const isFlex = Boolean(win);

  return (
    <section className="gw-pool" aria-label={g.name}>
      <header className="gw-pool-head">
        <h3>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d={
                /pass/i.test(g.name)
                  ? "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM3.5 7.5 12 12l8.5-4.5M12 12v9"
                  : "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"
              }
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {g.name}
        </h3>
        <span className={`gw-pool-status is-${g.state}`}>
          <i aria-hidden="true" />
          {poolStatusLabel(g.state)}
        </span>
      </header>

      <ul className="gw-pool-models">
        {g.models.map((m) => (
          <li key={m.id}>
            <span className="gw-pool-ico" aria-hidden="true">
              <ModelLogo id={m.id} logo={m.logo} />
            </span>
            <span>{m.name}</span>
          </li>
        ))}
      </ul>

      {unlimited ? (
        <div className="gw-pool-limit">
          <span>Tanpa batas</span>
          <b className="gw-pool-inf">∞</b>
        </div>
      ) : isFlex && win ? (
        <div className="gw-pool-usage">
          <div className="gw-pool-usage-row">
            <span>Terpakai / 5 jam</span>
            <b>
              {formatPoolNumber(win.used_tokens)}{" "}
              <span className="gw-pool-limit-val">
                / {formatPoolNumber(win.limit_tokens)}
              </span>
            </b>
          </div>
          <div className="gw-pool-meter" aria-hidden="true">
            <i style={{ width: `${Math.max(2, Math.min(100, flexUsed ?? 0))}%` }} />
          </div>
          <span className="gw-pool-reset">Reset {formatPoolReset(win.reset_at)}</span>
        </div>
      ) : (
        <div className="gw-pool-quota">
          <div className="gw-pool-usage-row">
            <span>Sisa kuota</span>
            <b>{g.percent !== null ? `${Math.round(g.percent)}%` : "—"}</b>
          </div>
          <div className="gw-pool-meter" aria-hidden="true">
            <i style={{ width: `${meterPct}%` }} />
          </div>
          <span className="gw-pool-reset">Pool Normal dan Stabil</span>
        </div>
      )}
    </section>
  );
}

/** Placeholder saat data pool dimuat. */
export function PoolSkeleton() {
  return (
    <section className="gw-pool gw-pool-skeleton" aria-hidden="true">
      <header className="gw-pool-head">
        <span className="gw-sk gw-sk-title" />
        <span className="gw-sk gw-sk-pill" />
      </header>
      <ul className="gw-pool-models">
        {Array.from({ length: 7 }).map((_, i) => (
          <li key={i}>
            <span className="gw-sk gw-sk-ico" />
            <span
              className="gw-sk gw-sk-line"
              style={{ width: `${58 + ((i * 13) % 34)}%` }}
            />
          </li>
        ))}
      </ul>
      <div className="gw-pool-quota">
        <div className="gw-pool-usage-row">
          <span className="gw-sk gw-sk-label" />
          <span className="gw-sk gw-sk-value" />
        </div>
        <div className="gw-sk gw-sk-meter" />
        <span className="gw-sk gw-sk-caption" />
      </div>
    </section>
  );
}
