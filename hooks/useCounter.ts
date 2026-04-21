'use client';

import { useState, useEffect } from 'react';

export function useCounter(target: string, duration = 1800, start = false) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    const num = parseFloat(target.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return;

    let startTime: number;
    let animationFrame: number;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const p = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(ease * num * 10) / 10);
      if (p < 1) {
        animationFrame = requestAnimationFrame(tick);
      }
    };
    
    animationFrame = requestAnimationFrame(tick);
    
    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [start, target, duration]);

  return value;
}
