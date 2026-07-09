const patterns: Record<string, (accent: string) => React.ReactNode> = {
  instadriver: (accent) => (
    <svg viewBox="0 0 400 300" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id="ig-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ig-fade)" />
      <path
        d="M-20 240 C 80 240, 90 120, 180 120 S 280 40, 420 40"
        stroke={accent}
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeDasharray="6 8"
      />
      <path
        d="M-20 280 C 100 280, 120 180, 220 180 S 320 90, 420 90"
        stroke={accent}
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      {[
        [40, 220],
        [180, 120],
        [300, 60],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="14" fill={accent} fillOpacity="0.15" />
          <circle cx={cx} cy={cy} r="5" fill={accent} />
        </g>
      ))}
    </svg>
  ),
  wordweave: (accent) => (
    <svg viewBox="0 0 400 300" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id="ww-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.3" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#ww-fade)" />
      {[70, 110, 150, 190, 230].map((y, i) => (
        <path
          key={y}
          d={`M20 ${y} C 100 ${y - 20 + (i % 2) * 40}, 300 ${y + 20 - (i % 2) * 40}, 380 ${y}`}
          stroke={accent}
          strokeOpacity={0.15 + i * 0.08}
          strokeWidth="2"
        />
      ))}
      <rect x="20" y="252" width="120" height="8" rx="4" fill={accent} fillOpacity="0.5" />
      <rect x="150" y="252" width="70" height="8" rx="4" fill={accent} fillOpacity="0.25" />
    </svg>
  ),
  fuelkenya: (accent) => (
    <svg viewBox="0 0 400 300" className="h-full w-full" fill="none">
      <defs>
        <linearGradient id="fk-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.3" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#fk-fade)" />
      {[60, 110, 160, 210, 260, 310, 360].map((x, i) => (
        <rect
          key={x}
          x={x}
          y={220 - ((i * 37) % 140)}
          width="24"
          height={((i * 37) % 140) + 20}
          rx="4"
          fill={accent}
          fillOpacity={i === 3 ? 0.9 : 0.25}
        />
      ))}
      <path
        d="M40 180 L100 140 L160 160 L220 90 L280 110 L340 60"
        stroke={accent}
        strokeWidth="2"
        strokeOpacity="0.7"
      />
    </svg>
  ),
};

export function ProjectVisual({
  slug,
  accent,
}: {
  slug: string;
  accent: string;
}) {
  const render = patterns[slug];
  return (
    <div
      className="relative flex h-full min-h-[220px] items-center justify-center overflow-hidden rounded-xl border border-border-strong bg-background"
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      {render?.(accent)}
    </div>
  );
}
