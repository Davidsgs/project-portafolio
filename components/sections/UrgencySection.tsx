'use client';

import { useEffect, useRef, useState } from 'react';
import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { GlitchText } from '@/components/ui/GlitchText';

interface UrgencySectionProps {
  dict: Dictionary['urgency'];
  accentColor?: string;
}

const SWIPE_THRESHOLD = 40;

export function UrgencySection({ dict, accentColor = '#FF5C5C' }: UrgencySectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = dict.slides;

  // Vertical scroll pins the section and steps through slides — the single source of truth.
  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = wrapperRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const pinDistance = rect.height - vh;
        if (pinDistance <= 0) return;
        const progressed = Math.min(Math.max(-rect.top, 0), pinDistance);
        const idx = Math.min(slides.length - 1, Math.floor((progressed / pinDistance) * slides.length));
        setActiveIndex(idx);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [slides.length]);

  // Mobile: a left/right swipe just scrolls the page to where that slide lives —
  // the scroll listener above then picks up the new active index.
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (window.innerWidth >= 768) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;

    const el = wrapperRef.current;
    if (!el) return;
    const pinDistance = el.offsetHeight - window.innerHeight;
    if (pinDistance <= 0) return;

    const targetIndex = deltaX < 0
      ? Math.min(slides.length - 1, activeIndex + 1)
      : Math.max(0, activeIndex - 1);
    const wrapperTop = el.getBoundingClientRect().top + window.scrollY;
    const targetProgress = (targetIndex + 0.5) / slides.length;

    window.scrollTo({ top: wrapperTop + targetProgress * pinDistance, behavior: 'smooth' });
  };

  return (
    <section
      id="urgency"
      ref={wrapperRef}
      className="relative z-10 bg-[#0B0F14] border-t border-white/5"
      style={{ height: `${slides.length * 100}vh` }}
    >
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-[clamp(20px,4vw,48px)]"
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] blur-[140px] rounded-full pointer-events-none"
          style={{ background: `${accentColor}0d` }}
        />

        <div className="relative z-10 w-full max-w-[1100px] flex flex-col items-center gap-10 md:gap-14">
          <FadeIn className="shrink-0">
            <span className="font-space-grotesk text-[19px] md:text-[28px] font-bold tracking-[0.06em] uppercase text-[#E6EDF3] inline-flex items-baseline gap-1">
              {dict.eyebrow}
              <span className="ellipsis-dot">.</span>
              <span className="ellipsis-dot">.</span>
              <span className="ellipsis-dot">.</span>
            </span>
          </FadeIn>

          <div className="relative w-full min-h-[160px] md:min-h-[260px] flex items-center justify-center">
            {slides.map((slide, idx) => {
              const offset = idx - activeIndex;
              const isActive = offset === 0;
              return (
                <div
                  key={idx}
                  className="absolute inset-0 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: `translateX(${offset * 56}px)`,
                    pointerEvents: isActive ? 'auto' : 'none'
                  }}
                >
                  <h3 className="text-center max-w-[900px] mx-auto text-[clamp(1.8rem,5vw,4rem)] font-black tracking-[-0.02em] leading-[1.15] text-[#E6EDF3] text-balance">
                    {isActive ? (
                      <GlitchText key={idx} text={slide} highlightColor="#4DA3FF" />
                    ) : (
                      slide.replace(/\*/g, '')
                    )}
                  </h3>
                </div>
              );
            })}
          </div>

          <div className="shrink-0 flex justify-center gap-2.5">
            {slides.map((_, idx) => (
              <span
                key={idx}
                className="h-[3px] rounded-full transition-all duration-300"
                style={{
                  width: idx === activeIndex ? 28 : 8,
                  background: idx === activeIndex ? accentColor : 'rgba(230,237,243,0.15)'
                }}
              />
            ))}
          </div>
        </div>

        {/* Scroll cue — desktop only, while on the first slide */}
        <div
          className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 pointer-events-none transition-opacity duration-500"
          style={{ opacity: activeIndex === 0 ? 0.3 : 0 }}
        >
          <span className="font-space-grotesk text-[9px] font-semibold tracking-[0.22em] uppercase">
            SCROLL
          </span>
          <div className="w-[1px] h-[32px] bg-gradient-to-b from-white/50 to-transparent" />
        </div>

        {/* Swipe cue — mobile only, while on the first slide */}
        <div
          className="flex md:hidden absolute bottom-10 left-1/2 -translate-x-1/2 items-center gap-2 pointer-events-none transition-opacity duration-500"
          style={{ opacity: activeIndex === 0 ? 0.3 : 0 }}
        >
          <span className="font-space-grotesk text-[9px] font-semibold tracking-[0.22em] uppercase">
            SWIPE ↔
          </span>
        </div>
      </div>
    </section>
  );
}
