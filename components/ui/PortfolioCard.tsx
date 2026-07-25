'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PortfolioCardProps {
  item: {
    title: string;
    cat: string;
    desc: string;
    link?: string;
    img: string;
    placeholder?: boolean;
  };
  accentColor?: string;
  radius?: number;
}

export function PortfolioCard({ item, accentColor = "#00D1B2", radius = 12 }: PortfolioCardProps) {
  const [hov, setHov] = useState(false);

  return (
    <div
      className={cn(
        "h-full bg-[#0E1218] border overflow-hidden transition-all duration-300",
        hov ? "border-white/15 -translate-y-1" : "border-white/5 translate-y-0",
        item.link ? "cursor-pointer" : "cursor-default"
      )}
      style={{ borderRadius: radius }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onTouchStart={() => setHov(true)}
      onTouchEnd={() => setHov(false)}
    >
      <a
        href={item.link || '#'}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => { if (!item.link || item.placeholder) e.preventDefault(); }}
        className="flex flex-col h-full no-underline"
      >
        <div className="relative aspect-4/3 overflow-hidden bg-[#0B0F14]">
          <img
            src={item.img}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className={cn(
              "w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
              hov ? "scale-105" : "scale-100",
              item.placeholder ? "opacity-45" : "opacity-100"
            )} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/70 via-[#0B0F14]/10 to-transparent" />
          
          {item.placeholder && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-[#0B0F14]/70 border border-white/10 rounded-full px-4 py-2 font-space-grotesk text-[10px] font-bold tracking-[0.15em] text-[#E6EDF3] uppercase">
                Próximamente
              </div>
            </div>
          )}
          
          {item.link && !item.placeholder && (
            <div
              className="absolute inset-0 flex items-center justify-center transition-[clip-path] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                background: `${accentColor}22`,
                clipPath: hov ? 'circle(75% at 50% 50%)' : 'circle(0% at 50% 50%)'
              }}
            >
              <div className="w-[44px] h-[44px] rounded-full bg-[#0B0F14]/70 backdrop-blur-md border border-white/20 flex items-center justify-center">
                <ExternalLink size={16} className="text-[#E6EDF3]" />
              </div>
            </div>
          )}
        </div>
        
        <div className="p-5 md:p-6 flex flex-col flex-1">
          <span
            className="font-space-grotesk text-[10px] font-bold tracking-[0.15em] uppercase block mb-2"
            style={{ color: accentColor }}
          >
            {item.cat}
          </span>
          <h3 className="text-[17px] font-extrabold text-[#E6EDF3] mb-2 leading-[1.2]">
            {item.title}
          </h3>
          <p className="text-[13px] font-light text-[#E6EDF3] leading-[1.6] line-clamp-2">
            {item.desc}
          </p>
        </div>
      </a>
    </div>
  );
}
