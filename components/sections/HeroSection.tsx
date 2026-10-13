'use client';

import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { BeamsCanvas } from '@/components/ui/BeamsCanvas';
import { ArrowRight } from 'lucide-react';
import { BlurReveal } from '@/components/ui/BlurReveal';

interface HeroSectionProps {
  dict: Dictionary['hero'];
}

export function HeroSection({ dict }: HeroSectionProps) {
  return (
    <section id="hero" className="relative z-[1] min-h-[640px] h-svh flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]">
        <BeamsCanvas />
        <div className="bg-grid" />
      </div>

      {/* Glow pooled behind the logo */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(900px,120vw)] aspect-[2/1] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(77,163,255,0.22), rgba(66,63,146,0.12) 40%, transparent 70%)' }}
      />

      <div className="relative z-[2] w-full max-w-[1200px] mx-auto px-[clamp(20px,5vw,64px)] py-24 flex flex-col items-center text-center">
        <FadeIn delay={0.1} className="mb-7">
          <span className="t-label glass-chip inline-flex items-center gap-2.5 text-[#E6EDF3] py-2 px-4 rounded-full">
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inset-0 rounded-full bg-[#00D1B2] animate-ring-pulse" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-[#00D1B2]" />
            </span>
            {dict.eyebrow}
          </span>
        </FadeIn>

        {/* Width is also capped by viewport height (3.77 = 400/106) so short screens like 1280x720 fit the
            whole hero; never below 280px */}
        <div className="w-[92vw] md:w-[clamp(280px,calc((100svh-470px)*3.77),min(88vw,820px))]" style={{ aspectRatio: '400/106' }}>
          {/* SMIL-animated logo; reduced-motion users get the static one */}
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet="/logo.svg?v=2" />
            <img
              src="/videos/loop-animado.svg"
              alt="Noster Labs"
              width={400}
              height={106}
              fetchPriority="high"
              className="w-full h-full object-contain pointer-events-none block drop-shadow-[0_0_80px_rgba(77,163,255,0.25)]"
            />
          </picture>
          <h1 className="sr-only">
            {dict.h1a} {dict.h1b} {dict.h1c}
          </h1>
        </div>

        <div className="mt-7 mb-9 max-w-[600px]">
          <BlurReveal
            text={dict.body}
            as="h2"
            className="text-[clamp(1.1rem,1.7vw,1.375rem)] font-normal text-[#E6EDF3]/85 leading-[1.5] tracking-[-0.01em] text-balance"
            delay={0.4}
            wordDelay={0.06}
          />
        </div>

        <FadeIn delay={0.5} className="flex gap-3 flex-wrap justify-center">
          <a href="#contact" className="btn-prism h-[52px] px-8 text-[15px] tracking-[0.01em] no-underline">
            <span className="sweep" aria-hidden="true"><span /></span>
            {dict.cta1}
            <ArrowRight size={17} />
          </a>
          <a href="#portfolio" className="btn-glass glass-chip h-[52px] px-8 text-[15px] font-medium no-underline">
            {dict.cta2}
          </a>
        </FadeIn>
      </div>

      {/* Scroll cue: a light dropping down a hairline */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 z-[2] [@media(max-height:700px)]:hidden">
        <span className="font-space-grotesk text-[11px] font-semibold tracking-[0.3em] uppercase text-[#E6EDF3]/60">
          Scroll
        </span>
        <div className="relative w-px h-10 bg-white/10 overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-[#4DA3FF] animate-[scroll-cue_2.2s_cubic-bezier(0.65,0,0.35,1)_infinite]" />
        </div>
      </div>

    </section>
  );
}
