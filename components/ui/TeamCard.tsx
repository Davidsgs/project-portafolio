'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useInView } from '@/hooks/useInView';
import { cn, trackPointer } from '@/lib/utils';
import { SOCIAL_ICONS } from '@/lib/socialIcons';
import { Rich } from '@/components/ui/Rich';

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
  onSelect?: () => void;
}

export function TeamCard({ member, index, onSelect }: TeamCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const vis = useInView(ref, 0.1);
  const [failed, setFailed] = useState(false);

  return (
    <div
      ref={ref}
      className={cn(
        'h-full transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
        vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      )}
      style={{ transitionDelay: `${(index % 3) * 0.08}s`, '--c': member.color, '--spot': `${member.color}22` } as React.CSSProperties}
    >
      <div
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        onClick={onSelect}
        onPointerMove={trackPointer}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(); } }}
        className="group glass prism-edge spotlight relative overflow-hidden flex flex-row h-full p-5 md:p-6 rounded-[22px] cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:hover:-translate-y-1 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#4DA3FF]"
      >
        <div className="flex flex-col flex-1 relative z-10 min-w-0">
          <div className="flex items-center gap-3 mb-4">
            <div
              className="w-11 h-11 md:w-12 md:h-12 shrink-0 rounded-full flex items-center justify-center border transition-shadow duration-300 md:group-hover:shadow-[0_0_24px_color-mix(in_srgb,var(--c)_40%,transparent)]"
              style={{
                background: `linear-gradient(135deg, ${member.color}35, ${member.color}0a)`,
                borderColor: `${member.color}45`,
              }}
            >
              <span className="text-[14px] font-bold tracking-tight" style={{ color: member.color }}>
                {member.avatar}
              </span>
            </div>
            <div className="min-w-0">
              <div className="text-[16px] font-semibold text-[#F2F6FA] leading-snug">
                {member.name}
              </div>
              <div className="font-space-grotesk text-[11px] font-bold tracking-[0.12em] uppercase" style={{ color: member.color }}>
                {member.role}
              </div>
            </div>
          </div>

          <p className="t-body text-[14px] line-clamp-3 flex-1 mb-4">
            <Rich text={member.bio} />
          </p>

          <div className="flex flex-wrap gap-2 min-h-[30px]">
            {Object.entries(member.links).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={platform}
                onClick={(e) => e.stopPropagation()}
                className="w-[30px] h-[30px] rounded-lg glass-chip flex items-center justify-center text-[#E6EDF3] no-underline transition-colors duration-200 hover:text-[var(--c)] hover:border-[color-mix(in_srgb,var(--c)_45%,transparent)] hover:bg-[color-mix(in_srgb,var(--c)_14%,transparent)]"
              >
                {SOCIAL_ICONS[platform] || <span className="text-[11px] font-bold">{platform[0].toUpperCase()}</span>}
              </a>
            ))}
          </div>
        </div>

        <div className="ml-4 w-[96px] sm:w-[110px] lg:w-[120px] shrink-0 relative z-10 rounded-2xl overflow-hidden border border-white/10 bg-[#0B0F14]/50">
          {/* Box is ~100x220 css px with object-cover on a square photo, so the needed width is the
              box *height* (~210px): 220px css gets 750w at 3x DPR, decoding ~5x fewer pixels than the 1664px originals */}
          <Image
            src={failed ? '/images/team/default.webp' : member.image || '/images/team/default.webp'}
            alt={member.name}
            fill
            sizes="220px"
            onError={() => setFailed(true)}
            className="object-cover grayscale opacity-80 transition-[filter,opacity,scale] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] md:group-hover:grayscale-0 md:group-hover:opacity-100 md:group-hover:scale-105"
          />
        </div>
      </div>
    </div>
  );
}
