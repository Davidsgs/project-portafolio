'use client';

import { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { Search, Timer, MessageCircle, UserX, Scissors, ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { Rich } from '@/components/ui/Rich';
import { TimeRings } from '@/components/ui/Backdrops';
import { cn } from '@/lib/utils';

interface UrgencySectionProps {
  dict: Dictionary['urgency'];
}

// Step 1 is the neutral "they found you" moment; every step after it is a loss.
const ICONS = [Search, Timer, MessageCircle, UserX];
const COLORS = ['#4DA3FF', '#FF5C5C', '#FF5C5C', '#FF5C5C'];

export function UrgencySection({ dict }: UrgencySectionProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const steps = dict.steps;
  const [lit, setLit] = useState(0);

  // Steps light up one by one as the timeline crosses the viewport.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 80%', 'end 55%'] });
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setLit(p <= 0 ? 0 : Math.min(steps.length, Math.floor(p * steps.length) + 1));
  });

  const done = lit === steps.length;

  return (
    <section id="urgency" className="relative z-10 py-28 md:py-36 overflow-hidden">
      <TimeRings />

      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-16 md:mb-20">
          <FadeIn>
            <span className="t-label glass-chip inline-flex items-center gap-2 rounded-full py-2 px-4 text-[#E6EDF3]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5C5C] animate-pulse-dot" />
              {dict.eyebrow}
              <span className="inline-flex">
                <span className="ellipsis-dot">.</span>
                <span className="ellipsis-dot">.</span>
                <span className="ellipsis-dot">.</span>
              </span>
            </span>
          </FadeIn>
          <FadeIn delay={0.08}>
            <h2 className="t-h2 text-[clamp(2.2rem,5vw,4rem)]">
              <Rich text={dict.title} tone="danger" />
            </h2>
          </FadeIn>
        </div>

        {/* Timeline */}
        <ol ref={listRef} className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
          {/* Desktop rail: runs between the first and last node centers */}
          <div className="hidden md:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-white/10" aria-hidden="true">
            <div
              className="absolute inset-0 origin-left bg-gradient-to-r from-[#4DA3FF] via-[#FF5C5C] to-[#FF5C5C] transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{ transform: `scaleX(${Math.max(0, lit - 1) / (steps.length - 1)})` }}
            />
          </div>

          {steps.map((step, i) => {
            const Icon = ICONS[i];
            const color = COLORS[i];
            const on = i < lit;
            return (
              <li key={i} className="relative flex md:flex-col items-start md:items-center gap-5 md:gap-0 md:text-center">
                {/* Mobile rail segment down to the next node */}
                {i < steps.length - 1 && (
                  <div className="md:hidden absolute left-7 top-14 -bottom-10 w-px bg-white/10" aria-hidden="true">
                    <div
                      className="absolute inset-0 origin-top bg-[#FF5C5C] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
                      style={{ transform: `scaleY(${i < lit - 1 ? 1 : 0})` }}
                    />
                  </div>
                )}

                <div
                  className={cn(
                    'relative z-10 shrink-0 w-14 h-14 rounded-full flex items-center justify-center border transition-[background-color,border-color,box-shadow,scale] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]',
                    on ? 'scale-100' : 'scale-90 glass-chip'
                  )}
                  style={on ? {
                    background: `color-mix(in srgb, ${color} 16%, #0B0F14)`,
                    borderColor: `${color}99`,
                    boxShadow: `0 0 0 6px ${color}14, 0 0 32px ${color}55`,
                  } : undefined}
                >
                  <Icon size={22} strokeWidth={1.8} color={on ? color : 'rgba(230,237,243,0.55)'} className="transition-colors duration-500" />
                </div>

                <div className="md:mt-6 md:px-2 pt-1 md:pt-0">
                  <span
                    className={cn(
                      't-label inline-block rounded-full px-2.5 py-1 mb-3 tabular-nums transition-colors duration-500',
                      on ? 'text-[#0B0F14]' : 'text-[#E6EDF3]/70 bg-white/[0.06]'
                    )}
                    style={on ? { background: color } : undefined}
                  >
                    {step.time}
                  </span>
                  <h3 className={cn('text-[19px] font-semibold tracking-[-0.015em] mb-2 transition-colors duration-500', on ? 'text-[#F2F6FA]' : 'text-[#F2F6FA]/70')}>
                    {step.title}
                  </h3>
                  <p className="t-body max-w-[280px] md:mx-auto">
                    <Rich text={step.desc} />
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Resolution: the chain gets cut */}
        <FadeIn className="mt-16 md:mt-20">
          <div
            className={cn(
              'glass prism-edge relative rounded-[28px] p-7 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 transition-shadow duration-700',
              done && 'shadow-[0_0_80px_-20px_rgba(0,209,178,0.45)]'
            )}
          >
            <div
              className={cn(
                'shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
                done ? 'rotate-0' : '-rotate-45'
              )}
              style={{ background: 'linear-gradient(135deg, rgba(0,209,178,0.3), rgba(77,163,255,0.15))', boxShadow: 'inset 0 0 0 1px rgba(0,209,178,0.45)' }}
            >
              <Scissors size={22} color="#00D1B2" strokeWidth={1.8} />
            </div>
            <div className="flex-1">
              <h3 className="text-[clamp(1.5rem,2.6vw,2rem)] font-bold tracking-[-0.03em] leading-tight text-[#F2F6FA] mb-2">
                <Rich text={dict.breakTitle} tone="teal" />
              </h3>
              <p className="t-lead max-w-[560px]">
                <Rich text={dict.breakDesc} />
              </p>
            </div>
            <a href="#contact" className="btn-prism h-[52px] px-7 text-[15px] no-underline shrink-0 w-full md:w-auto">
              {dict.cta}
              <ArrowRight size={17} />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
