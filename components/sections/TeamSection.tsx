'use client';

import { useState, useEffect } from 'react';
import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { TeamCard } from '@/components/ui/TeamCard';

interface TeamSectionProps {
  dict: Dictionary['team'];
}

export function TeamSection({ dict }: TeamSectionProps) {
  const [isMobile, setIsMobile] = useState(true);
  
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const members = dict.members;

  return (
    <section 
      id="team" 
      className="relative z-10 pt-[110px] pb-[100px] border-t border-white/5 bg-[#0B0F14] overflow-hidden"
    >
      {/* Accent glows */}
      <div 
        className="absolute top-[5%] left-[10%] w-[500px] h-[500px] blur-[120px] rounded-full pointer-events-none"
        style={{ background: 'rgba(66,63,146,0.06)' }} 
      />
      <div 
        className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] blur-[120px] rounded-full pointer-events-none"
        style={{ background: 'rgba(0,209,178,0.05)' }} 
      />

      <div className="max-w-[1440px] mx-auto px-[clamp(20px,4vw,48px)] relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 flex flex-col items-center gap-3.5">
          <FadeIn>
            <span className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase text-[#4DA3FF]">
              {dict.label}
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-black tracking-[-0.02em] leading-[1.05] text-[#E6EDF3] text-balance">
              {dict.title}
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[16px] font-light text-[#E6EDF3]/45 max-w-[560px] leading-[1.7] text-balance">
              {dict.body}
            </p>
          </FadeIn>
        </div>

        {/* Desktop grid */}
        {!isMobile && (
          <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {members.map((m, i) => (
              <TeamCard key={m.name} member={m} index={i} />
            ))}
          </div>
        )}

        {/* Mobile horizontal scroll */}
        {isMobile && (
          <div className="flex md:hidden gap-4 overflow-x-auto overflow-y-hidden snap-x snap-mandatory hide-scrollbar py-6 -my-6 px-1">
            {members.map((m, i) => (
              <div key={m.name} className="snap-start flex-[0_0_88vw] max-w-[360px] h-auto flex flex-col">
                <TeamCard member={m} index={i} />
              </div>
            ))}
          </div>
        )}
        
      </div>
    </section>
  );
}
