'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MarkerText } from '@/components/ui/MarkerText';

// One color per step, from the brand palette
const COLORS = ['#4DA3FF', '#00D1B2', '#8B84FF', '#FF8A5C'];
const DWELL = 2800;
const EASE = [0.23, 1, 0.32, 1] as const;

// The real process as an editorial list: the active numeral fills in and its row's rule shows how long
// until the next step. Only advances while on screen; hover picks a step; reduced motion shows it static.
export function ProcessSteps({ label, steps }: { label: string; steps: { title: string; desc: string }[] }) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), DWELL);
    return () => clearTimeout(t);
  }, [visible, active, reduce, steps.length]);

  return (
    <div ref={ref} className="relative w-full max-w-[520px]">
      <span className="t-label text-[#E6EDF3]/80">{label}</span>

      <ol className="mt-6">
        {steps.map((s, i) => {
          const isActive = !reduce && i === active;
          const num = String(i + 1).padStart(2, '0');
          const color = COLORS[i % COLORS.length];
          return (
            <li
              key={s.title}
              className="relative grid grid-cols-[auto_1fr] items-start gap-x-6 py-6 md:gap-x-8"
              onPointerEnter={() => setActive(i)}
            >
              {/* The row's top rule doubles as the timer for the active step */}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px overflow-hidden bg-white/10">
                {isActive && visible && (
                  <motion.span
                    key={active}
                    className="block h-full w-full origin-left"
                    style={{ background: color }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: DWELL / 1000, ease: 'linear' }}
                  />
                )}
              </span>

              {/* Outlined numeral; the active one fills from the bottom up */}
              <span aria-hidden="true" className="relative block w-[1.2em] text-[clamp(64px,8vw,104px)] font-bold leading-[0.82] tracking-[-0.05em]">
                <span className="text-transparent [-webkit-text-stroke:1px_rgba(230,237,243,0.28)]">{num}</span>
                <motion.span
                  className="absolute inset-0"
                  style={{ color }}
                  initial={false}
                  animate={{ clipPath: isActive ? 'inset(0% 0 0 0)' : 'inset(100% 0 0 0)' }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  {num}
                </motion.span>
              </span>

              <motion.div
                className="min-w-0 pt-1"
                initial={false}
                animate={{ x: isActive ? 6 : 0, opacity: isActive || reduce ? 1 : 0.78 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <h3 className={`font-semibold leading-tight tracking-[-0.015em] transition-colors duration-300 text-[22px] ${isActive ? 'text-[#F2F6FA]' : 'text-[#E6EDF3]/85'}`}>
                  {s.title}
                </h3>
                <p className="t-body mt-2">
                  <MarkerText text={s.desc} color={color} on={isActive || !!reduce} />
                </p>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
