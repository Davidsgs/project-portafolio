'use client';

// Hero: a black grainy stage with the isotype in ink-white; its dot is made of particles that regroup into the
// logo's icon sequence once at load (and again on hover / tap). One line on each side of the mark.
// Order of appearance: the mark, the left line, the right line (both with the halftone wave), then the rest.

import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/types';
import { Rich } from '@/components/ui/Rich';
import { BARS, ICON, ISOTYPE_VIEWBOX } from '@/lib/isotype';
import { HalftoneReveal, reducedMotion } from '@/components/ui/Halftone';

const hash = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };

// The N bars (no dot) in the mark's own viewBox, as an image rather than inline SVG: an <img> is an LCP
// candidate and paints with the HTML, so the page's largest paint is the mark at load, not the timed lines
const BARS_SRC = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ISOTYPE_VIEWBOX}" preserveAspectRatio="xMidYMin meet"><g transform="${BARS.groupTransform}"><g transform="${BARS.transform}">${BARS.subpaths.map((d) => `<path d="${d}" fill="#E6EDF3"/>`).join('')}</g></g></svg>`
)}`;

/* ---------- The dot: particles that regroup into the logo's sequence (dot → bulb → gear → rocket → robot → wifi → dot) ---------- */
// Icon outlines on a 24-unit grid (Lucide, ISC), stroked and sampled into dots
const DOT_SHAPES: (string[] | null)[] = [
  null, // the plain dot
  ['M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5', 'M9 18h6', 'M10 22h4'],
  ['M11 10.27 7 3.34', 'm11 13.73-4 6.93', 'M12 22v-2', 'M12 2v2', 'M14 12h8', 'm17 20.66-1-1.73', 'm17 3.34-1 1.73', 'M2 12h2', 'm20.66 17-1.73-1', 'm20.66 7-1.73 1', 'm3.34 17 1.73-1', 'm3.34 7 1.73 1', 'M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0', 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0 -16 0'],
  ['M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5', 'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09', 'M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z', 'M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05'],
  ['M12 8V4H8', 'M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2z', 'M2 14h2', 'M20 14h2', 'M15 13v2', 'M9 13v2'],
  ['M12 20h.01', 'M2 8.82a15 15 0 0 1 20 0', 'M5 12.859a10 10 0 0 1 14 0', 'M8.5 16.429a5 5 0 0 1 7 0'],
];
const HOLD = 1.5; // seconds each shape stays during a cycle

function MorphDot({ replayRef }: { replayRef: React.RefObject<(() => void) | null> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const size = cv.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = cv.height = Math.round(size * dpr);
    const c = cv.getContext('2d')!;
    c.scale(dpr, dpr);
    const k = size / 124; // mark viewBox units → px (width-fitted, top-aligned like the SVG layers)
    const reduce = reducedMotion();
    const cx = (ICON.tx + 8) * k, cy = (ICON.ty + 14) * k, R = ICON.r * ICON.scale * k;
    const g2 = Math.max(3, size / 120);
    const BOX = R * 3.1;
    type P = { tx: number; ty: number; x: number; y: number; vx: number; vy: number; s: number; a: number; ta: number; delay: number };
    let dot: P[] = [];
    const t0 = performance.now();
    let raf = 0, cycle = -1, shape = 0, px = -9999, py = -9999;

    const sample = (paths: string[] | null) => {
      const n = Math.ceil(BOX), off = document.createElement('canvas'); off.width = off.height = n;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      if (!paths) { o.beginPath(); o.arc(n / 2, n / 2, R, 0, Math.PI * 2); o.fillStyle = '#fff'; o.fill(); }
      else {
        const sc = n / 26; o.translate(sc, sc); o.scale(sc, sc);
        o.lineWidth = 2.4; o.lineCap = 'round'; o.lineJoin = 'round'; o.strokeStyle = '#fff';
        for (const d of paths) o.stroke(new Path2D(d));
      }
      const data = o.getImageData(0, 0, n, n).data, pts: [number, number][] = [];
      for (let y = g2 / 2; y < n; y += g2) for (let x = g2 / 2; x < n; x += g2) if (data[(Math.round(y) * n + Math.round(x)) * 4 + 3] > 110) pts.push([cx - n / 2 + x, cy - n / 2 + y]);
      return pts.sort((p, q) => hash(p[0], p[1]) - hash(q[0], q[1]));
    };
    const shapes = DOT_SHAPES.map(sample);

    const setShape = (i: number) => {
      shape = i;
      const pts = shapes[i];
      dot.forEach((d, j) => {
        const [x, y] = pts[j % pts.length];
        d.tx = x; d.ty = y; d.ta = j < pts.length ? 1 : 0;
        if (i) { d.vx += (hash(j, i) - 0.5) * 9; d.vy += (hash(i, j) - 0.5) * 9; } // a burst, so it reads as a transformation
      });
    };

    const M = Math.max(...shapes.map((p) => p.length));
    dot = Array.from({ length: M }, (_, j) => ({ tx: cx, ty: cy, x: reduce ? cx : cx + (hash(j, 7) - 0.5) * 260, y: reduce ? cy : -30, vx: 0, vy: 0, s: g2 * 0.82, a: 0, ta: 1, delay: reduce ? 0 : 500 + hash(j, 3) * 250 }));
    setShape(0);

    const frame = (now: number) => {
      // One cycle after the entrance, then rest as the dot until a replay
      if (!reduce) {
        const tc = cycle < 0 ? (now - t0) / 1000 - 1.8 : (now - cycle) / 1000;
        const i = tc < 0 ? 0 : Math.floor(tc / HOLD) + 1;
        const want = i >= shapes.length ? 0 : i;
        if (want !== shape) setShape(want);
        if (cycle !== Infinity && i >= shapes.length) cycle = Infinity; // cycle done: rest as the dot
      }
      c.clearRect(0, 0, size, size);
      c.fillStyle = '#4DA3FF';
      let moving = false;
      for (const d of dot) {
        if (now - t0 < d.delay) { moving = true; continue; }
        let ax = (d.tx - d.x) * 0.07, ay = (d.ty - d.y) * 0.07;
        const dx = d.x - px, dy = d.y - py, dist = Math.hypot(dx, dy);
        if (dist < 60) { const f = (1 - dist / 60) * 5; ax += (dx / (dist || 1)) * f; ay += (dy / (dist || 1)) * f; }
        d.vx = (d.vx + ax) * 0.8; d.vy = (d.vy + ay) * 0.8;
        d.x += d.vx; d.y += d.vy; d.a += (d.ta - d.a) * 0.15;
        if (Math.abs(d.vx) + Math.abs(d.vy) > 0.03 || Math.abs(d.ta - d.a) > 0.01) moving = true;
        c.globalAlpha = d.a;
        c.fillRect(d.x - d.s / 2, d.y - d.s / 2, d.s, d.s);
      }
      c.globalAlpha = 1;
      const cycling = !reduce && cycle !== Infinity;
      raf = moving || cycling ? requestAnimationFrame(frame) : 0;
    };
    raf = requestAnimationFrame(frame);

    replayRef.current = () => {
      if (reduce || cycle !== Infinity) return; // only once the current cycle is over
      cycle = performance.now();
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      if (reduce) return;
      const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(frame);
    };
    window.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); replayRef.current = null; dot = []; };
  }, [replayRef]);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

/* ---------- The mark: the N in ink-white with the particle dot on top ---------- */
function Mark() {
  const replayRef = useRef<(() => void) | null>(null);
  return (
    <div
      className="hero-mark-in relative aspect-square w-[min(62vw,34svh)] md:w-[min(26vw,46svh)]"
      style={{ animationDelay: '.1s' }}
      onPointerEnter={() => replayRef.current?.()}
      onClick={() => replayRef.current?.()}
    >
      {/* Optical centering: the dot sticks out top-right, so the N bars sat ~4% left of the axis the label and
          buttons share. Shift the mark so the bars' center lands on that axis. */}
      <div className="absolute inset-0" style={{ translate: '4.4% 0' }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- inline data URI, nothing to optimize */}
        <img src={BARS_SRC} alt="" aria-hidden="true" draggable={false} fetchPriority="high" className="absolute inset-0 h-full w-full" />
        <MorphDot replayRef={replayRef} />
      </div>
    </div>
  );
}

export function HeroSection({ dict: h }: { dict: Dictionary['hero'] }) {
  const phrase = 'text-[clamp(22px,2.6vw,40px)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F2F6FA]';
  return (
    <section id="hero" className="relative z-[1] min-h-[680px] h-svh overflow-hidden">
      {/* Solid black stage over the aurora */}
      <div className="stage-black absolute inset-0" />
      {/* Studio backlight behind the mark (static): lifts the black so the grain reads, and fades out before the
          bottom edge so the hand-over to the first Services door stays seamless */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(230,237,243,0.16),rgba(77,163,255,0.07)_20%,transparent_44%)] max-md:bg-[radial-gradient(circle_at_50%_40%,rgba(230,237,243,0.22),rgba(77,163,255,0.1)_24%,transparent_56%)] [mask-image:linear-gradient(to_bottom,#000_65%,transparent)]" />

      {/* Phones: one centered column. Desktop: [line · mark · line] on one row, aligned to the mark's middle,
          then the label and buttons centered below; the whole block centered in the screen (equal top/bottom
          padding offsets the bar). Order of appearance: the mark, the left line, the right line, then the rest. */}
      <div className="hero-content relative mx-auto flex h-full max-w-[1240px] flex-col items-center justify-center gap-7 px-[clamp(20px,4vw,48px)] py-20 text-center md:grid md:grid-cols-[1fr_auto_1fr] md:content-center md:items-center md:gap-x-[clamp(24px,4vw,64px)] md:gap-y-0">
        <div className="order-1 md:col-start-2 md:row-start-1">
          <Mark />
        </div>
        <h1 className="t-label hero-rise order-2 text-[#E6EDF3]/85 md:col-span-3 md:row-start-2 md:mt-8" style={{ animationDelay: '2.1s' }}>
          <span className="sr-only">Noster Labs, </span>{h.eyebrow}
        </h1>
        <HalftoneReveal at={1.0} className="order-3 w-fit md:col-start-1 md:row-start-1 md:justify-self-center">
          <p className={phrase}><Rich text={h.left} tone="accent" /></p>
        </HalftoneReveal>
        <HalftoneReveal at={1.5} className="order-4 w-fit md:col-start-3 md:row-start-1 md:justify-self-center">
          <p className={phrase}><Rich text={h.right} tone="accent" /></p>
        </HalftoneReveal>
        <div className="hero-fade order-5 flex flex-wrap justify-center gap-3 md:col-span-3 md:row-start-3 md:mt-7" style={{ animationDelay: '2.3s' }}>
          <Buttons h={h} />
        </div>
      </div>

      <div className="grain grain-hi pointer-events-none absolute inset-0" aria-hidden="true" />
    </section>
  );
}

function Buttons({ h }: { h: Dictionary['hero'] }) {
  return (
    <>
      <a href="#contact" className="btn-prism h-11 px-6 text-[14px] tracking-[0.01em] no-underline">
        {h.cta1}
        <ArrowRight size={16} />
      </a>
      <a href="#portfolio" className="btn-glass glass-chip h-11 px-6 text-[14px] font-medium no-underline">{h.cta2}</a>
    </>
  );
}
