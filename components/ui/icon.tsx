import type { SVGProps } from "react";

type IconProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  /** Path SVG (`d`) untuk ikon satu-lintasan. */
  d?: string;
  /** Beberapa path sekaligus, bila ikon butuh lebih dari satu. */
  paths?: string[];
  /** Tebal garis default 1.7 (standar ikon project). */
  strokeWidth?: number;
};

/** Ikon garis standar project (24×24, stroke currentColor, dekoratif). */
export function Icon({
  d,
  paths,
  className,
  strokeWidth = 1.7,
  ...rest
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {d && (
        <path
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {paths?.map((p) => (
        <path
          key={p}
          d={p}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
