'use client';

import { useRef, useState } from 'react';
import type { Dictionary } from '@/types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { GridFloor } from '@/components/ui/Backdrops';

interface ServicesSectionProps {
  dict: Dictionary['services'];
}

const EASE = [0.23, 1, 0.32, 1] as const;

// Moves the glow layer itself (composite-only) rather than writing an inherited CSS variable on
// the section, which would restyle every card on each pointer move.
function moveGlow(e: React.PointerEvent<HTMLElement>) {
  const glow = e.currentTarget.querySelector<HTMLElement>('.cursor-glow');
  if (!glow) return;
  const r = e.currentTarget.getBoundingClientRect();
  glow.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0)`;
}

export function ServicesSection({ dict }: ServicesSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? dict.items : dict.items.slice(0, 6);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // No layout animation here: scaling the grid + glass cards while the section doubles in height
  // (single column on mobile) made the cards flicker. Extra cards just fade in; on collapse the
  // page is shifted so the button stays under the finger instead of the user being dropped 6 cards down.
  const toggle = () => {
    const btn = toggleRef.current;
    const before = btn?.getBoundingClientRect().top ?? 0;
    setShowAll(!showAll);
    if (showAll && btn) {
      requestAnimationFrame(() => window.scrollBy({ top: btn.getBoundingClientRect().top - before, behavior: 'instant' }));
    }
  };

  return (
    <section id="services" className="relative z-10 py-28 md:py-36 overflow-hidden" onPointerMove={moveGlow}>
      <GridFloor />

      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        <SectionHeader label={dict.label} title={dict.title} index="01" />

        <div className="dim-siblings grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {shown.map((item, i) => (
            <motion.div
              key={item.title + i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: (i % 6) * 0.05 } }}
              viewport={{ once: true, margin: '-40px' }}
            >
              <SpotlightCard item={item} index={i} />
            </motion.div>
          ))}
        </div>

        {dict.items.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              ref={toggleRef}
              onClick={toggle}
              aria-expanded={showAll}
              className="btn-glass glass-chip h-11 px-6 text-[14px] font-medium cursor-pointer"
            >
              {showAll ? dict.viewLess : dict.viewMore}
              <ChevronDown
                size={16}
                className="transition-transform duration-300"
                style={{ transform: showAll ? 'rotate(180deg)' : 'none' }}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
