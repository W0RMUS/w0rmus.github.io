import { useEffect, useRef, useState } from 'react';
import './PowerMarketAnimation.css';

/*
 * Electricity flows from two producers through Elhub to three homes, while
 * dots carry metering data back from the homes to Elhub.
 */
const producerPaths = [
  'M52 60 C100 60 110 120 134 120',
  'M52 180 C100 180 110 120 134 120'
];
const homePaths = [
  'M186 120 C220 120 230 50 268 50',
  'M186 120 L268 120',
  'M186 120 C220 120 230 190 268 190'
];
const producers = [
  [40, 60],
  [40, 180]
];
const homes = [
  [280, 50],
  [280, 120],
  [280, 190]
];
const bolt = 'M-4 -9 L3 -9 L-1 -1 L5 -1 L-5 10 L-2 2 L-7 2 Z';
const house = 'M-8 2 L0 -6 L8 2 L8 9 L-8 9 Z';

export function PowerMarketAnimation({ hubLabel }: { hubLabel: string }) {
  const paths = [...producerPaths, ...homePaths];
  const ref = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(false);

  // The stroke animations repaint every frame, so they only run on screen.
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`pm-anim${visible ? '' : ' pm-anim--paused'}`}
      viewBox="0 0 320 240"
      role="img"
      aria-label={`Animation: electricity flows from producers through ${hubLabel} to homes, while metering data flows back to ${hubLabel}`}
    >
      {paths.map((d, i) => (
        <g key={d}>
          <path className="pm-line" d={d} />
          <path
            className="pm-flow"
            d={d}
            style={{ animationDelay: `-${i}s` }}
          />
        </g>
      ))}
      {paths.map((d, i) => (
        <circle
          key={d}
          className="pm-dot"
          r="3.5"
          style={{
            offsetPath: `path('${d}')`,
            animationDelay: `-${(i * 0.6).toFixed(1)}s`,
            animationDirection: i < producerPaths.length ? 'normal' : 'reverse'
          }}
        />
      ))}
      {producers.map(([x, y]) => (
        <g key={`p${y}`} transform={`translate(${x} ${y})`}>
          <circle className="pm-producer" r="16" />
          <path className="pm-glyph" d={bolt} />
        </g>
      ))}
      <g transform="translate(160 120)">
        <circle className="pm-hub pm-pulse" r="30" />
        <circle className="pm-hub" r="26" />
        <text
          className="pm-label"
          y="4"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
        >
          {hubLabel}
        </text>
      </g>
      {homes.map(([x, y]) => (
        <g key={`h${y}`} transform={`translate(${x} ${y})`}>
          <circle className="pm-home" r="14" />
          <path className="pm-glyph" d={house} />
        </g>
      ))}
      <text
        className="pm-label"
        x="40"
        y="225"
        textAnchor="middle"
        fontSize="11"
      >
        Production
      </text>
      <text
        className="pm-label"
        x="160"
        y="172"
        textAnchor="middle"
        fontSize="11"
      >
        Metering data
      </text>
      <text
        className="pm-label"
        x="280"
        y="228"
        textAnchor="middle"
        fontSize="11"
      >
        Homes
      </text>
    </svg>
  );
}
