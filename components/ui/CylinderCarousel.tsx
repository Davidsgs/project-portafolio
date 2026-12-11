'use client';

// Portfolio "Cylinder Carousel": the projects sit on the inside of a cylinder seen in 3D (CSS perspective +
// preserve-3d), so the side cards curve toward the viewer. It turns with the page scroll (no pinning) and keeps
// drifting slowly while you stay still; drag (pointer or touch) spins it with inertia. Buttons and markers give a
// non-drag way to move. Each frame writes one transform on the ring through a ref (no React render per frame);
// React state only changes when the front project changes. Copies fill the rest of the ring: they are clickable
// but hidden from assistive tech and out of the tab order.

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Dictionary } from '@/types';
import { Rich } from '@/components/ui/Rich';
import { HalftoneReveal, PALETTES, reducedMotion } from '@/components/ui/Halftone';
import { cn } from '@/lib/utils';

type P = Dictionary['portfolio'];
type Item = P['items'][number];

const REPS = 3; // copies of the items around the ring
const DEG = 180 / Math.PI;
const norm = (a: number) => ((a % 360) + 540) % 360 - 180; // → (-180, 180]
const fill = (t: string, v: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(v[k]));
const pad = (k: number) => String(k).padStart(2, '0');
const arrow = 'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-[color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] [touch-action:manipulation] hover:text-[#F2F6FA] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#4DA3FF]';

function Card({ item, t, copy, delay }: { item: Item; t: P['carousel']; copy: boolean; delay: number }) {
  const live = !!item.link && !item.placeholder;
  const body = (
    <>
      <div className="relative aspect-4/3 overflow-hidden rounded-[16px] bg-[#0D1118] ring-1 ring-white/10">
        <Image src={item.img} alt="" fill draggable={false} sizes="(min-width: 768px) 420px, 60vw"
          className={cn('object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]', live && 'md:group-hover:scale-105', item.placeholder && 'opacity-40 grayscale')} />
        {item.placeholder && (
          <span className="glass-chip t-label absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-[#E6EDF3]">{t.soon}</span>
        )}
        {live && (
          <span className="glass-chip absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-[#E6EDF3] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:group-hover:rotate-45"><ArrowUpRight size={17} /></span>
        )}
      </div>
      <div className="px-1 pt-4">
        <span className="t-label block text-[#00D1B2]">{item.cat}</span>
        <h3 className="mt-1.5 text-[19px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#F2F6FA]">{item.title}</h3>
        <p className="t-body mt-1.5 line-clamp-2 text-[14.5px]"><Rich text={item.desc} /></p>
      </div>
    </>
  );
  return (
    <HalftoneReveal colors={PALETTES.teal} delay={delay} radius={16}>
      {live ? (
        <a href={item.link} target="_blank" rel="noopener noreferrer" draggable={false} tabIndex={copy ? -1 : undefined}
          aria-label={copy ? undefined : `${item.title} (${t.newTab})`}
          className="group block cursor-pointer rounded-[18px] no-underline outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#4DA3FF]">{body}</a>
      ) : (
        <div>{body}</div>
      )}
    </HalftoneReveal>
  );
}

export function CylinderCarousel({ items, t }: { items: Item[]; t: P['carousel'] }) {
  const n = items.length, N = n * REPS, step = 360 / N;
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const [geo, setGeo] = useState({ W: 360, R: 900, P: 1200 });
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState('');
  // Imperative handles for the buttons (set inside the effect, where the motion state lives)
  const api = useRef({ go: (d: number) => { void d; }, to: (i: number) => { void i; } });

  useEffect(() => {
    const fit = () => {
      const vw = innerWidth, small = vw < 768, gap = small ? 16 : 24;
      const W = Math.round(small ? vw * 0.58 : Math.min(420, Math.max(260, vw * 0.27)));
      const R = (W + gap) / (2 * Math.tan(Math.PI / N));
      setGeo({ W, R, P: R * 1.25 });
    };
    fit();
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, [N]);

  useEffect(() => {
    const el = stage.current!, rg = ring.current!;
    const { R } = geo;
    const reduce = reducedMotion();
    let rot = 0, vel = 0, target: number | null = null, dragging = false, moved = false, hovering = false, focused = false;
    let startX = 0, lastX = 0, lastT = 0, inView = false, raf = 0, prev = performance.now(), front = -1, announce = false;
    const hidden: boolean[] = [];

    // Page scroll turns the ring two cards each way while the section crosses the screen
    const scrollOff = () => {
      if (reduce) return 0;
      const r = el.getBoundingClientRect(), p = (innerHeight - r.top) / (innerHeight + r.height);
      return (p - 0.5) * step * 4;
    };
    const write = () => {
      const a = rot + scrollOff();
      rg.style.transform = `translateZ(${R}px) rotateY(${a}deg)`;
      for (let i = 0; i < N; i++) {
        const h = Math.abs(norm(i * step - a)) > 72; // past the sides: behind the viewer
        if (h !== hidden[i] && cards.current[i]) { cards.current[i]!.style.visibility = h ? 'hidden' : ''; hidden[i] = h; }
      }
      const f = ((Math.round(a / step) % N) + N) % N % n;
      if (f !== front) { front = f; setActive(f); }
    };
    const settle = () => { if (announce) { announce = false; setStatus(fill(t.status, { n: front + 1, total: n, title: items[front].title })); } };
    const nearest = (k: number) => k * step + 360 * Math.round((rot - k * step) / 360);

    const frame = (now: number) => {
      const dt = Math.min(64, now - prev); prev = now;
      if (!dragging) {
        if (target !== null) {
          rot += (target - rot) * (reduce ? 1 : 1 - Math.exp(-dt / 110));
          if (Math.abs(target - rot) < 0.02) { rot = target; target = null; settle(); }
        } else if (Math.abs(vel) > 0.002) {
          rot += vel * dt; vel *= Math.exp(-dt / 380);
          if (Math.abs(vel) <= 0.002) { vel = 0; settle(); }
        } else if (!reduce && !hovering && !focused) {
          rot += 0.0032 * dt; // idle drift
        }
      }
      write();
      raf = inView ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => { if (!raf && inView) { prev = performance.now(); raf = requestAnimationFrame(frame); } };

    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) wake(); }, { rootMargin: '100px 0px' });
    io.observe(el);

    // Drag: starts after 4px so a tap still opens the project; touch keeps vertical page scroll (touch-action: pan-y)
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      startX = lastX = e.clientX; lastT = performance.now(); moved = false; dragging = false; vel = 0; target = null;
      el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) {
        if (Math.abs(e.clientX - startX) < 4) return;
        dragging = moved = true; el.setPointerCapture(e.pointerId); el.dataset.dragging = '';
      }
      const now = performance.now(), d = -((e.clientX - lastX) / R) * DEG;
      rot += d; vel = 0.8 * (d / Math.max(1, now - lastT)) + 0.2 * vel; lastX = e.clientX; lastT = now;
      wake();
    };
    const up = () => {
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      if (!dragging) return;
      dragging = false; delete el.dataset.dragging; announce = true;
      if (reduce || performance.now() - lastT > 80) vel = 0; // held still before letting go
      if (!vel) settle();
    };
    // A drag must not open the link under the pointer
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); } moved = false; };
    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hovering = true; };
    const leave = () => { hovering = false; };
    // Tabbing to a project brings it to the front
    const focusin = (e: FocusEvent) => {
      focused = true;
      const i = cards.current.findIndex((c) => c?.contains(e.target as Node));
      if (i >= 0) { target = nearest(i); announce = true; wake(); }
    };
    const focusout = () => { focused = false; };

    api.current = {
      go: (d) => { target = (target ?? Math.round(rot / step) * step) + d * step; vel = 0; announce = true; wake(); },
      // Shortest way round to the nearest copy of item i
      to: (i) => { const cur = Math.round(rot / step), h = Math.floor(n / 2); const delta = ((((i - (((cur % n) + n) % n)) % n) + n + h) % n) - h; target = (cur + delta) * step; vel = 0; announce = true; wake(); },
    };

    el.addEventListener('pointerdown', down);
    el.addEventListener('click', click, true);
    el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave);
    el.addEventListener('focusin', focusin); el.addEventListener('focusout', focusout);
    addEventListener('scroll', wake, { passive: true });
    write();
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      el.removeEventListener('pointerdown', down); el.removeEventListener('click', click, true);
      el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave);
      el.removeEventListener('focusin', focusin); el.removeEventListener('focusout', focusout);
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
      removeEventListener('scroll', wake);
    };
  }, [geo, N, n, step, items, t]);

  const { W, R, P } = geo;
  const stageStyle: CSSProperties = { height: Math.round(W * 0.75 * 1.5 + 130), perspective: `${P}px`, touchAction: 'pan-y', WebkitUserSelect: 'none', userSelect: 'none' };
  return (
    <div role="region" aria-roledescription={t.name} aria-label={t.label}>
      <div
        ref={stage}
        className="relative cursor-grab overflow-hidden data-[dragging]:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]"
        style={stageStyle}
      >
        <div ref={ring} className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]">
          {Array.from({ length: N }, (_, i) => {
            const copy = i >= n;
            return (
              <div
                key={i}
                ref={(el) => { cards.current[i] = el; }}
                role={copy ? undefined : 'group'}
                aria-roledescription={copy ? undefined : t.slide}
                aria-label={copy ? undefined : fill(t.of, { n: i + 1, total: n })}
                aria-hidden={copy || undefined}
                className="absolute left-0 top-0 [backface-visibility:hidden]"
                style={{ width: W, transform: `translate(-50%,-50%) rotateY(${-i * step}deg) translateZ(${-R}px)` }}
              >
                <Card item={items[i % n]} t={t} copy={copy} delay={Math.min(i, N - i, 3) * 0.12} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Minimal controls: bare arrows, counter and one hairline per project (the active one is brighter and thicker) */}
      <div className="mt-6 flex items-center justify-center gap-2 text-[#E6EDF3]/60">
        <button type="button" onClick={() => api.current.go(-1)} aria-label={t.prev} className={arrow}><ArrowLeft size={16} /></button>
        <span className="t-label w-6 text-right tabular-nums text-[#F2F6FA]" aria-hidden="true">{pad(active + 1)}</span>
        <div className="flex gap-1">
          {items.map((it, i) => (
            <button key={it.title} type="button" onClick={() => api.current.to(i)} aria-label={fill(t.goTo, { title: it.title })} aria-current={i === active ? 'true' : undefined}
              className="group/dot flex h-6 w-7 cursor-pointer items-center rounded-sm [touch-action:manipulation] focus-visible:outline-2 focus-visible:outline-[#4DA3FF]">
              <span className={cn('block h-px w-full transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]', i === active ? 'scale-y-[2.5] bg-[#F2F6FA]' : 'bg-white/40 group-hover/dot:bg-white/70')} />
            </button>
          ))}
        </div>
        <span className="t-label w-6 tabular-nums" aria-hidden="true">{pad(n)}</span>
        <button type="button" onClick={() => api.current.go(1)} aria-label={t.next} className={arrow}><ArrowRight size={16} /></button>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{status}</p>
    </div>
  );
}
