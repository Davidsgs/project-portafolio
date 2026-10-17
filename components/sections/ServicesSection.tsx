'use client';

import type { Dictionary } from '@/types';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { GridFloor } from '@/components/ui/Backdrops';
import { ServicesMap } from '@/components/ui/ServicesMap';

// Moves the glow layer itself (composite-only) rather than writing an inherited CSS variable on
// the section, which would restyle every card on each pointer move.
function moveGlow(e: React.PointerEvent<HTMLElement>) {
  const glow = e.currentTarget.querySelector<HTMLElement>('.cursor-glow');
  if (!glow) return;
  const r = e.currentTarget.getBoundingClientRect();
  glow.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0)`;
}

export function ServicesSection({ dict }: { dict: Dictionary['services'] }) {
  return (
    <section id="services" className="relative z-10 py-28 md:py-36 overflow-hidden" onPointerMove={moveGlow}>
      <GridFloor />

      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        <SectionHeader label={dict.label} title={dict.title} index="01" />
        <ServicesMap groups={dict.groups} label={dict.label} />
      </div>
    </section>
  );
}
