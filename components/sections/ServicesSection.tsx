'use client';

import { useState } from 'react';
import type { Dictionary } from '@/types';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { FadeIn } from '@/components/ui/FadeIn';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';

interface ServicesSectionProps {
  dict: Dictionary['services'];
  accentColor?: string;
  cardRadius?: number;
}

export function ServicesSection({ dict, accentColor = "#4DA3FF", cardRadius = 12 }: ServicesSectionProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const items = dict.items;
  const shown = showAll ? items : items.slice(0, 6);

  return (
    <section
      id="services"
      className="relative z-10 py-20 min-h-screen bg-[#0B0F14] rounded-t-[30px] md:rounded-t-[40px] shadow-[0_-20px_40px_rgba(0,0,0,0.5)] border-t border-white/5"
    >
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,4vw,48px)]">

        <div className="text-center mb-14 flex flex-col items-center gap-3.5">
          <FadeIn>
            <span
              className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase"
              style={{ color: accentColor }}
            >
              {dict.label}
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-black tracking-[-0.02em] leading-[1.05] text-[#E6EDF3] max-w-[600px] text-balance">
              {dict.title}
            </h2>
          </FadeIn>
        </div>

        <LayoutGroup>
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence>
            {shown.map((item, i) => (
              <motion.div
                key={item.title + i}
                layout
                custom={i}
                variants={{
                  hidden: { opacity: 0, filter: 'blur(6px)' },
                  visible: (idx: number) => ({
                    opacity: 1,
                    filter: 'blur(0px)',
                    transition: {
                      duration: 0.6,
                      ease: [0.25, 0.46, 0.45, 0.94],
                      delay: (idx % 6) * 0.06,
                    },
                  }),
                  exit: {
                    opacity: 0,
                    filter: 'blur(4px)',
                    transition: { duration: 0.3, ease: 'easeOut' },
                  },
                }}
                initial="hidden"
                whileInView="visible"
                exit="exit"
                viewport={{ once: true, margin: '-40px' }}
              >
                <SpotlightCard
                  item={item}
                  dimmed={hovered !== null && hovered !== item.title + i}
                  onEnter={() => setHovered(item.title + i)}
                  onLeave={() => setHovered(null)}
                  radius={cardRadius}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div layout className="mt-9 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="py-2.5 px-7 rounded-full border border-white/10 bg-[#0E1218] text-[#E6EDF3] text-[13px] font-medium cursor-pointer transition-colors duration-200 flex items-center gap-2 hover:bg-white/5"
          >
            {showAll ? dict.viewLess : dict.viewMore}
            <ChevronDown
              size={16}
              className="transition-transform duration-300"
              style={{ transform: showAll ? 'rotate(180deg)' : 'none' }}
            />
          </button>
        </motion.div>
        </LayoutGroup>

      </div>
    </section>
  );
}
