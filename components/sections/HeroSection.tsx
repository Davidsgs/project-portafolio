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
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [ctaHover, setCtaHover] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const onCtaMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.innerWidth < 768) return;
    const r = e.currentTarget.getBoundingClientRect();
    setMagnet({
      x: (e.clientX - r.left - r.width / 2) * 0.35,
      y: (e.clientY - r.top - r.height / 2) * 0.35,
    });
  };

  const onCtaLeave = () => {
    setMagnet({ x: 0, y: 0 });
    setCtaHover(false);
  };

  useEffect(() => {
    if (videoLoaded) {
      const timer = setTimeout(() => setMounted(false), 700);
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
          className={`fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-xl bg-[#0B0F14]/50 transition-all duration-700 ease-out ${
            videoLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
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

      <div className="relative z-[2] w-full max-w-[1200px] mx-auto px-[clamp(20px,5vw,64px)] pt-[clamp(56px,9vh,100px)] pb-[clamp(28px,7vh,60px)] flex flex-col items-center">

        {/* Eyebrow */}
        <FadeIn delay={0.1} className="mb-[clamp(0px,0.6vh,24px)]">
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
        <div className="text-center mb-[clamp(20px,4vh,36px)] max-w-[640px]" style={{ marginTop: heroStyle === 'video' ? 24 : 24 }}>
          <BlurReveal
            text={dict.body}
            as="h2"
            className="text-[clamp(1rem,1.8vw,1.4rem)] font-medium text-[#E6EDF3] leading-[1.5] tracking-[0.01em]"
            delay={0.5}
            wordDelay={0.13}
          />
        </div>

        {/* CTAs */}
        <FadeIn delay={0.5} className="flex gap-3.5 flex-wrap justify-center">
          <a
            href="#contact"
            onMouseMove={onCtaMove}
            onMouseEnter={() => setCtaHover(true)}
            onMouseLeave={onCtaLeave}
            className="text-[#0B0F14] py-3.5 px-8 rounded-full border-none cursor-pointer text-[14px] font-bold tracking-[0.04em] font-poppins flex items-center gap-2 transition-transform duration-200 ease-out no-underline"
            style={{
              background: accentColor,
              boxShadow: `0 0 25px ${accentColor}30`,
              transform: `translate(${magnet.x}px, ${magnet.y}px) scale(${ctaHover ? 1.05 : 1})`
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
        <div className="mt-[clamp(24px,6vh,60px)] flex flex-col items-center gap-2 opacity-30">
          <span className="font-space-grotesk text-[9px] font-semibold tracking-[0.22em] uppercase">
            SCROLL
          </span>
          <div className="w-[1px] h-[32px] bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
