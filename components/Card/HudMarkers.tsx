/**
 * Four L-shaped 10×10 markers tucked into the corners of the card.
 * DESIGN.md §4 / §5 — line width 0.8px, --cyber-phosphor at 0.7 opacity.
 *
 * Each corner uses the same SVG path (top-left L) rotated to face inward.
 */
const SIZE = 10;
const STROKE = 0.8;

function CornerMarker({ rotate }: { rotate: 0 | 90 | 180 | 270 }) {
  return (
    <svg
      width={SIZE}
      height={SIZE}
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <path
        d={`M 0 ${SIZE / 2} V 0 H ${SIZE / 2}`}
        stroke="var(--cyber-phosphor)"
        strokeOpacity={0.7}
        strokeWidth={STROKE}
        fill="none"
      />
    </svg>
  );
}

export function HudMarkers() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute top-1 left-1">
        <CornerMarker rotate={0} />
      </div>
      <div className="absolute top-1 right-1">
        <CornerMarker rotate={90} />
      </div>
      <div className="absolute bottom-1 right-1">
        <CornerMarker rotate={180} />
      </div>
      <div className="absolute bottom-1 left-1">
        <CornerMarker rotate={270} />
      </div>
    </div>
  );
}
