'use client';

import { useEffect, useRef } from 'react';

// Soft light beams behind the hero.
// Perf: drawn at 1/8 resolution and upscaled by the browser — bilinear scaling gives the blur for
// free (a CSS blur on a full-screen canvas re-filters every frame). Pauses off-screen and in
// background tabs; static frame for reduced motion; fewer beams at 30fps on the lite tier.

const SCALE = 1 / 8;
const COLORS = [{ h: 210, s: '100%', l: '65%' }, { h: 246, s: '41%', l: '50%' }];

interface Beam {
  x: number; y: number; w: number; len: number; angle: number;
  speed: number; opacity: number; ci: number; pulse: number; ps: number;
}

export function BeamsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lite = () => document.documentElement.dataset.glass === 'prism' || innerWidth < 768;
    let beams: Beam[] = [];
    let w = 0, h = 0, raf = 0, last = 0, visible = false;

    const makeBeam = (fresh = false): Beam => ({
      x: Math.random() * w,
      y: fresh ? Math.random() * h : h + 10,
      w: (40 + Math.random() * 90) * SCALE,
      len: h * 2.8,
      angle: (-32 + Math.random() * 12) * Math.PI / 180,
      speed: (0.4 + Math.random()) * SCALE,
      opacity: 0.08 + Math.random() * 0.1,
      ci: Math.random() > 0.4 ? 0 : 1,
      pulse: Math.random() * Math.PI * 2,
      ps: 0.018 + Math.random() * 0.025,
    });

    const resize = () => {
      w = Math.max(1, Math.round(innerWidth * SCALE));
      h = Math.max(1, Math.round(innerHeight * SCALE));
      canvas.width = w;
      canvas.height = h;
      beams = Array.from({ length: lite() ? 10 : 24 }, () => makeBeam(true));
    };

    const draw = (step: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const b of beams) {
        b.y -= b.speed * step;
        b.pulse += b.ps * step;
        if (b.y + b.len < -10) Object.assign(b, makeBeam());
        const c = COLORS[b.ci];
        const op = b.opacity * (0.8 + Math.sin(b.pulse) * 0.2);
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        const g = ctx.createLinearGradient(0, 0, 0, b.len);
        g.addColorStop(0, `hsla(${c.h},${c.s},${c.l},0)`);
        g.addColorStop(0.35, `hsla(${c.h},${c.s},${c.l},${op})`);
        g.addColorStop(0.65, `hsla(${c.h},${c.s},${c.l},${op})`);
        g.addColorStop(1, `hsla(${c.h},${c.s},${c.l},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(-b.w / 2, 0, b.w, b.len);
        ctx.restore();
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const minGap = lite() ? 1000 / 30 : 0;
      if (now - last < minGap) return;
      // Advance by elapsed time (in 60fps frames) so speed is the same at 30, 60 or 120Hz.
      const step = last ? Math.min((now - last) / 16.7, 3) : 1;
      last = now;
      draw(step);
    };

    const start = () => { if (!raf && visible && !reduced) { last = 0; raf = requestAnimationFrame(loop); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    resize();
    draw(1);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start(); else stop();
    });
    io.observe(canvas);

    // Mobile URL-bar show/hide only changes height; don't respawn every beam for that.
    const onResize = () => {
      if (Math.round(innerWidth * SCALE) === w) {
        h = Math.max(1, Math.round(innerHeight * SCALE));
        canvas.height = h;
      } else {
        resize();
      }
      draw(1);
    };
    addEventListener('resize', onResize, { passive: true });

    return () => {
      stop();
      io.disconnect();
      removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
