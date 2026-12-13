import './RaceTrack.css';

export type RaceTrackTone = 'lilac' | 'indigo' | 'violet';

/* Geometry on a 400 × 240 grid: a stadium-shaped band of four lanes */
const WIDTH = 400;
const HEIGHT = 240;
const LANE = 16;
const LANES = 4;

/** A stadium (rectangle with half-circle ends) inset from the outer edge. */
function stadium(inset: number) {
  const x = inset;
  const y = inset;
  const w = WIDTH - inset * 2;
  const h = HEIGHT - inset * 2;
  const r = h / 2;
  return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`;
}

const band = stadium(0) + stadium(LANE * LANES);
const laneLines = Array.from({ length: LANES - 1 }, (_, i) =>
  stadium(LANE * (i + 1))
);
/* Finish line across the bottom straight */
const finishX = WIDTH * 0.62;

interface RaceTrackProps {
  tone: RaceTrackTone;
  className?: string;
}

/**
 * Decorative oval running track: lane lines, finish line, open infield.
 * The SVG sits in a div so the div can be animated: browsers run transform
 * animations of HTML boxes on the GPU, but not of an <svg> element.
 */
export function RaceTrack({ tone, className }: RaceTrackProps) {
  return (
    <div
      className={`race-track race-track--${tone}${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} focusable="false">
        <path className="race-track-surface" d={band} fillRule="evenodd" />
        {laneLines.map((d) => (
          <path key={d} className="race-track-line" d={d} />
        ))}
        <path
          className="race-track-finish"
          d={`M${finishX} ${HEIGHT - LANE * LANES}V${HEIGHT}`}
        />
      </svg>
    </div>
  );
}
