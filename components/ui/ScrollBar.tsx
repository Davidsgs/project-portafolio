'use client';

import { useEffect, useState } from 'react';

export function ScrollBar() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const pct = (scrollTop / (scrollHeight - clientHeight)) * 100;
      setWidth(pct);
    };
    window.addEventListener('scroll', update, { passive: true });
    update(); // Initial call
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      id="scroll-bar"
      className="fixed top-0 left-0 h-[2px] bg-[#4DA3FF] z-[999] transition-[width] duration-100 ease-linear shadow-[0_0_8px_rgba(77,163,255,0.6)]"
      style={{ width: `${width}%` }}
    />
  );
}
