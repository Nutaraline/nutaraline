import { MODEL_LOGOS, resolveModelLogo } from "@/lib/model-icons";

/** Ikon model berdasarkan field `logo` dari API (fallback: hexagon). */
export default function ModelLogo({
  id,
  logo,
}: {
  id?: string;
  logo?: string;
}) {
  const key = resolveModelLogo(id, logo);
  const shape = key ? MODEL_LOGOS[key] : undefined;

  if (shape) {
    return (
      <svg viewBox={shape.viewBox} aria-hidden="true" focusable="false">
        {shape.paths.map((d, i) => (
          <path key={i} d={d} fill="currentColor" fillRule="evenodd" />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}
