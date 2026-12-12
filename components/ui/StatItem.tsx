'use client';

import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

interface StatItemProps {
  value: string;
  label: string;
}

const EASE = [0.23, 1, 0.32, 1] as const;

// Odometer: the digit rolls 0 → value once on view, then the suffix pops in and the rule draws under it.
export function StatItem({ value, label }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduce = useReducedMotion();
  const n = parseInt(value, 10);
  const suffix = value.replace(/[0-9]/g, '');
  const on = visible || !!reduce;
  const roll = reduce ? 0 : 1.4;

  return (
    <div ref={ref} className="inline-flex items-center gap-5 text-left">
      <div className="relative">
        <span className="sr-only">{value}</span>
        <div aria-hidden="true" className="flex text-[clamp(84px,10vw,128px)] font-bold leading-none tracking-[-0.05em] text-[#F2F6FA]">
          <span className="relative block h-[1em] overflow-hidden">
            <motion.span
              className="flex flex-col"
              initial={false}
              animate={{ y: on ? `-${n}em` : '0em' }}
              transition={{ duration: roll, ease: EASE }}
            >
              {Array.from({ length: n + 1 }, (_, d) => (
                <span key={d} className="block h-[1em]">{d}</span>
              ))}
            </motion.span>
          </span>
          <motion.span
            className="text-[#00D1B2]"
            initial={false}
            animate={on ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0.4, opacity: 0, rotate: -45 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 14, delay: roll - 0.2 }}
          >
            {suffix}
          </motion.span>
        </div>
        <motion.span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-[#4DA3FF]"
          initial={false}
          animate={{ scaleX: on ? 1 : 0 }}
          transition={{ duration: reduce ? 0 : 0.6, ease: EASE, delay: reduce ? 0 : roll }}
        />
      </div>
      <div className="t-label max-w-[9em] leading-[1.5] text-[#E6EDF3]/85">{label}</div>
    </div>
  );
}
