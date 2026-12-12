'use client';

import { useState } from 'react';
import Image from 'next/image';
import { trackPointer } from '@/lib/utils';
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
  total: number;
  onSelect?: () => void;
}

const EASE = 'ease-[cubic-bezier(0.23,1,0.32,1)]';
const HEAD = 56; // px the portrait rises above the card (matches pt-14)
// The figure is clipped to the card's sides and rounded bottom but left open above, so the head breaks the top
// edge while a hover zoom never spills past the sides or the corners
const FIGURE_CLIP = `inset(-${HEAD}px 0 0 0 round 0 0 22px 22px)`;

// "Póster": tall card with the member's giant outlined initials; the cutout portrait (`<image>-bg-removed.webp`)
// stands on the card's bottom edge with the head in front of the top edge. Hover (desktop): photo develops from
// gray to color, a studio backlight in the member's color comes up behind the head, the initials light up.
export function TeamCard({ member: m, index, total, onSelect }: TeamCardProps) {
  const [failed, setFailed] = useState(false);
  const src = failed || !m.image ? '/images/team/default.webp' : m.image.replace('.webp', '-bg-removed.webp');

  return (
    <div
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      onClick={onSelect}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(); } }}
      className="group relative h-full cursor-pointer rounded-[22px] pt-14 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4DA3FF]"
      style={{ '--c': m.color, '--spot': `${m.color}26` } as React.CSSProperties}
    >
      <div onPointerMove={trackPointer} className="glass prism-edge spotlight relative aspect-[4/5] rounded-[22px]">
        {/* Back layer, clipped to the card */}
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden rounded-[22px]">
          <div
            className={`absolute inset-0 opacity-50 transition-opacity duration-700 ${EASE} md:group-hover:opacity-100`}
            style={{ background: `radial-gradient(60% 45% at 50% 28%, ${m.color}40, transparent 70%), radial-gradient(80% 60% at 50% 100%, ${m.color}26, transparent 70%)` }}
          />
          <div
            className={`absolute -left-2 top-3 font-bold leading-none tracking-[-0.06em] text-transparent transition-[translate,-webkit-text-stroke-color] duration-700 ${EASE} [-webkit-text-stroke:1.5px_rgba(230,237,243,0.14)] md:group-hover:translate-x-2 md:group-hover:[-webkit-text-stroke-color:color-mix(in_srgb,var(--c)_55%,transparent)]`}
            style={{ fontSize: 'clamp(150px,15vw,210px)' }}
          >
            {m.avatar}
          </div>
        </div>

        {/* Portrait: in front of the card's hairline (z-[1]) so the head crosses the top edge cleanly */}
        <div className="absolute inset-x-0 bottom-0 z-[1]" style={{ top: -HEAD, clipPath: FIGURE_CLIP }}>
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-width: 767px) 130vw, 560px"
            onError={() => setFailed(true)}
            className={`origin-bottom object-cover object-top transition-[scale,filter] duration-700 ${EASE} md:grayscale md:group-hover:scale-[1.04] md:group-hover:grayscale-0`}
          />
        </div>
        {/* Sides and bottom of the hairline again, over the portrait (the top stays under the head) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] rounded-[22px] border border-white/10 border-t-transparent" />

        <span aria-hidden="true" className="absolute right-5 top-5 z-[2] font-space-grotesk text-[11px] font-bold tracking-[0.2em] md:right-6 md:top-6" style={{ color: m.color }}>
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <div className="absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-2.5 rounded-b-[22px] bg-gradient-to-t from-[#0B0F14] from-45% via-[#0B0F14]/85 to-transparent p-5 pt-20 md:p-6 md:pt-24">
          <div>
            <div className="text-[19px] font-semibold leading-snug tracking-[-0.01em] text-[#F2F6FA]">{m.name}</div>
            <div className="mt-1 font-space-grotesk text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: m.color }}>{m.role}</div>
          </div>
          <p className="t-body line-clamp-2 text-[14.5px]"><Rich text={m.bio} /></p>
          {/* Row kept even without links, so names line up across cards */}
          <div className="flex min-h-[30px] flex-wrap gap-2">
              {Object.entries(m.links).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.name}: ${platform}`}
                  onClick={(e) => e.stopPropagation()}
                  className="glass-chip flex h-[30px] w-[30px] items-center justify-center rounded-lg text-[#E6EDF3] no-underline transition-colors duration-200 hover:border-[color-mix(in_srgb,var(--c)_45%,transparent)] hover:bg-[color-mix(in_srgb,var(--c)_14%,transparent)] hover:text-[var(--c)]"
                >
                  {SOCIAL_ICONS[platform] || <span className="text-[11px] font-bold">{platform[0].toUpperCase()}</span>}
                </a>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
