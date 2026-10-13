'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

const EASE = [0.23, 1, 0.32, 1] as const;

// Line that draws outward from the center dot
const rule = (origin: 0 | 1): Variants => ({
  hide: { scaleX: 0, originX: origin },
  show: { scaleX: 1, originX: origin, transition: { delay: 0.15, duration: 0.7, ease: EASE } },
});

const word: Variants = {
  hide: { y: '110%' },
  show: (k: number) => ({ y: 0, transition: { delay: 0.45 + k * 0.06, duration: 0.6, ease: EASE } }),
};

// Section lead-in, motion-graphics style: a red "recording" dot pulses, hairlines draw out from it, then the
// sentence rises word by word from behind a mask (transform only). `*words*` are highlighted.
export function LeadIn({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, 0.6);
  const reduce = useReducedMotion();
  const state = shown || reduce ? 'show' : 'hide';

  // Keep highlighted runs together, then split into words
  const words = text.split(/(\*[^*]+\*)/g).filter(Boolean).flatMap((run) => {
    const hl = run.startsWith('*') && run.endsWith('*');
    return (hl ? run.slice(1, -1) : run).split(' ').filter(Boolean).map((w) => ({ w, hl }));
  });

  return (
    <motion.div ref={ref} initial={reduce ? 'show' : 'hide'} animate={state} className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3" aria-hidden="true">
        <motion.span variants={rule(1)} className="block h-px w-[min(18vw,120px)] bg-gradient-to-l from-[#FF5C5C]/70 to-transparent" />
        <span className="relative flex w-2 h-2">
          <span className="absolute inset-0 rounded-full bg-[#FF5C5C] animate-ring-pulse" />
          <span className="relative w-2 h-2 rounded-full bg-[#FF5C5C] shadow-[0_0_12px_rgba(255,92,92,0.8)]" />
        </span>
        <motion.span variants={rule(0)} className="block h-px w-[min(18vw,120px)] bg-gradient-to-r from-[#FF5C5C]/70 to-transparent" />
      </div>
      <p className="text-[clamp(1.1rem,1.7vw,1.4rem)] leading-snug tracking-[-0.005em] text-[#E6EDF3]/70 text-balance max-w-[42ch]">
        {words.map(({ w, hl }, k) => (
          <span key={k} className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.28em] last:mr-0">
            <motion.span custom={k} variants={word} className={hl ? 'inline-block font-semibold text-[#F2F6FA]' : 'inline-block'}>
              {w}
            </motion.span>
          </span>
        ))}
      </p>
    </motion.div>
  );
}
