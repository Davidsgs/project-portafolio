// One distinct ambient background per section, so scrolling changes scenery instead of
// repeating the same texture. All motion is transform/opacity (or tiny SVG strokes).
// Each root uses .section-fx, which fades its top/bottom edges into the next section.

/* Services: perspective grid floor drifting toward the viewer + light following the cursor */
export function GridFloor() {
  return (
    <div className="section-fx" aria-hidden="true">
      <div className="cursor-glow hidden md:block" />
      <div className="grid-floor">
        <div className="grid-floor-plane" />
      </div>
    </div>
  );
}

/* Urgency: slow conic halo + rings expanding outward like a ticking clock */
export function TimeRings() {
  return (
    <div className="section-fx" aria-hidden="true">
      <div className="halo" />
      <div className="time-rings">
        <span /><span /><span /><span />
      </div>
    </div>
  );
}

/* Contact: swaying vertical light curtains, aurora-borealis style */
export function LightCurtains() {
  return (
    <div className="section-fx" aria-hidden="true">
      <div className="curtains">
        <span /><span /><span /><span /><span />
      </div>
    </div>
  );
}

/* Portfolio: a diagonal beam sweeping behind the cards every few seconds */
export function BeamSweep() {
  return (
    <div className="section-fx" aria-hidden="true">
      <div className="absolute inset-x-0 top-[30%] h-[460px] bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(0,209,178,0.12),rgba(77,163,255,0.06)_45%,transparent_70%)]" />
      <div className="beam-sweep" />
    </div>
  );
}

/* About: circuit traces with pulses travelling along them */
const TRACES = [
  'M0 120 H260 V220 H520',
  'M1200 90 H930 V200 H700',
  'M0 420 H180 V340 H430 V300',
  'M1200 470 H1010 V380 H820',
  'M300 600 V500 H560 V430',
  'M900 0 V110 H1050',
];
const NODES: [number, number][] = [[520, 220], [700, 200], [430, 300], [820, 380], [560, 430], [1050, 110], [260, 120], [930, 90]];

export function CircuitLines() {
  return (
    <div className="section-fx" aria-hidden="true">
      <svg className="circuit" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
        {TRACES.map((d, i) => (
          <g key={i}>
            <path d={d} stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
            <path
              d={d}
              pathLength={1000}
              className="circuit-pulse"
              stroke={i % 2 ? '#00D1B2' : '#4DA3FF'}
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ animationDelay: `${i * -1.3}s`, animationDuration: `${5 + (i % 3)}s` }}
            />
          </g>
        ))}
        {NODES.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="#0B0F14" stroke="rgba(77,163,255,0.5)" />
        ))}
      </svg>
    </div>
  );
}

/* Team: a constellation of people-nodes, linked and twinkling */
const STARS: [number, number][] = [
  [80, 90], [230, 160], [180, 330], [360, 260], [470, 120], [610, 210],
  [560, 380], [760, 120], [840, 300], [980, 180], [1100, 330], [1020, 470], [700, 500], [320, 480],
];
const LINKS: [number, number][] = [[0, 1], [1, 3], [1, 2], [3, 4], [4, 5], [5, 3], [5, 6], [5, 7], [7, 8], [8, 9], [9, 10], [10, 11], [8, 12], [6, 12], [2, 13], [13, 6]];

// Stars are split into 3 overlay SVGs that twinkle as whole layers: opacity on an SVG *root*
// is composited, while opacity on individual <circle>s restyles on the main thread every frame.
const LAYERS = [0, 1, 2];

export function Constellation() {
  return (
    <div className="section-fx" aria-hidden="true">
      <div className="constellation">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice">
          {LINKS.map(([a, b], i) => (
            <line key={i} x1={STARS[a][0]} y1={STARS[a][1]} x2={STARS[b][0]} y2={STARS[b][1]} stroke="rgba(139,132,255,0.16)" strokeWidth="1" />
          ))}
        </svg>
        {LAYERS.map((layer) => (
          <svg
            key={layer}
            className="star-layer absolute inset-0 w-full h-full"
            style={{ animationDelay: `${layer * -1.7}s` }}
            viewBox="0 0 1200 600"
            preserveAspectRatio="xMidYMid slice"
          >
            {STARS.map(([x, y], i) => i % 3 === layer && (
              <circle key={i} cx={x} cy={y} r={i % 2 ? 2 : 3} fill={i % 4 ? '#B9B4FF' : '#00D1B2'} />
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}
