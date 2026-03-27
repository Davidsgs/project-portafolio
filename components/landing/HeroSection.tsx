"use client";
import React from 'react';
import BeamsBackground from '../kokonutui/beams-background';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function HeroSection({ dict }: { dict: any }) {
  return (
    <section id="hero" className="relative sticky top-0 z-0">
      {/* BeamsBackground ya tiene min-h-screen w-full overflow-hidden;
          no lo ponemos absolute para que no luche con su propio `relative` */}
      <BeamsBackground intensity="strong">
        <div className="flex flex-col items-center justify-start w-full mt-[-16vh] md:mt-[-10vh]">

          {/* LOGO ANIMADO
              mobile  : 92 vw (casi full width)
              desktop : 65 vw con máximo de ~1100px   */}
          <div className="w-[92vw] md:w-[65vw] max-w-[1100px]">
            <video
              src="/videos/logo-video-alt.webm"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto object-contain [filter:drop-shadow(0_10px_20px_rgba(0,0,0,0.9))_drop-shadow(0_0_80px_rgba(77,163,255,0.35))] pointer-events-none"
            />
          </div>

          {/* TEXTO — pegado justo debajo del video */}
          <div className="w-[92vw] md:w-[65vw] max-w-[1100px] -mt-2 flex justify-center">
            <p className="text-center text-[#E6EDF3] font-bold tracking-[0.20em] uppercase text-lg md:text-3xl lg:text-6xl">
              {dict.subtitle}
              <span className="text-[#4DA3FF] drop-shadow-[0_0_20px_rgba(77,163,255,0.6)]">{dict.subtitle_highlighted}</span>
            </p>
          </div>

        </div>
      </BeamsBackground>

      {/* Gradient transition to ServicesSection */}
      <div className="absolute bottom-0 left-0 w-full h-[15vh] md:h-[25vh] bg-gradient-to-t from-[#0B0F14] to-transparent pointer-events-none z-10" />
    </section>
  );
}
