/**
 * Ilustrasi layanan: SVG garis, satu per layanan. Digambar (bukan foto) supaya
 * tetap tajam di semua ukuran, ringan, dan warnanya ikut token brand.
 * Palet: garis = brand-700, aksen = brand-500, alas = bg-2.
 */

type ArtProps = { index: number };

const COMMON = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/* 01 — Custom software: jendela aplikasi + ponsel */
function Software() {
  return (
    <g {...COMMON}>
      <rect x="18" y="30" width="196" height="118" rx="8" />
      <path d="M18 52h196" />
      <circle cx="32" cy="41" r="3" fill="currentColor" stroke="none" />
      <circle cx="44" cy="41" r="3" fill="currentColor" stroke="none" />
      <circle cx="56" cy="41" r="3" fill="currentColor" stroke="none" />
      <path d="M34 70h74M34 88h48M34 106h96M34 124h64" opacity=".55" />
      <rect x="132" y="66" width="62" height="50" rx="4" opacity=".55" />
      <rect x="222" y="62" width="72" height="106" rx="10" />
      <path d="M244 74h28" opacity=".7" />
      <path d="M234 92h48M234 108h34M234 124h44M234 140h26" opacity=".55" />
      <circle cx="258" cy="158" r="4" fill="currentColor" stroke="none" opacity=".7" />
    </g>
  );
}

/* 02 — AI & otomasi: tiga sumber menyatu jadi satu alur keluaran */
function AiAutomation() {
  return (
    <g {...COMMON}>
      <rect x="14" y="24" width="62" height="34" rx="6" opacity=".7" />
      <rect x="14" y="74" width="62" height="34" rx="6" opacity=".7" />
      <rect x="14" y="124" width="62" height="34" rx="6" opacity=".7" />
      <path d="M76 41c26 0 26 46 48 46M76 91h48M76 141c26 0 26-46 48-46" />
      <rect x="124" y="66" width="76" height="50" rx="10" />
      <path d="M162 74v6M162 102v6" opacity=".6" />
      <circle cx="150" cy="91" r="4" fill="currentColor" stroke="none" />
      <circle cx="174" cy="91" r="4" fill="currentColor" stroke="none" />
      <path d="M200 91h44" />
      <path d="M236 83l10 8-10 8" />
      <rect x="248" y="60" width="58" height="62" rx="8" opacity=".7" />
      <path d="M258 76h38M258 92h28M258 108h34" opacity=".6" />
    </g>
  );
}

/* 03 — AI gateway: satu gerbang, banyak model */
function AiGateway() {
  return (
    <g {...COMMON}>
      <path d="M160 26 196 48v44l-36 22-36-22V48z" />
      <path d="M160 60v34M146 74h28" opacity=".8" />
      <path d="M124 74H64M196 74h60M160 114v40" />
      <rect x="18" y="56" width="46" height="36" rx="6" opacity=".7" />
      <rect x="256" y="56" width="46" height="36" rx="6" opacity=".7" />
      <rect x="126" y="146" width="68" height="26" rx="6" opacity=".7" />
      <path d="M28 74h26M266 74h26M138 159h44" opacity=".6" />
      <circle cx="64" cy="74" r="4" fill="currentColor" stroke="none" />
      <circle cx="256" cy="74" r="4" fill="currentColor" stroke="none" />
    </g>
  );
}

/* 04 — Audit & keamanan: perisai + pemindaian */
function Security() {
  return (
    <g {...COMMON}>
      <path d="M160 24 214 46v44c0 30-24 50-54 62-30-12-54-32-54-62V46z" />
      <path d="M136 88l16 16 32-34" />
      <path d="M52 40h40M52 60h26M52 80h40M52 100h20" opacity=".45" />
      <path d="M228 40h40M242 60h26M228 80h40M246 100h22" opacity=".45" />
      <circle cx="160" cy="146" r="22" opacity=".5" />
      <path d="M160 134v12l8 6" opacity=".7" />
    </g>
  );
}

/* 05 — Konsultasi: peta jalan bertahap */
function Consult() {
  return (
    <g {...COMMON}>
      <path d="M22 148c46 0 52-38 92-38s46 22 74 22 20-56 20-56" strokeDasharray="5 7" opacity=".55" />
      <circle cx="52" cy="130" r="10" />
      <circle cx="114" cy="110" r="10" />
      <circle cx="188" cy="132" r="10" />
      <path d="M52 120V98M114 100V72M188 122v-24" opacity=".6" />
      <rect x="30" y="74" width="44" height="24" rx="5" opacity=".7" />
      <rect x="92" y="48" width="44" height="24" rx="5" opacity=".7" />
      <rect x="166" y="74" width="44" height="24" rx="5" opacity=".7" />
      <path d="M208 60l24-24M232 36h-12M232 36v12" />
    </g>
  );
}

/* 06 — Maintenance: rak server + detak */
function Maintenance() {
  return (
    <g {...COMMON}>
      <rect x="28" y="30" width="112" height="34" rx="6" />
      <rect x="28" y="76" width="112" height="34" rx="6" />
      <rect x="28" y="122" width="112" height="34" rx="6" />
      <path d="M44 47h40M44 93h40M44 139h40" opacity=".6" />
      <circle cx="120" cy="47" r="4" fill="currentColor" stroke="none" />
      <circle cx="120" cy="93" r="4" fill="currentColor" stroke="none" />
      <circle cx="120" cy="139" r="4" fill="currentColor" stroke="none" />
      <path d="M156 93h24l12-26 14 46 12-24h60" />
    </g>
  );
}

const ART = [Software, AiAutomation, AiGateway, Security, Consult, Maintenance];

export default function ServiceArt({ index }: ArtProps) {
  const Body = ART[index % ART.length];
  return (
    <svg
      className="svc-art-svg"
      viewBox="0 0 320 180"
      role="presentation"
      focusable="false"
      aria-hidden="true"
    >
      <Body />
    </svg>
  );
}
