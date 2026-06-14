'use client';

import { useState, useEffect, useRef } from 'react';
import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { BeamsCanvas } from '@/components/ui/BeamsCanvas';
import { ArrowRight } from 'lucide-react';
import { BlurReveal } from '@/components/ui/BlurReveal';

interface HeroSectionProps {
  dict: Dictionary['hero'];
  accentColor?: string;
  heroStyle?: 'video' | 'text';
}

export function HeroSection({ dict, accentColor = "#4DA3FF", heroStyle = 'text' }: HeroSectionProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [mounted, setMounted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoLoaded) {
      const timer = setTimeout(() => setMounted(false), 500);
      return () => clearTimeout(timer);
    }
  }, [videoLoaded]);

  useEffect(() => {
    // Check if the video is already loaded from cache
    if (videoRef.current && videoRef.current.readyState >= 2) {
      setVideoLoaded(true);
    }

    // Safety timeout: dismiss loading state after 800ms anyway
    const timer = setTimeout(() => {
      setVideoLoaded(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="sticky top-0 z-[1] h-screen flex items-center justify-center overflow-hidden bg-[#0B0F14]"
    >
      {mounted && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0F14] transition-all duration-500 ease-out ${videoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
        >
          {/* Futuristic Spinner */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-full border-2 border-t-transparent border-b-transparent animate-spin"
              style={{ borderColor: `${accentColor}20`, borderTopColor: accentColor, borderBottomColor: accentColor, animationDuration: '1.5s' }}
            />
            <div
              className="absolute inset-2 rounded-full border border-r-transparent border-l-transparent animate-[spin_1s_linear_infinite_reverse]"
              style={{ borderColor: '#00D1B2', borderRightColor: 'transparent', borderLeftColor: 'transparent' }}
            />
            <div
              className="w-4 h-4 rounded-full animate-pulse"
              style={{
                background: accentColor,
                boxShadow: `0 0 20px ${accentColor}, 0 0 40px ${accentColor}`
              }}
            />
          </div>
          <span className="mt-6 font-space-grotesk text-[10px] tracking-[0.25em] text-[#E6EDF3]/60 uppercase animate-pulse">
            Noster Labs
          </span>
        </div>
      )}
      <BeamsCanvas />

      {/* Radial overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 65%, rgba(77,163,255,0.07) 0%, rgba(0,209,178,0.03) 45%, transparent 65%)'
        }}
      />
      <div className="absolute bottom-0 left-0 w-full h-[120px] bg-gradient-to-t from-[#0B0F14] to-transparent z-[2] pointer-events-none" />

      <div className="relative z-[2] w-full max-w-[1200px] mx-auto px-[clamp(20px,5vw,64px)] pt-[100px] pb-[60px] flex flex-col items-center">

        {/* Eyebrow */}
        <FadeIn delay={0.1} className="mb-6">
          <span className="inline-flex items-center gap-2.5 font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase text-[#E6EDF3] py-1.5 px-4 rounded-full border border-white/10 bg-white/5">
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
            />
            {dict.eyebrow}
          </span>
        </FadeIn>

        {/* Video logo OR text heading */}
        {heroStyle === 'video' ? (
          <div className="w-[94vw] md:w-[min(88vw,820px)] mb-0" style={{ aspectRatio: '400/70' }}>
            {videoError ? (
              <img
                src="/logo.svg"
                alt="Noster Labs"
                className="w-full h-full object-contain"
                style={{ filter: `drop-shadow(0 0 80px ${accentColor}40)` }}
              />
            ) : (
              <video
                ref={videoRef}
                src="/videos/logo-video-alt.webm"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                width={400}
                height={70}
                {...({ fetchPriority: "high" } as any)}
                onLoadedData={() => setVideoLoaded(true)}
                onError={() => { setVideoError(true); setVideoLoaded(true); }}
                className="w-full h-full object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] pointer-events-none block"
                style={{ filter: `drop-shadow(0 0 80px ${accentColor}40)` }}
              />
            )}
            <h1 className="hidden">
              {dict.h1a} {dict.h1b} {dict.h1c}
            </h1>
          </div>
        ) : (
          <div className="text-center mb-4">
            <h1 className="text-[clamp(3.2rem,8vw,6.5rem)] font-black text-[#E6EDF3] tracking-[-0.03em] leading-[0.95] text-balance">
              {dict.h1a}{' '}
              <span
                style={{ color: accentColor, filter: `drop-shadow(0 0 28px ${accentColor}55)` }}
              >
                {dict.h1b}
              </span>
              {' '}{dict.h1c}
            </h1>
          </div>
        )}

        {/* Title */}
        <div className="text-center mb-9 max-w-[640px]" style={{ marginTop: heroStyle === 'video' ? 24 : 24 }}>
          <BlurReveal
            text={dict.body}
            as="h2"
            className="text-[clamp(1rem,1.8vw,1.4rem)] font-medium text-[#E6EDF3] leading-[1.5] tracking-[0.01em]"
            delay={0.5}
            wordDelay={0.07}
          />
        </div>

        {/* CTAs */}
        <FadeIn delay={0.5} className="flex gap-3.5 flex-wrap justify-center">
          <a
            href="#contact"
            className="text-[#0B0F14] py-3.5 px-8 rounded-full border-none cursor-pointer text-[14px] font-bold tracking-[0.04em] font-poppins flex items-center gap-2 transition-all duration-200 no-underline hover:scale-105"
            style={{
              background: accentColor,
              boxShadow: `0 0 25px ${accentColor}30`
            }}
          >
            {dict.cta1}
            <ArrowRight size={18} />
          </a>
          <a
            href="#portfolio"
            className="bg-transparent text-[#E6EDF3] py-3.5 px-8 rounded-full border border-white/15 cursor-pointer text-[14px] font-medium font-poppins transition-all duration-200 no-underline hover:bg-white/5 hover:border-white/30"
          >
            {dict.cta2}
          </a>
        </FadeIn>

        {/* Scroll indicator */}
        <div className="mt-[60px] flex flex-col items-center gap-2 opacity-30">
          <span className="font-space-grotesk text-[9px] font-semibold tracking-[0.22em] uppercase">
            SCROLL
          </span>
          <div className="w-[1px] h-[32px] bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
