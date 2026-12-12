'use client';

import { useEffect, useId, useRef, useState } from 'react';

const GAP = 56; // space between words, as the old mr-14
const SPEED = 0.06; // px per ms

// Keywords running along an arch. Drifts on its own; dragging moves it and sets the direction it keeps.
export function CurvedMarquee({ words }: { words: string[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const measure = useRef<SVGTextElement>(null);
  const tp = useRef<SVGTextPathElement>(null);
  const [geo, setGeo] = useState<{ d: string; copies: number } | null>(null);
  const id = 'arc' + useId().replace(/[^\w-]/g, '');
  // Solid/outline alternate, so an odd list repeats twice to keep the loop seamless
  const base = words.length % 2 ? [...words, ...words] : words;

  useEffect(() => {
    const el = wrap.current!, m = measure.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seg = 0, off = 0, dir = -1, lastX = 0, dragging = false, inView = false, raf = 0, prev = 0;

    const write = () => {
      if (!seg) return;
      tp.current?.setAttribute('startOffset', String((((off % seg) + seg) % seg) - seg));
    };
    // 1 SVG unit = 1 CSS px, so the type keeps its clamp() size
    const layout = () => {
      const w = el.clientWidth, h = el.clientHeight, fs = parseFloat(getComputedStyle(m).fontSize);
      const n = base.join('').length;
      seg = m.getStartPositionOfChar(n).x - m.getStartPositionOfChar(0).x; // one copy, gaps included
      if (!seg) return;
      const ext = fs * 2, yE = h - fs * 0.3, yA = yE - w * 0.05;
      setGeo({
        d: `M${-ext},${yE} Q${w / 2},${2 * yA - yE} ${w + ext},${yE}`,
        copies: Math.ceil(((w + 2 * ext) * 1.15) / seg) + 2,
      });
      write();
    };

    const frame = (now: number) => {
      const dt = Math.min(64, now - prev); prev = now;
      if (!dragging) off += dir * SPEED * dt;
      write();
      raf = inView ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (!reduce && !raf && inView) { prev = performance.now(); raf = requestAnimationFrame(frame); } };

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true; lastX = e.clientX;
      el.setPointerCapture(e.pointerId); el.dataset.dragging = '';
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      off += dx; if (dx) dir = Math.sign(dx);
      write();
    };
    const up = () => { dragging = false; delete el.dataset.dragging; };

    const ro = new ResizeObserver(layout);
    ro.observe(el);
    document.fonts.ready.then(layout);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; wake(); }, { rootMargin: '100px 0px' });
    io.observe(el);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, [base.join('|')]); // eslint-disable-line react-hooks/exhaustive-deps

  const run = (copies: number) =>
    Array.from({ length: copies }, (_, k) =>
      base.map((w, j) => (
        <tspan key={`${k}-${j}`} dx={GAP} className={(k * base.length + j) % 2 ? 'fill-[#E6EDF3]/90' : 'marquee-outline'}>
          {w}
        </tspan>
      ))
    );
  const type = 'text-[clamp(32px,5vw,64px)] font-bold uppercase tracking-[-0.01em]';

  // touch-action: pan-y keeps vertical page scroll on phones; sideways drags steer the loop
  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="marquee-mask mt-24 h-[calc(clamp(32px,5vw,64px)*1.4+5vw)] cursor-grab touch-pan-y select-none data-[dragging]:cursor-grabbing"
    >
      <svg className="block h-full w-full overflow-visible">
        <path id={id} d={geo?.d ?? ''} fill="none" />
        <text ref={measure} className={type} visibility="hidden">{run(2)}</text>
        {geo && (
          <text className={type}>
            <textPath ref={tp} href={`#${id}`}>{run(geo.copies)}</textPath>
          </text>
        )}
      </svg>
    </div>
  );
}
