/**
 * Static fallback for the Golden Connection.
 *
 * Shown when the visitor prefers reduced motion, is on a 2G or Save-Data
 * connection, or has no WebGL. The motif survives — the ribbon is still there,
 * still gold, still sweeping through the section — it simply does not animate
 * and costs nothing to draw.
 */

const PATHS: Record<string, string> = {
  sweep: "M -40 300 C 220 150, 470 90, 700 150 C 930 210, 1150 300, 1480 340",
  arc: "M -40 300 C 260 150, 560 90, 760 110 C 1020 136, 1240 230, 1480 310",
  descent: "M -40 70 C 240 160, 480 250, 720 290 C 960 330, 1200 370, 1480 430",
};

export default function GoldenRibbonFallback({
  shape = "sweep",
}: {
  shape?: string;
}) {
  const d = PATHS[shape] ?? PATHS.sweep;
  const id = `gold-${shape}`;

  return (
    <svg
      viewBox="0 0 1440 420"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-core`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8c6327" />
          <stop offset="22%" stopColor="#f4c36a" />
          <stop offset="46%" stopColor="#fff3d4" />
          <stop offset="68%" stopColor="#e0ad55" />
          <stop offset="100%" stopColor="#7d5620" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="44%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-glow`} x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="14" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft halo */}
      <path
        d={d}
        fill="none"
        stroke="#f4c36a"
        strokeOpacity="0.28"
        strokeWidth="16"
        strokeLinecap="round"
        filter={`url(#${id}-glow)`}
      />
      {/* Body */}
      <path
        d={d}
        fill="none"
        stroke={`url(#${id}-core)`}
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* Specular highlight along the upper edge */}
      <path
        d={d}
        fill="none"
        stroke={`url(#${id}-sheen)`}
        strokeWidth="2"
        strokeLinecap="round"
        transform="translate(0,-1.6)"
      />
    </svg>
  );
}
