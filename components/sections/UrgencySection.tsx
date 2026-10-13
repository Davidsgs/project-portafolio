'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { Scissors, ArrowRight } from 'lucide-react';
import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { Rich } from '@/components/ui/Rich';
import { TimeRings } from '@/components/ui/Backdrops';
import { ScrollStory } from '@/components/ui/ScrollStory';
import { WordRotator } from '@/components/ui/WordRotator';
import { LeadIn } from '@/components/ui/LeadIn';
import { cn } from '@/lib/utils';

interface UrgencySectionProps {
  dict: Dictionary['urgency'];
}

export function UrgencySection({ dict }: UrgencySectionProps) {
  const [done, setDone] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleSeen = useInView(titleRef, 0.6);
  // The headline waits for the lead-in sentence to finish rising, then arms its own effects
  const [titleShown, setTitleShown] = useState(false);
  useEffect(() => {
    if (!titleSeen) return;
    const t = setTimeout(() => setTitleShown(true), 850);
    return () => clearTimeout(t);
  }, [titleSeen]);

  // overflow-clip, not hidden: hidden would make the section a scroll container and break the sticky phone stage
  return (
    <section id="urgency" className="relative z-10 py-28 md:py-36 overflow-clip">
      <TimeRings />

      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-6 mb-16 md:mb-20">
          <LeadIn text={dict.lead} />
          <FadeIn delay={0.85} className="w-full">
            {/* Line break comes from the dictionary (pre-line); the rotating phrase gets its own line */}
            <h2 ref={titleRef} data-shown={titleShown || undefined} className="t-h2 w-full text-[clamp(2.2rem,5vw,4rem)] whitespace-pre-line">
              <Rich text={dict.title} tone="danger" />
              <span className="sr-only"> {dict.titleWords[0]}.</span>
              {/* Fixed-height line: phrases have different looks/sizes, the content below must not jump */}
              <span className="block text-[#FF5C5C] text-[min(1em,7vw)]" style={{ height: '1.2em' }}>
                <WordRotator words={dict.titleWords} suffix="." start={titleShown} />
              </span>
            </h2>
          </FadeIn>
        </div>

      </div>

      {/* Pinned story, full-bleed: phone on mobile, browser window on desktop */}
      <ScrollStory dict={dict} onDone={setDone} />

      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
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
