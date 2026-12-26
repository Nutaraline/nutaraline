import { Icon } from "@/components/ui/icon";
import ModelLogo from "@/components/model-logo";

export type RecentRequestRow = {
  id: number;
  ts: number;
  model: string;
  name?: string;
  logo?: string;
  totalTokens?: number;
  promptTokens?: number;
  completionTokens?: number;
  latencyMs?: number;
  status?: number;
};

function relTime(ts: number, now: number) {
  const diff = Math.max(0, Math.floor(now - ts));
  if (diff < 1) return "Terbaru";
  if (diff < 60) return `${diff} detik lalu`;
  if (diff < 3600) return `${Math.floor(diff / 60)} menit lalu`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`;
  return `${Math.floor(diff / 86400)} hari lalu`;
}

const REFRESH = "M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5";
const PULSE = "M3 12h4l3-8 4 16 3-8h4";

/** Tabel Request Terbaru (7 kolom; kolom sekunder disembunyikan di mobile). */
export default function RecentRequests({
  recent,
  nowSec,
  avgLatencyMs,
}: {
  recent: RecentRequestRow[];
  nowSec: number;
  avgLatencyMs: number;
}) {
  return (
<div className="gw-recent">
  <div className="gw-recent-head">
    <h3 className="gw-recent-title">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          d="M3 12h4l3-8 4 16 3-8h4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Request Terbaru
    </h3>
    <span className="gw-recent-count">
      {recent.length} terakhir
    </span>
  </div>
  <div
    className="gw-recent-scroll"
    tabIndex={0}
    role="region"
    aria-label="Request Terbaru"
  >
    <table className="gw-recent-table">
      <colgroup>
        <col style={{ width: "90px" }} />
        <col style={{ width: "340px" }} />
        <col style={{ width: "110px" }} />
        <col style={{ width: "110px" }} />
        <col style={{ width: "100px" }} />
        <col style={{ width: "120px" }} />
        <col style={{ width: "90px" }} />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">
            <span className="gw-recent-th">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Waktu
            </span>
          </th>
          <th scope="col">
            <span className="gw-recent-th">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Model
            </span>
          </th>
          <th scope="col" className="num">
            <span className="gw-recent-th">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Token
            </span>
          </th>
          <th scope="col" className="num">
            <span className="gw-recent-th">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 4v12m0 0 4-4m-4 4-4-4M5 20h14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Input
            </span>
          </th>
          <th scope="col" className="num">
            <span className="gw-recent-th">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 20V8m0 0 4 4m-4-4-4 4M5 4h14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Output
            </span>
          </th>
          <th scope="col" className="num">
            <span className="gw-recent-th">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="M12 9v4l2.5 1.5M9 2h6M12 5V2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Durasi
            </span>
          </th>
          <th scope="col" className="num">
            <span className="gw-recent-th">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.7" />
                <path d="m8 12 2.5 2.5L16 9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Status
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        {recent.map((r) => (
          <tr
            key={r.id}
            className={
              nowSec - r.ts < 1 ? "gw-recent-row is-new" : "gw-recent-row"
            }
          >
            <td
              className="gw-recent-time"
              title={new Date(r.ts * 1000).toLocaleString("id-ID", {
                timeZone: "Asia/Jakarta",
              })}
            >
              {relTime(r.ts, nowSec)}
            </td>
            <td className="gw-recent-model">
              <span className="gw-recent-ico" aria-hidden="true">
                <ModelLogo id={r.model} logo={r.logo} />
              </span>
              <span className="gw-recent-name" title={r.name}>
                {r.name}
              </span>
            </td>
            <td className="num gw-recent-strong">
              {(r.totalTokens ?? 0).toLocaleString("id-ID")}
            </td>
            <td className="num">
              {(r.promptTokens ?? 0).toLocaleString("id-ID")}
            </td>
            <td className="num">
              {(r.completionTokens ?? 0).toLocaleString("id-ID")}
            </td>
            <td className="num">
              {typeof r.latencyMs === "number"
                ? `${(r.latencyMs / 1000).toLocaleString("id-ID", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })} detik`
                : "—"}
            </td>
            <td className="num gw-recent-status">
              {r.status ?? "—"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  <div className="gw-recent-foot">
    <span className="gw-ico-label">
      <Icon className="gw-ico" d={REFRESH} />
      Diperbarui{" "}
      {nowSec
        ? new Date(nowSec * 1000).toLocaleTimeString("id-ID", {
            timeZone: "Asia/Jakarta",
          })
        : "—"}
    </span>
    <span className="gw-ico-label">
      <Icon className="gw-ico" d={PULSE} />
      Rata-rata 24 jam:{" "}
      {(avgLatencyMs / 1000).toLocaleString("id-ID", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}{" "}
      detik
    </span>
  </div>
</div>
  );
}
