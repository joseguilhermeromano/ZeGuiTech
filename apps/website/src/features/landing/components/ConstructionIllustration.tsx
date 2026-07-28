/**
 * Decorative illustration for the "under construction" card: a stylized
 * browser window (image + code placeholders) being assembled by a crane,
 * echoing the reference mockup without relying on a raster image asset —
 * every shape is drawn with design-system color tokens, so it stays correct
 * in both light and dark mode with no extra work.
 */
export function ConstructionIllustration() {
  return (
    <svg viewBox="0 0 480 360" role="presentation" aria-hidden="true" className="h-auto w-full">
      <rect x="20" y="20" width="440" height="320" rx="16" className="fill-muted" />

      <circle cx="52" cy="52" r="6" className="fill-border" />
      <circle cx="74" cy="52" r="6" className="fill-border" />
      <circle cx="96" cy="52" r="6" className="fill-border" />

      <rect
        x="40"
        y="80"
        width="190"
        height="220"
        rx="10"
        className="fill-background stroke-border"
        strokeWidth={2}
      />
      <path
        d="M56 250 100 190 130 220 165 170 214 250Z"
        className="fill-primary/15 stroke-primary/50"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <circle cx="80" cy="160" r="12" className="fill-primary/40" />

      <rect
        x="250"
        y="80"
        width="190"
        height="220"
        rx="10"
        className="fill-background stroke-border"
        strokeWidth={2}
      />
      <text
        x="345"
        y="205"
        textAnchor="middle"
        className="fill-primary font-mono text-6xl font-semibold"
      >
        {'</>'}
      </text>

      <g className="stroke-foreground/60" strokeWidth={3} fill="none" strokeLinecap="round">
        <line x1="392" y1="300" x2="392" y2="40" />
        <line x1="392" y1="40" x2="460" y2="40" />
        <line x1="392" y1="70" x2="460" y2="40" />
        <line x1="428" y1="40" x2="428" y2="70" />
      </g>
      <circle cx="428" cy="70" r="6" className="fill-primary" />

      <polygon points="46,300 66,258 86,300" className="fill-primary/80" />
      <rect x="40" y="298" width="52" height="10" rx="2" className="fill-primary" />
    </svg>
  );
}
