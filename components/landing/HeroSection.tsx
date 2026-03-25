"use client";
import React from 'react';
import BeamsBackground from '../kokonutui/beams-background';

export default function HeroSection({ dict }: { dict: any }) {
  return (
    <section className="relative min-h-screen w-full" id="hero">
      <BeamsBackground className="absolute inset-0 z-0 bg-[#0B0F14]">
        <div className="flex flex-col items-center justify-center text-center gap-6 z-20">
          <video
            src="/videos/logo-video-alt.webm"
            autoPlay
            loop
            muted
            playsInline
            className="w-64 h-64 md:w-96 md:h-96 object-contain drop-shadow-[0_0_60px_rgba(77,163,255,0.4)] pointer-events-none"
          />
          <h2 className="text-[#4DA3FF] text-xl md:text-3xl font-medium tracking-widest mt-2 uppercase drop-shadow-[0_0_15px_rgba(77,163,255,0.7)]">
            {dict.subtitle}
          </h2>
        </div>
      </BeamsBackground>
    </section>
  );
}
