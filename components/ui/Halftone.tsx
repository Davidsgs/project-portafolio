'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// Halftone wave (reference: "Efecto Cards"): a band of brand-colored dots sweeps bottom → top.
// The canvas exists only while a wave runs (~1 s) and is unmounted after, so idle cost is zero.
// runWave() is shared: <HalftoneReveal> clips content in behind the band; state changes (dissolve) reuse it.

export const PALETTES = {
  blue: ['#423F92', '#328BD9', '#4DA3FF', '#00D1B2'],
  teal: ['#4DA3FF', '#00D1B2', '#8B84FF'],
  violet: ['#8B84FF', '#584DB4', '#4DA3FF', '#00D1B2'],
} as const;
export type Palette = readonly string[];

const hash = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
const rgb = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
const easeInOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2);
export const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Draws one wave on `canvas` (sized to w×h + PAD on each side) and calls onFront(y) every frame with the
// band's center in element coordinates (h + band → -band). Resolves when the band has left the top.
export const PAD = 6;
export function runWave(canvas: HTMLCanvasElement, w: number, h: number, colors: Palette, onFront?: (y: number) => void, duration?: number) {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round((w + PAD * 2) * dpr);
  canvas.height = Math.round((h + PAD * 2) * dpr);
  const c = canvas.getContext('2d')!;
  c.setTransform(dpr, 0, 0, dpr, PAD * dpr, PAD * dpr);

  const small = innerWidth < 768;
  const G = small ? 9 : 7; // dot pitch
  const B = Math.min(130, Math.max(36, h * 0.2)); // half band height
  const dur = duration ?? (small ? 950 : 1150);
  const stops = colors.map(rgb);
  const colorAt = (u: number) => {
    const x = Math.min(0.9999, Math.max(0, u)) * (stops.length - 1), i = Math.floor(x), f = x - i;
    return stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * f));
  };
  const cols = Math.ceil(w / G), rows = Math.ceil(h / G);

  return new Promise<void>((resolve) => {
    const t0 = performance.now();
    const frame = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const front = h + B - easeInOut(p) * (h + B * 2);
      onFront?.(front);
      c.clearRect(-PAD, -PAD, w + PAD * 2, h + PAD * 2);

      const r0 = Math.max(0, Math.floor((front - B) / G)), r1 = Math.min(rows, Math.ceil((front + B) / G));
      for (let r = r0; r < r1; r++) {
        const y = r * G + G / 2, d = (y - front) / B; // -1 leading edge … 1 trailing edge
        if (d <= -1 || d >= 1) continue;
        const I = (1 - d * d) ** 2.2 * (d < 0 ? 0.8 : 1);
        for (let k = 0; k < cols; k++) {
          // Dither: a stable per-cell threshold, so dots fade in and out instead of flickering
          if (hash(k, r) > I * 0.95) continue;
          const x = k * G + G / 2;
          const [cr, cg, cb] = colorAt(x / w * 0.75 + (1 - y / h) * 0.25 + p * 0.15);
          c.globalAlpha = 0.15 + I * 0.8;
          c.fillStyle = `rgb(${cr},${cg},${cb})`;
          const s = G * (0.22 + 0.48 * I);
          c.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
      // Border trace: the card's outline lights up in dots where the band crosses it
      c.globalAlpha = 1;
      const edge = (x: number, y: number) => {
        const d = (y - front) / (B * 1.3);
        if (d <= -1 || d >= 1) return;
        const I = 1 - Math.abs(d);
        const [cr, cg, cb] = colorAt(x / w * 0.75 + (1 - y / h) * 0.25);
        c.fillStyle = `rgba(${cr},${cg},${cb},${I * 0.9})`;
        c.fillRect(x - 1.5, y - 1.5, 3, 3);
      };
      for (let x = 0; x <= w; x += 6) { edge(x, 0); edge(x, h); }
      for (let y = 0; y <= h; y += 6) { edge(0, y); edge(w, y); }

      if (p < 1) requestAnimationFrame(frame);
      else { c.clearRect(-PAD, -PAD, w + PAD * 2, h + PAD * 2); resolve(); }
    };
    requestAnimationFrame(frame);
  });
}

// Reveals its children with a halftone wave the first time they scroll into view (once per visit).
// Content is visible by default: it is only hidden if motion is allowed AND it starts off-screen,
// so reduced motion, no-JS and anything already on screen at load never wait for an animation.
// `at` (seconds) switches to a timed entrance instead, for content that is on screen at load (the hero).
export function HalftoneReveal({ children, colors = PALETTES.blue, delay = 0, at, radius = 0, className, style }: {
  children: ReactNode; colors?: Palette; delay?: number; at?: number; radius?: number; className?: string; style?: CSSProperties;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);

  useLayoutEffect(() => {
    const el = wrap.current, inner = content.current;
    if (!el || !inner || reducedMotion()) return;
    let timer = 0;
    if (at !== undefined) {
      // Timed entrance: the clip is a CSS animation (.ht-at), so the text paints without waiting for JS (LCP).
      // JS only lays the dot band over it, synced to that animation, and skips it if hydration came too late.
      const anim = inner.getAnimations()[0];
      if (!anim) return;
      const wait = at * 1000 - Number(anim.currentTime ?? 0);
      if (wait < 0) return;
      timer = window.setTimeout(() => setPlaying(true), wait);
      return () => clearTimeout(timer);
    }
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return;
    inner.style.clipPath = `inset(100% 0 0 0 round ${radius}px)`;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timer = window.setTimeout(() => setPlaying(true), delay * 1000);
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [delay, at, radius]);

  useLayoutEffect(() => {
    const el = wrap.current, inner = content.current, cv = canvas.current;
    if (!playing || !el || !inner || !cv) return;
    const { width, height } = el.getBoundingClientRect();
    const timed = at !== undefined; // its clip runs in CSS
    runWave(cv, width, height, colors, timed ? undefined : (y) => { inner.style.clipPath = `inset(${Math.max(0, y)}px 0 0 0 round ${radius}px)`; })
      .then(() => { if (!timed) inner.style.clipPath = ''; setPlaying(false); });
  }, [playing, colors, radius, at]);

  return (
    <div ref={wrap} className={className} style={{ position: 'relative', ...style }}>
      <div ref={content} className={at !== undefined ? 'ht-at' : undefined} style={{ height: '100%', animationDelay: at !== undefined ? `${at}s` : undefined }}>{children}</div>
      {playing && <canvas ref={canvas} aria-hidden="true" style={{ position: 'absolute', inset: -PAD, width: `calc(100% + ${PAD * 2}px)`, height: `calc(100% + ${PAD * 2}px)`, pointerEvents: 'none' }} />}
    </div>
  );
}

// State change through a halftone wave: the box keeps showing the old value until the band covers its middle,
// then shows the newest one. `key` says what counts as a change (e.g. the group, not the item inside it); while
// the key is unchanged the live value shows directly. Render `canvas` absolutely over `box`.
export function useHalftoneSwap<T>(value: T, key: string | number, colors: Palette) {
  const [state, setState] = useState({ v: value, k: key });
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const latest = useRef({ v: value, k: key });
  const running = useRef(false);
  const reduce = reducedMotion();
  useEffect(() => { latest.current = { v: value, k: key }; });

  useEffect(() => {
    const el = box.current, cv = canvas.current;
    if (reduce || key === state.k || running.current || !el || !cv) return;
    running.current = true;
    const { width, height } = el.getBoundingClientRect();
    let swapped = false;
    runWave(cv, width, height, colors, (y) => {
      if (!swapped && y < height * 0.5) { swapped = true; setState(latest.current); }
    }, 900).then(() => { running.current = false; setState(latest.current); });
  }, [key, state.k, colors, reduce]);

  return { show: reduce || state.k === key ? value : state.v, box, canvas };
}

export const swapCanvasStyle: CSSProperties = { position: 'absolute', inset: -PAD, width: `calc(100% + ${PAD * 2}px)`, height: `calc(100% + ${PAD * 2}px)`, pointerEvents: 'none', zIndex: 2 };
