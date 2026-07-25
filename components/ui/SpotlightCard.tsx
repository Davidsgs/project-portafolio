'use client';

import { useRef, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import {
  DraftingCompass, Handshake, Code2, Bot, MonitorCog,
  ChartLine, RefreshCw, ShieldCheck, Sparkles, Box,
  type LucideProps,
} from 'lucide-react';
import type { FC } from 'react';

const ICON_MAP: Record<string, FC<LucideProps>> = {
  DraftingCompass, Handshake, Code2, Bot, MonitorCog,
  ChartLine, RefreshCw, ShieldCheck, Sparkles, Box,
};

interface SpotlightCardProps {
  item: {
    icon: string;
    color: string;
    title: string;
    desc: string;
  };
  dimmed?: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
  radius?: number;
}

export function SpotlightCard({ item, dimmed, onEnter, onLeave, radius = 12 }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glowing, setGlowing] = useState(false);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    setTilt({ rx: (ny - 0.5) * -8, ry: (nx - 0.5) * 8 });
  }, []);

  const onEnterCard = () => { 
    setGlowing(true); 
    if (onEnter) onEnter(); 
  };
  
  const onLeaveCard = () => { 
    if (window.innerWidth >= 768) setTilt({ rx: 0, ry: 0 }); 
    setGlowing(false); 
    if (onLeave) onLeave(); 
  };

  const iconKey = item.icon.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
  const IconComponent = ICON_MAP[iconKey] ?? Box;

  return (
    <div 
      ref={cardRef} 
      className={cn(
        "relative overflow-hidden cursor-default transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group",
        "bg-[#0E1218] p-7",
        glowing ? "border-white/10" : "border-white/5",
        "border",
        dimmed ? "opacity-45 scale-[0.97]" : "opacity-100 scale-100"
      )}
      style={{ 
        borderRadius: radius,
        transform: tilt.rx !== 0 || tilt.ry !== 0 ? `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${dimmed ? 0.97 : 1})` : `scale(${dimmed ? 0.97 : 1})`
      }}
      onMouseMove={onMove} 
      onMouseEnter={onEnterCard} 
      onMouseLeave={onLeaveCard}
      onTouchStart={onEnterCard}
      onTouchEnd={onLeaveCard}
    >
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ 
          borderRadius: radius, 
          background: `radial-gradient(ellipse at 15% 15%, ${item.color}12, transparent 60%)` 
        }} 
      />
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-350" 
        style={{ 
          borderRadius: radius, 
          background: `radial-gradient(ellipse at 15% 15%, ${item.color}28, transparent 55%)`,
          opacity: glowing ? 1 : 0 
        }} 
      />
      
      {/* Shimmer effect */}
      <div className="absolute inset-y-0 left-0 w-[40%] bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-[100%] -skew-x-[12deg] group-hover:animate-shimmer" />
      
      <div
        className="relative z-10 w-[42px] h-[42px] rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          background: `${item.color}16`,
          boxShadow: `inset 0 0 0 1px ${item.color}28`,
          transform: glowing ? 'scale(1.12) rotate(-4deg)' : 'scale(1) rotate(0deg)'
        }}
      >
        <IconComponent size={17} strokeWidth={1.9} color={item.color} />
      </div>
      
      <div className="relative z-10">
        <h3 className="text-[15px] font-semibold text-[#E6EDF3] mb-2 leading-tight">
          {item.title}
        </h3>
        <p className="text-[13px] font-light text-[#E6EDF3] leading-relaxed">
          {item.desc}
        </p>
      </div>
      
      <div 
        className="absolute bottom-0 left-0 h-[2px] rounded-sm transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ 
          background: `linear-gradient(to right, ${item.color}80, transparent)`, 
          width: glowing ? '100%' : '0%' 
        }} 
      />
    </div>
  );
}
