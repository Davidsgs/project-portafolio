'use client';

import { useState, useEffect } from 'react';
import type { Dictionary } from '@/types';
import { PortfolioCard } from '@/components/ui/PortfolioCard';
import { FadeIn } from '@/components/ui/FadeIn';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PortfolioSectionProps {
  dict: Dictionary['portfolio'];
  tealColor?: string;
  accentColor?: string;
  cardRadius?: number;
  showMarquee?: boolean;
}

export function PortfolioSection({ 
  dict, 
  tealColor = "#00D1B2", 
  accentColor = "#4DA3FF",
  cardRadius = 12,
  showMarquee = true
}: PortfolioSectionProps) {
  const [idx, setIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(true);
  
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const items = dict.items;
  const maxIdx = Math.max(0, items.length - 3);
  
  const prev = () => setIdx(i => Math.max(0, i - 1));
  const next = () => setIdx(i => Math.min(maxIdx, i + 1));

  const marqueeWords = ["CREATIVIDAD", "TECNOLOGÍA", "DISEÑO", "PRODUCTO", "CÓDIGO", "IMPACTO", "INNOVACIÓN", "DIGITAL"];

  return (
    <section 
      id="portfolio" 
      className="relative z-10 py-[100px] overflow-hidden bg-[#0B0F14]"
    >
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,4vw,48px)]">
        <div className="flex flex-col items-center gap-3.5 mb-12">
          <FadeIn>
            <span 
              className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase"
              style={{ color: tealColor }}
            >
              {dict.label}
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-black tracking-[-0.02em] leading-[1.05] text-[#E6EDF3] text-center">
              {dict.title}
            </h2>
          </FadeIn>
        </div>

        {/* Desktop carousel */}
        {!isMobile && (
          <div className="relative hidden md:block">
            {idx > 0 && (
              <button 
                onClick={prev} 
                className="absolute left-[-28px] top-[40%] -translate-y-1/2 z-[5] w-[44px] h-[44px] bg-[#0E1218] border border-white/10 rounded-full cursor-pointer text-[#E6EDF3] flex items-center justify-center transition-all duration-200 shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:bg-white/5 hover:border-white/25"
              >
                <ChevronLeft size={20} />
              </button>
            )}
            {idx < maxIdx && (
              <button 
                onClick={next} 
                className="absolute right-[-28px] top-[40%] -translate-y-1/2 z-[5] w-[44px] h-[44px] bg-[#0E1218] border border-white/10 rounded-full cursor-pointer text-[#E6EDF3] flex items-center justify-center transition-all duration-200 shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:bg-white/5 hover:border-white/25"
              >
                <ChevronRight size={20} />
              </button>
            )}
            <div className="overflow-hidden">
              <div 
                className="flex gap-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" 
                style={{ transform: `translateX(calc(-${idx * (100/3)}% - ${idx * 8}px))` }}
              >
                {items.map((item, i) => (
                  <div key={i} className="flex-[0_0_calc(33.333%-16px)]">
                    <PortfolioCard item={item} accentColor={tealColor} radius={cardRadius} />
                  </div>
                ))}
              </div>
            </div>
            {/* Dots */}
            <div className="mt-6 flex justify-center gap-2">
              {Array.from({ length: maxIdx + 1 }).map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setIdx(i)}
                  className="h-2 rounded-full border-none cursor-pointer transition-all duration-300 p-0"
                  style={{ 
                    width: i === idx ? 20 : 8,
                    background: i === idx ? accentColor : 'rgba(230,237,243,0.15)' 
                  }} 
                />
              ))}
            </div>
          </div>
        )}

        {/* Mobile scroll snap */}
        {isMobile && (
          <div className="flex md:hidden gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2">
            {items.map((item, i) => (
              <div key={i} className="snap-start flex-[0_0_82vw] max-w-[360px]">
                <PortfolioCard item={item} accentColor={tealColor} radius={cardRadius} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Marquee */}
      {showMarquee && (
        <div className="mt-[72px] overflow-hidden border-y border-white/5 py-5">
          <div className="flex w-max animate-[marquee_28s_linear_infinite]">
            {[...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
              <span 
                key={i} 
                className="mr-[60px] text-[clamp(24px,4vw,40px)] font-black text-white/5 uppercase tracking-[0.10em] whitespace-nowrap"
              >
                {w}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
