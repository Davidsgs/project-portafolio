'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';
const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  twitter: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  behance: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.726zm-7.688-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-2.209 8.061zm-4.683-11.69v2.495h3.583c1.688 0 1.886-2.495-0-2.495H1.781zm0 5.309v2.87h3.744c2.024 0 1.866-2.87 0-2.87H1.781z"/>
    </svg>
  ),
};

interface TeamCardProps {
  member: {
    name: string;
    role: string;
    bio: string;
    avatar: string;
    image?: string;
    color: string;
    links: Record<string, string>;
  };
  index: number;
}

export function TeamCard({ member, index }: TeamCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useInView(ref, 0.1);
  const [hov, setHov] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    setTilt({ rx: (ny - 0.5) * -10, ry: (nx - 0.5) * 10 });
  }, [isMobile]);

  const delay = (index % 3) * 0.12;

  const onEnterCard = () => { setHov(true); };
  const onLeaveCard = () => { setHov(false); if (!isMobile) setTilt({ rx: 0, ry: 0 }); };

  return (
    <div 
      ref={ref}
      className={cn(
        "opacity-0 translate-y-10 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] h-full",
        vis && "opacity-100 translate-y-0"
      )}
      style={{ transitionDelay: `${delay}s` }}
      onMouseMove={onMove}
      onMouseEnter={onEnterCard}
      onMouseLeave={onLeaveCard}
      onTouchStart={onEnterCard}
      onTouchEnd={onLeaveCard}
    >
      <div 
        className={cn(
          "relative overflow-hidden flex flex-row h-full p-5 md:p-7 md:pb-6 rounded-[20px] bg-[#0E1218] border transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]",
          hov ? "border-white/15 -translate-y-2" : "border-white/5 translate-y-0"
        )}
        style={{
          transform: !isMobile ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${hov ? -4 : 0}px)` : undefined,
        }}
      >
        {/* Accent glow */}
        <div 
          className="absolute inset-0 rounded-[20px] pointer-events-none transition-opacity duration-300"
          style={{ 
            background: `radial-gradient(ellipse at 20% 10%, ${member.color}14, transparent 60%)`,
            opacity: hov ? 1 : 0.6
          }} 
        />
        
        {/* Bottom accent line */}
        <div 
          className="absolute bottom-0 left-0 h-[2px] rounded-sm transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ 
            background: `linear-gradient(to right, ${member.color}90, transparent)`,
            width: hov ? '100%' : '0%'
          }} 
        />

        <div className="flex flex-col flex-1 relative z-10">
          {/* Avatar and Name */}
          <div className="flex items-center gap-3 md:gap-3.5 mb-4 md:mb-5">
            <div 
              className="w-[42px] h-[42px] md:w-[52px] md:h-[52px] shrink-0 rounded-full flex items-center justify-center border transition-shadow duration-300"
              style={{ 
                background: `linear-gradient(135deg, ${member.color}30, ${member.color}10)`,
                borderColor: `${member.color}40`,
                boxShadow: hov ? `0 0 20px ${member.color}30` : 'none'
              }}
            >
              <span 
                className="font-poppins text-[13px] md:text-[15px] font-extrabold tracking-tight"
                style={{ color: member.color }}
              >
                {member.avatar}
              </span>
            </div>
            <div>
              <div className="text-[14px] md:text-[15px] font-bold text-[#E6EDF3] leading-snug mb-0.5 md:mb-1">
                {member.name}
              </div>
              <div 
                className="font-space-grotesk text-[9px] md:text-[10px] font-bold tracking-[0.14em] uppercase"
                style={{ color: member.color }}
              >
                {member.role}
              </div>
            </div>
          </div>

          {/* Bio */}
          <p className="text-[12px] md:text-[13px] font-light text-[#E6EDF3]/50 leading-[1.65] flex-1 mb-4 md:mb-5">
            {member.bio}
          </p>

          {/* Social Links */}
          <div className="flex flex-wrap gap-2">
            {Object.entries(member.links).map(([platform, url]) => (
              <a 
                key={platform} 
                href={url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-[28px] h-[28px] md:w-[30px] md:h-[30px] rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 no-underline transition-all duration-200"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `${member.color}18`;
                  e.currentTarget.style.borderColor = `${member.color}40`;
                  e.currentTarget.style.color = member.color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(230,237,243,0.04)';
                  e.currentTarget.style.borderColor = 'rgba(230,237,243,0.08)';
                  e.currentTarget.style.color = 'rgba(230,237,243,0.4)';
                }}
              >
                {SOCIAL_ICONS[platform] || <span className="text-[9px] font-bold">{platform[0].toUpperCase()}</span>}
              </a>
            ))}
          </div>
        </div>

        {/* Right Side Image */}
        <div className="ml-3 md:ml-4 w-[90px] sm:w-[110px] lg:w-[130px] shrink-0 relative z-10 rounded-xl overflow-hidden border border-white/5 bg-[#0B0F14]/50">
          <img 
            src={member.image || '/images/team/valen.png'} 
            alt={member.name}
            className={cn(
              "w-full h-full object-cover transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              hov ? "grayscale-0 opacity-100 scale-105" : "grayscale opacity-75 scale-100"
            )}
            onError={(e) => {
              if (e.currentTarget.src.indexOf('/images/team/valen.png') === -1) {
                e.currentTarget.src = '/images/team/valen.png';
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
