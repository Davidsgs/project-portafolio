'use client';

import { useEffect, useRef } from 'react';

interface AlchemyOrbProps {
  accent: string;
  teal: string;
}

export function AlchemyOrb({ accent, teal }: AlchemyOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0, inside: false });
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const isMobile = window.innerWidth < 768;
    const SIZE = isMobile ? 320 : 460;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    canvas.style.width = SIZE + 'px';
    canvas.style.height = SIZE + 'px';
    ctx.scale(dpr, dpr);

    const cx = SIZE / 2, cy = SIZE / 2, R = SIZE * 0.38;
    const N = isMobile ? 120 : 220; // Reduced particles for mobile

    // Generate particles on sphere surface
    const particles = Array.from({ length: N }, (_, i) => {
      const phi = Math.acos(1 - 2 * (i + 0.5) / N);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        ox: Math.sin(phi) * Math.cos(theta),
        oy: Math.sin(phi) * Math.sin(theta),
        oz: Math.cos(phi),
        phase: Math.random() * Math.PI * 2,
        size: 1.2 + Math.random() * 1.4,
        colorIdx: Math.random(),
      };
    });

    // Ring particles
    const rings = [0.25, 0.55, 0.85].map(frac => ({
      angle: Math.random() * Math.PI * 2,
      speed: (0.002 + Math.random() * 0.003) * (Math.random() > 0.5 ? 1 : -1),
      tilt: (Math.random() - 0.5) * 0.6,
      r: R * frac + R * 0.15,
      count: Math.floor((18 + frac * 24) * (isMobile ? 0.6 : 1)), // Reduced for mobile
      colorFrac: frac,
    }));

    let rot = { x: 0, y: 0 };
    let rotV = { x: 0.0012, y: 0.0018 };
    let t = 0;

    function lerpColor(a: string, b: string, t: number) {
      if (a.length !== 7 || b.length !== 7) return a;
      const ah = parseInt(a.slice(1), 16);
      const bh = parseInt(b.slice(1), 16);
      const ar = (ah>>16)&0xff, ag = (ah>>8)&0xff, ab = ah&0xff;
      const br = (bh>>16)&0xff, bg = (bh>>8)&0xff, bb = bh&0xff;
      const r = Math.round(ar + (br-ar)*t);
      const g = Math.round(ag + (bg-ag)*t);
      const bl2 = Math.round(ab + (bb-ab)*t);
      return `rgb(${r},${g},${bl2})`;
    }

    function draw() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, SIZE, SIZE);
      t += 0.016;

      // Mouse influence on rotation speed (only if not mobile)
      if (mouse.current.inside && !isMobile) {
        const dx = (mouse.current.x - cx) / cx;
        const dy = (mouse.current.y - cy) / cy;
        rotV.x += (dy * 0.0008 - rotV.x) * 0.08;
        rotV.y += (dx * 0.0012 - rotV.y) * 0.08;
      } else {
        rotV.x += (0.0012 - rotV.x) * 0.02;
        rotV.y += (0.0018 - rotV.y) * 0.02;
      }
      rot.x += rotV.x;
      rot.y += rotV.y;

      const sinX = Math.sin(rot.x), cosX = Math.cos(rot.x);
      const sinY = Math.sin(rot.y), cosY = Math.cos(rot.y);

      // Outer glow
      const glowR = R * (1 + 0.06 * Math.sin(t * 0.7));
      const grd = ctx.createRadialGradient(cx, cy, glowR * 0.5, cx, cy, glowR * 1.4);
      grd.addColorStop(0, accent + '14');
      grd.addColorStop(0.5, teal + '08');
      grd.addColorStop(1, 'transparent');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(cx, cy, glowR * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Inner core
      const coreGrd = ctx.createRadialGradient(cx - R*0.2, cy - R*0.2, 0, cx, cy, R * 0.75);
      coreGrd.addColorStop(0, accent + '18');
      coreGrd.addColorStop(0.5, 'rgba(66,63,146,0.10)');
      coreGrd.addColorStop(1, 'rgba(11,15,20,0.0)');
      ctx.fillStyle = coreGrd;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.75, 0, Math.PI * 2);
      ctx.fill();

      // Outer ring border
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = accent + '18';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Project & sort particles
      const projected = particles.map(p => {
        const x1 = p.ox * cosY + p.oz * sinY;
        const z1 = -p.ox * sinY + p.oz * cosY;
        const y2 = p.oy * cosX - z1 * sinX;
        const z2 = p.oy * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2; // 0..1
        const px = cx + x1 * R;
        const py = cy + y2 * R;

        let boost = 1;
        if (mouse.current.inside && !isMobile) {
          const mdx = px - mouse.current.x, mdy = py - mouse.current.y;
          const md = Math.sqrt(mdx*mdx + mdy*mdy);
          if (md < 80) boost = 1 + (1 - md/80) * 2.5;
        }

        const wave = 0.7 + 0.3 * Math.sin(t * 1.2 + p.phase);
        const alpha = depth * 0.85 * wave * Math.min(boost, 1.8);
        const col = p.colorIdx < 0.5 ? lerpColor(accent, '#ffffff', depth * 0.4) : lerpColor(teal, accent, depth * 0.5);
        return { px, py, depth, alpha, size: p.size * (0.4 + depth * 0.6) * (mouse.current.inside ? boost * 0.7 : 0.85), col };
      }).sort((a, b) => a.depth - b.depth);

      // Draw particles
      projected.forEach(({ px, py, alpha, size, col }) => {
        ctx.globalAlpha = Math.min(alpha, 0.95);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw rings
      rings.forEach(ring => {
        ring.angle += ring.speed;
        ctx.globalAlpha = 1;
        for (let i = 0; i < ring.count; i++) {
          const a = ring.angle + (i / ring.count) * Math.PI * 2;
          const rx = Math.cos(a) * ring.r;
          const ry = Math.sin(a) * ring.r * Math.cos(ring.tilt);
          const rz = Math.sin(a) * ring.r * Math.sin(ring.tilt);
          const x1 = rx * cosY + rz * sinY;
          const z1 = -rx * sinY + rz * cosY;
          const y2 = ry * cosX - z1 * sinX;
          const z2 = ry * sinX + z1 * cosX;
          const depth = (z2 / ring.r + 1) / 2;
          if (depth < 0.1) continue;
          const px2 = cx + x1, py2 = cy + y2;
          const col = ring.colorFrac < 0.4 ? accent : ring.colorFrac < 0.7 ? teal : '#ffffff';
          ctx.globalAlpha = depth * 0.6;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(px2, py2, 1.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
      animRef.current = requestAnimationFrame(draw);
    }

    draw();

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current.x = (e.clientX - rect.left) * (SIZE / rect.width);
      mouse.current.y = (e.clientY - rect.top) * (SIZE / rect.height);
    };
    
    if (!isMobile) {
      canvas.addEventListener('mousemove', onMove);
      canvas.addEventListener('mouseenter', () => { mouse.current.inside = true; });
      canvas.addEventListener('mouseleave', () => { mouse.current.inside = false; });
    }

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      if (!isMobile) {
        canvas.removeEventListener('mousemove', onMove);
      }
    };
  }, [accent, teal]);

  return (
    <canvas 
      ref={canvasRef}
      className="rounded-full block md:cursor-crosshair"
      style={{ boxShadow: `0 0 60px ${accent}15, 0 0 0 1px ${accent}12` }} 
    />
  );
}
