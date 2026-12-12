'use client';

import { useState } from 'react';
import type { Dictionary } from '@/types';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TeamCard } from '@/components/ui/TeamCard';
import { TeamMemberModal } from '@/components/ui/TeamMemberModal';
import { HalftoneReveal, PALETTES } from '@/components/ui/Halftone';

interface TeamSectionProps {
  dict: Dictionary['team'];
}

export function TeamSection({ dict }: TeamSectionProps) {
  const members = dict.members;
  const [selected, setSelected] = useState<(typeof members)[number] | null>(null);

  return (
    <section
      id="team"
      className="relative z-10 py-28 md:py-36 overflow-hidden"
    >

      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)] relative z-10">
        <SectionHeader label={dict.label} title={dict.title} body={dict.body} index="05" />

        {/* Same cards render on both layouts; only the grid changes. Each one comes in with the halftone wave */}
        <div className="dim-siblings grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-8">
          {members.map((m, i) => (
            <HalftoneReveal key={m.name} colors={PALETTES.violet} delay={(i % 3) * 0.12} className="h-full">
              <TeamCard member={m} index={i} total={members.length} onSelect={() => setSelected(m)} />
            </HalftoneReveal>
          ))}
        </div>

      </div>

      <TeamMemberModal member={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
