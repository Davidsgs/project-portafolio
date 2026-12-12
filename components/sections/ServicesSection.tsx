'use client';

// Services: "Puertas". The section is a full-screen stage; each group (Construir, Automatizar, Acompañar) is a
// door with its name split along a seam of light, which opens onto a scene with that group's three services.
// Assisted navigation: one step per scroll gesture, input held while each step animates (see useDoorSteps).

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/types';
import { Rich } from '@/components/ui/Rich';
import { MarkerText } from '@/components/ui/MarkerText';
import { reducedMotion } from '@/components/ui/Halftone';

type S = Dictionary['services'];
type Item = S['groups'][number]['items'][number] & { gi: number; color: string; group: string; n: number };
const flat = (s: S): Item[] => s.groups.flatMap((g, gi) => g.items.map((it, k) => ({ ...it, gi, color: g.color, group: g.label, n: gi * 3 + k })));
const cap = (w: string) => w.charAt(0) + w.slice(1).toLowerCase();
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const hash = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
// Lucide outlines (ISC) of the nine service icons, 24-unit grid
const ICON_PATHS: Record<string, string[]> = {
  'drafting-compass': ["m12.99 6.74 1.93 3.44", "M19.136 12a10 10 0 0 1-14.271 0", "m21 21-2.16-3.84", "m3 21 8.02-14.26", "M10 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"],
  'code-2': ["m16 18 6-6-6-6", "m8 6-6 6 6 6"],
  'sparkles': ["M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z", "M20 2v4", "M22 4h-4", "M2 20a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"],
  'bot': ["M12 8V4H8", "M6 8h12a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-8a2 2 0 0 1 2 -2z", "M2 14h2", "M20 14h2", "M15 13v2", "M9 13v2"],
  'monitor-cog': ["M12 17v4", "m14.305 7.53.923-.382", "m15.228 4.852-.923-.383", "m16.852 3.228-.383-.924", "m16.852 8.772-.383.923", "m19.148 3.228.383-.924", "m19.53 9.696-.382-.924", "m20.772 4.852.924-.383", "m20.772 7.148.924.383", "M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7", "M8 21h8", "M15 6a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"],
  'chart-line': ["M3 3v16a2 2 0 0 0 2 2h16", "m19 9-5 5-4-4-3 3"],
  'handshake': ["m11 17 2 2a1 1 0 1 0 3-3", "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4", "m21 3 1 11h-2", "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3", "M3 4h8"],
  'refresh-cw': ["M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", "M21 3v5h-5", "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", "M8 16H3v5"],
  'shield-check': ["M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z", "m9 12 2 2 4-4"],
};

function Icon({ name, size = 22, color, stroke = 2 }: { name: string; size?: number; color: string; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {(ICON_PATHS[name] ?? []).map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

// Scroll progress of an element (0 → 1), as React state so SVG/markup can follow it
const ease = (t: number) => t * t * (3 - 2 * t);
// Font size that makes the word fill ~90% of the width (Poppins bold ≈ 0.6em per glyph), capped by height
const fit = (w: string) => `min(${(90 / (w.length * 0.6)).toFixed(2)}vw, 30svh)`;

function Door({ g, n, offset, intro }: { g: S['groups'][number]; n: number; offset: number; intro?: { title: string; body: string } }) {
  const word = <span className="block whitespace-nowrap text-center font-bold leading-none tracking-[-0.05em] text-[#F2F6FA]" style={{ fontSize: fit(g.label) }}>{cap(g.label)}</span>;
  const leaf = 'stage-black absolute inset-x-0 z-20 h-1/2 overflow-hidden';
  const seam = { background: g.color, boxShadow: `0 0 18px ${g.color}, 0 0 60px ${g.color}88` };
  // A band of halftone dots glinting along the seam (brand texture)
  const dots = { backgroundImage: `radial-gradient(${g.color} 1.2px, transparent 1.6px)`, backgroundSize: '9px 9px', opacity: 0.5 };
  return (
    <>
      <div className={`${leaf} top-0`} style={{ transform: `translateY(${-offset * 100}%)` }}>
        <div className="grain grain-hi absolute inset-0" />
        {/* The section title rides on the first door (decorative copy: the real h2 is in the section) */}
        {intro && (
          <div aria-hidden="true" className="absolute inset-x-[clamp(20px,4vw,48px)] bottom-[calc(15svh+2vw+3.5rem)] flex flex-col items-center gap-4 text-center">
            <p className="t-h2 max-w-[1000px]"><Rich text={intro.title} tone="accent" /></p>
            <p className="t-lead max-w-[600px]"><Rich text={intro.body} /></p>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 translate-y-1/2">{word}</div>
        <div className="absolute inset-x-0 bottom-0 h-10 [mask-image:linear-gradient(to_top,#000,transparent)]" style={dots} />
        <div className="absolute inset-x-[clamp(20px,4vw,48px)] bottom-[calc(15svh+2vw)] flex justify-between font-space-grotesk text-[12px] font-bold uppercase tracking-[0.2em] text-[#E6EDF3]/70">
          <span style={{ color: g.color }}>{String(n + 1).padStart(2, '0')} / 03</span>
          <span className="hidden md:inline">{g.title}</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[2px]" style={seam} />
      </div>
      <div className={`${leaf} bottom-0`} style={{ transform: `translateY(${offset * 100}%)` }}>
        <div className="grain grain-hi absolute inset-0" />
        <div className="absolute inset-x-0 top-0 -translate-y-1/2">{word}</div>
        <div className="absolute inset-x-0 top-0 h-10 [mask-image:linear-gradient(to_bottom,#000,transparent)]" style={dots} />
        <p className="absolute inset-x-[clamp(20px,4vw,48px)] top-[calc(15svh+2vw)] text-center text-[15px] text-[#E6EDF3]/70 md:hidden">{g.title}</p>
        <div className="absolute inset-x-0 top-0 h-[2px]" style={seam} />
      </div>
    </>
  );
}

/* Assisted (stepped) navigation for the doors. While the stage is pinned, each scroll gesture (wheel, swipe,
   arrow/PageDown/Space) moves exactly one step and plays that step's animation on its own clock; input is held
   while it plays, and trackpad/wheel inertia after it is ignored until the gesture ends, so titles and text get
   read. Steps: door k closed (2k) → door k open with its services (2k + 1). At the first step going up and the
   last going down the page scrolls normally again. Scrollbar drags / anchor jumps resync from the scroll position.
   Phones work like the urgency story: native scroll is off over the pinned stage, each swipe (vertical or
   horizontal) is one step, and a swipe past either end glides out of the section; momentum that stops between two steps settles on the nearest.
   Reduced motion: no stepping, the scene just follows the scroll. */
const STEPS = 6;
const stepQ = (i: number) => (Math.floor(i / 2) + (i % 2 ? 0.75 : 0)) / 3; // scene progress shown at step i
const isPhone = () => matchMedia('(max-width: 767px)').matches;
const posToQ = (pos: number) => { const p = Math.min(STEPS - 1, Math.max(0, pos)), i = Math.floor(p), f = p - i; return stepQ(i) + (stepQ(Math.min(STEPS - 1, i + 1)) - stepQ(i)) * f; };

function useDoorSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0);
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const track = ref.current!, stage = stageRef.current!;
    const reduce = reducedMotion();
    let cur = 0, shown = 0, animating = false, raf = 0, ours = false;
    let quietSince = 0, lastInput = 0, wasPinned = false, touchY = 0, touchUsed = false, swipeX = 0, swipeY = 0, prevY = scrollY;
    let settle: ReturnType<typeof setTimeout> | undefined;
    // Measured against the stage (lvh), not innerHeight: with the URL bar showing, innerHeight is shorter and the
    // last step would sit past the sticky range, lifting the stage by the bar's height
    const geo = () => { const r = track.getBoundingClientRect(), h = stage.offsetHeight; return { top: r.top + scrollY, len: r.height - h, pinned: r.top <= 1 && r.bottom >= h - 1 }; };
    const yOf = (i: number) => { const g = geo(); return g.top + (g.len * i) / (STEPS - 1); };
    const fromScroll = () => { const g = geo(); return Math.min(STEPS - 1, Math.max(0, ((scrollY - g.top) / g.len) * (STEPS - 1))); };
    const jump = (y: number) => { ours = true; scrollTo({ top: y, behavior: 'instant' }); requestAnimationFrame(() => { ours = false; }); };

    const go = (to: number) => {
      const from = shown, dur = Math.abs(to - from) * (to > from ? (Math.floor(from) % 2 ? 550 : 900) : 550);
      animating = true; cur = to; jump(yOf(to));
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / dur);
        shown = from + (to - from) * k; setPos(shown);
        if (k < 1) raf = requestAnimationFrame(tick);
        else { animating = false; quietSince = performance.now(); }
      };
      raf = requestAnimationFrame(tick);
    };
    // Returns true when the input was consumed by the stepper
    const step = (dir: number, fresh: boolean) => {
      const g = geo();
      if (!g.pinned) { wasPinned = false; return false; }
      if (!wasPinned) { wasPinned = true; cur = Math.round(fromScroll()); shown = cur; setPos(cur); jump(yOf(cur)); quietSince = performance.now(); return true; }
      const next = cur + dir;
      if (next < 0 || next > STEPS - 1) { if (!animating) { wasPinned = false; return false; } return true; } // release at the ends
      if (animating) return true;
      // ignore inertia: wait for a pause in input (gesture ended) or 1.2 s after the last animation
      if (!fresh && performance.now() - quietSince < 1200) return true;
      go(next);
      return true;
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2) return;
      const now = performance.now(), fresh = now - lastInput > 220; lastInput = now;
      if (step(Math.sign(e.deltaY), fresh)) e.preventDefault();
    };
    // Tablets and other wide touch screens: step mid-gesture (phones use the stage swipe below)
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0].clientY; touchUsed = false; };
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchY - e.touches[0].clientY;
      if (isPhone() || !geo().pinned) return;
      if (touchUsed) { e.preventDefault(); return; }
      if (Math.abs(dy) < 28) { e.preventDefault(); return; }
      if (step(Math.sign(dy), true)) { e.preventDefault(); touchUsed = true; }
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, select, [contenteditable]')) return;
      const dir = ['ArrowDown', 'PageDown', ' '].includes(e.key) && !e.shiftKey ? 1 : ['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey) ? -1 : 0;
      if (dir) lastInput = performance.now();
      if (dir && step(dir, true)) e.preventDefault();
    };
    // Phones: one step per swipe, vertical (up = next) or horizontal (left = next) like the urgency story;
    // past the last step, or above the first with a vertical swipe, glide out of the section
    const onSwipeStart = (e: TouchEvent) => { swipeX = e.touches[0].clientX; swipeY = e.touches[0].clientY; };
    const onSwipeEnd = (e: TouchEvent) => {
      if (!isPhone()) return;
      const dx = swipeX - e.changedTouches[0].clientX, dy = swipeY - e.changedTouches[0].clientY;
      const across = Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5;
      if (!across && Math.abs(dy) < 40) return;
      const dir = Math.sign(across ? dx : dy);
      if (step(dir, true) || (across && dir < 0)) return;
      const g = geo();
      if (g.pinned) scrollTo({ top: dir > 0 ? g.top + g.len + innerHeight * 0.5 : g.top - innerHeight * 0.6, behavior: 'smooth' });
    };
    const onScroll = () => {
      const down = scrollY >= prevY; prevY = scrollY;
      setPinned(geo().pinned);
      if (ours || animating) return;
      const g = geo();
      if (!g.pinned) wasPinned = false;
      const p = fromScroll();
      // A wheel/key scroll that started before the pin overshoots into the stage mid-step (half-open door that
      // snaps shut on the next tick): land on the step on the side it came from. Nav-link smooth scrolls pass through.
      if (!reduce && !isPhone() && g.pinned && !wasPinned && Math.abs(p - Math.round(p)) > 0.01 && performance.now() - lastInput < 500) {
        wasPinned = true; cur = down ? Math.floor(p) : Math.ceil(p); shown = cur; setPos(cur);
        jump(yOf(cur)); quietSince = performance.now();
        return;
      }
      shown = p; setPos(p);
      if (reduce) { cur = Math.round(p); return; }
      if (!isPhone()) return;
      // Momentum that ends between two steps settles on the nearest one
      clearTimeout(settle);
      settle = setTimeout(() => {
        if (animating || !geo().pinned) return;
        const q = fromScroll(), r = Math.round(q);
        wasPinned = true;
        if (Math.abs(q - r) > 0.02) go(r); else cur = r;
      }, 140);
    };
    addEventListener('scroll', onScroll, { passive: true });
    if (!reduce) {
      addEventListener('wheel', onWheel, { passive: false });
      addEventListener('touchstart', onTouchStart, { passive: true });
      addEventListener('touchmove', onTouchMove, { passive: false });
      addEventListener('keydown', onKey);
      stage.addEventListener('touchstart', onSwipeStart, { passive: true });
      stage.addEventListener('touchend', onSwipeEnd, { passive: true });
    }
    onScroll();
    return () => {
      cancelAnimationFrame(raf); clearTimeout(settle);
      stage.removeEventListener('touchstart', onSwipeStart); stage.removeEventListener('touchend', onSwipeEnd);
      removeEventListener('scroll', onScroll); removeEventListener('wheel', onWheel);
      removeEventListener('touchstart', onTouchStart); removeEventListener('touchmove', onTouchMove); removeEventListener('keydown', onKey);
    };
  }, []);
  return { ref, stageRef, pinned, q: posToQ(pos), pos };
}

export function ServicesSection({ dict: s }: { dict: S }) {
  const items = flat(s);
  const { ref, stageRef, pinned, q, pos } = useDoorSteps();
  const k = Math.min(2, Math.floor(q * 3 + 1e-6)), local = q * 3 - k, g = s.groups[k];
  const open = ease(clamp01((local - 0.04) / 0.3));
  const closing = k < 2 ? ease(clamp01((local - 0.82) / 0.18)) : 0;
  return (
    // No top padding: the first door is black like the hero, so the hero hands over without a seam
    <section id="services" className="relative z-10">
      <h2 className="sr-only"><Rich text={s.title} /></h2>
      {/* Full-bleed stage: edge to edge, one screen tall */}
      <div ref={ref} className="relative h-[500svh]">
        {/* Large-viewport tall, so no strip shows under it when the mobile URL bar hides; the bottom padding
            and the dots' offset (lvh - dvh) follow the bar, so the content stays centered in what's visible */}
        <div ref={stageRef} className={`sticky top-0 h-lvh w-full overflow-hidden bg-[#0B0F14] ${pinned ? 'max-md:motion-safe:touch-none' : ''}`}>
          <div className="absolute inset-0" style={{ transform: `scale(${1.1 - open * 0.1})` }}>
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, #0B0F14, transparent 30%), radial-gradient(ellipse 75% 65% at 60% 55%, ${g.color}38, transparent 70%), radial-gradient(ellipse 50% 50% at 10% 90%, ${g.color}1f, transparent 70%), #0B0F14` }} />
            <div aria-hidden="true" className="absolute right-[3vw] top-[8svh] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(230,237,243,0.14)]" style={{ fontSize: 'min(34vw,60svh)', transform: `translateY(${(1 - open) * 8}svh)` }}>{String(k + 1).padStart(2, '0')}</div>
            <div className="relative z-10 mx-auto flex h-full max-w-[1240px] flex-col justify-center px-[clamp(20px,4vw,48px)] pb-[calc(100lvh-100dvh)] pt-24 md:pt-16">
              <p className="t-label" style={{ color: g.color, opacity: open }}>{cap(g.label)} · {g.title}</p>
              {items.filter((it) => it.gi === k).map((it, j) => {
                const e = ease(clamp01((local - 0.3 - j * 0.1) / 0.22));
                return (
                  <div key={it.title} className="relative grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 py-[3svh] md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.1fr)] md:gap-x-10">
                    <span className="absolute inset-x-0 top-0 h-px origin-left bg-white/12" style={{ transform: `scaleX(${e})` }} />
                    <span style={{ opacity: e }}><Icon name={it.icon} size={36} color={g.color} stroke={1.6} /></span>
                    {/* Padding (offset by negative margin) keeps descenders like the "g" inside the clip */}
                    <h3 className="-my-[0.12em] py-[0.12em] text-[clamp(24px,3.4vw,48px)] font-bold leading-[1.05] tracking-[-0.03em] text-[#F2F6FA]" style={{ clipPath: `inset(0 0 ${(1 - e) * 100}% 0)`, transform: `translateY(${(1 - e) * 0.5}em)` }}>{it.title}</h3>
                    <p className="t-body col-span-2 md:col-span-1" style={{ opacity: e }}><MarkerText text={it.desc} color={g.color} on={e > 0.9} /></p>
                  </div>
                );
              })}
            </div>
          </div>
          <div aria-hidden="true" className="grain grain-hi pointer-events-none absolute inset-0 z-10" />
          {open < 1 && <Door g={g} n={k} offset={open} intro={k === 0 ? { title: s.title, body: s.body } : undefined} />}
          {/* Step indicator + hint: the section moves one step per scroll gesture */}
          <div className="absolute bottom-[calc(4svh+100lvh-100dvh)] right-[clamp(20px,4vw,48px)] z-30 flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: STEPS }, (_, i) => <span key={i} className="h-1.5 rounded-full transition-all duration-300" style={{ width: Math.round(pos) === i ? 18 : 6, background: Math.round(pos) === i ? g.color : 'rgba(230,237,243,0.3)' }} />)}
          </div>
          {closing > 0 && <Door g={s.groups[k + 1]} n={k + 1} offset={1 - closing} />}
        </div>
        {/* Exit: the stage's bottom edge is flat #0B0F14 (see the scene background); this fades it into the next scene */}
        {/* Its grain fades with it, handing over to the page grain underneath (no brightness step at the edge) */}
        {/* Eased stops and a long run so the end of the fade doesn't read as a band over the urgency light */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-[55svh] bg-[linear-gradient(to_bottom,#0B0F14,rgba(11,15,20,0.85)_25%,rgba(11,15,20,0.45)_60%,transparent)]">
          <div className="grain grain-hi absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
        </div>
      </div>
    </section>
  );
}
