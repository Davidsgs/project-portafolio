'use client';

import { useRef, useState } from 'react';
import type { Dictionary } from '@/types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { GridFloor } from '@/components/ui/Backdrops';

interface ServicesSectionProps {
  dict: Dictionary['services'];
}

const EASE = [0.23, 1, 0.32, 1] as const;
const VISIBLE = 6;
// Collapse: extra cards leave last-first, then they're unmounted
const OUT_STAGGER = 0.05;
const OUT_DURATION = 0.22;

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
  const [closing, setClosing] = useState(false);
  const shown = showAll ? dict.items : dict.items.slice(0, VISIBLE);
  const extra = dict.items.length - VISIBLE;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  // No layout animation here: scaling the grid + glass cards while the section doubles in height
  // (single column on mobile) made the cards flicker. Extra cards just fade in; on collapse the
  // page is shifted so the button stays under the finger instead of the user being dropped 6 cards down.
  // Collapsing first plays the extra cards' exit, then unmounts them.
  const collapse = () => {
    const btn = toggleRef.current;
    const before = btn?.getBoundingClientRect().top ?? 0;
    setShowAll(false);
    setClosing(false);
    if (btn) requestAnimationFrame(() => window.scrollBy({ top: btn.getBoundingClientRect().top - before, behavior: 'instant' }));
  };
  const toggle = () => {
    if (closing) return;
    if (!showAll) return setShowAll(true);
    if (reduce) return collapse();
    setClosing(true);
    setTimeout(collapse, ((extra - 1) * OUT_STAGGER + OUT_DURATION) * 1000 + 30);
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
              {/* Separate layer for the exit, so it doesn't fight whileInView on the parent */}
              <motion.div
                className="h-full"
                animate={closing && i >= VISIBLE
                  ? { opacity: 0, y: 14, scale: 0.97, transition: { duration: OUT_DURATION, ease: 'easeIn', delay: (dict.items.length - 1 - i) * OUT_STAGGER } }
                  : { opacity: 1, y: 0, scale: 1 }}
              >
                <SpotlightCard item={item} index={i} />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {extra > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              ref={toggleRef}
              onClick={toggle}
              aria-expanded={showAll}
              className="btn-glass glass-chip h-11 px-6 text-[14px] font-medium cursor-pointer"
            >
              {showAll && !closing ? dict.viewLess : dict.viewMore}
              <ChevronDown
                size={16}
                className="transition-transform duration-300"
                style={{ transform: showAll && !closing ? 'rotate(180deg)' : 'none' }}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
