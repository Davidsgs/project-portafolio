'use client';

import { useEffect, useRef } from 'react';
import { useInView } from '@/hooks/useInView';

export function BeamsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isVisible = useInView(canvasRef, 0);

  useEffect(() => {
    if (!isVisible) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const COLORS = [{ h: 210, s: '100%', l: '65%' }, { h: 246, s: '41%', l: '50%' }];
    let beams: any[] = [];
    let raf: number;
    let initTimeout: ReturnType<typeof setTimeout>;
    const isMobile = window.innerWidth < 768;
    const beamCount = isMobile ? 16 : 28;

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
      beams = Array.from({ length: beamCount }, makeBeam);
    }

    function makeBeam() {
      return {
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 100,
        w: 40 + Math.random() * 90,
        len: window.innerHeight * 2.8,
        angle: -32 + Math.random() * 12,
        speed: 0.4 + Math.random() * 1.0,
        opacity: 0.08 + Math.random() * 0.10,
        ci: Math.random() > 0.4 ? 0 : 1,
        pulse: Math.random() * Math.PI * 2,
        ps: 0.018 + Math.random() * 0.025
      };
    }

    function draw() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      beams.forEach(b => {
        b.y -= b.speed; b.pulse += b.ps;
        if (b.y + b.len < -100) Object.assign(b, makeBeam());
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle * Math.PI / 180);
        const op = b.opacity * (0.8 + Math.sin(b.pulse) * 0.2);
        const c = COLORS[b.ci];
        const g = ctx.createLinearGradient(0, 0, 0, b.len);
        g.addColorStop(0, `hsla(${c.h},${c.s},${c.l},0)`);
        g.addColorStop(0.35, `hsla(${c.h},${c.s},${c.l},${op})`);
        g.addColorStop(0.65, `hsla(${c.h},${c.s},${c.l},${op})`);
        g.addColorStop(1, `hsla(${c.h},${c.s},${c.l},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(-b.w / 2, 0, b.w, b.len);
        ctx.restore();
      });
      raf = requestAnimationFrame(draw);
    }

    // Defer the heavy initial math and canvas rendering so it doesn't block main thread on load
    let idleId: number;
    const initCanvas = () => {
      resize();
      draw();
    };

    if ('requestIdleCallback' in window) {
      idleId = requestIdleCallback(initCanvas, { timeout: 1000 });
    } else {
      initTimeout = setTimeout(initCanvas, 300);
    }

    window.addEventListener('resize', resize, { passive: true });
    
    return () => {
      if (initTimeout) clearTimeout(initTimeout);
      if (idleId && 'cancelIdleCallback' in window) cancelIdleCallback(idleId);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [isVisible]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 blur-[45px] pointer-events-none" 
    />
  );
}
