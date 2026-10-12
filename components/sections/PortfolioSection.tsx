'use client';

import { useState } from 'react';
import type { Dictionary } from '@/types';
import { PortfolioCard } from '@/components/ui/PortfolioCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BeamSweep } from '@/components/ui/Backdrops';

interface PortfolioSectionProps {
  dict: Dictionary['portfolio'];
}

export function PortfolioSection({ dict }: PortfolioSectionProps) {
  const [idx, setIdx] = useState(0);

  const items = dict.items;
  const maxIdx = Math.max(0, items.length - 3);

  const prev = () => setIdx(i => Math.max(0, i - 1));
  const next = () => setIdx(i => Math.min(maxIdx, i + 1));

  const marqueeWords = dict.marqueeWords;

  return (
    <section id="portfolio" className="relative z-10 py-28 md:py-36 overflow-hidden">
      <BeamSweep />

      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        <SectionHeader label={dict.label} title={dict.title} index="03" />

        {/* Desktop carousel */}
        <div className="relative hidden md:block">
          <div className="overflow-hidden -m-3 p-3">
            <div
              className="flex gap-6 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{ transform: `translateX(calc(-${idx * (100 / 3)}% - ${idx * 8}px))` }}
            >
              {items.map((item, i) => (
                <div key={i} className="flex-[0_0_calc(33.333%-16px)]">
                  <PortfolioCard item={item} />
                </div>
              ))}
            </div>
          </div>

          {maxIdx > 0 && (
            <div className="mt-10 flex items-center justify-center gap-5">
              <button
                onClick={prev}
                disabled={idx === 0}
                aria-label="Anterior"
                className="btn-glass glass-chip w-11 h-11 cursor-pointer disabled:opacity-30 disabled:cursor-default"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-0.5">
                {Array.from({ length: maxIdx + 1 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    aria-label={`${i + 1}`}
                    aria-current={i === idx ? 'true' : undefined}
                    className="group/dot h-6 min-w-6 px-1 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={cn(
                        'block h-1.5 rounded-full transition-[width,background-color] duration-300',
                        i === idx ? 'w-6 bg-gradient-to-r from-[#4DA3FF] to-[#00D1B2]' : 'w-1.5 bg-white/20 group-hover/dot:bg-white/40'
                      )}
                    />
                  </button>
                ))}
              </div>
              <button
                onClick={next}
                disabled={idx === maxIdx}
                aria-label="Siguiente"
                className="btn-glass glass-chip w-11 h-11 cursor-pointer disabled:opacity-30 disabled:cursor-default"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile scroll snap */}
        <div className="flex md:hidden gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar -mx-5 px-5 pb-2 scroll-px-5">
          {items.map((item, i) => (
            <div key={i} className="snap-start flex-[0_0_82vw] max-w-[360px]">
              <PortfolioCard item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-mask mt-24 overflow-hidden py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
            <span
              key={i}
              className={cn(
                'mr-14 text-[clamp(32px,5vw,64px)] font-bold uppercase tracking-[-0.01em] whitespace-nowrap',
                i % 2 ? 'text-[#E6EDF3]/90' : 'marquee-outline'
              )}
            >
              {w}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
