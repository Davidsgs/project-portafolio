import type { Dictionary } from '@/types';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CylinderCarousel } from '@/components/ui/CylinderCarousel';
import { cn } from '@/lib/utils';

interface PortfolioSectionProps {
  dict: Dictionary['portfolio'];
}

export function PortfolioSection({ dict }: PortfolioSectionProps) {
  const marqueeWords = dict.marqueeWords;

  // overflow-x-clip, not hidden: hidden would also clip the cylinder's near cards vertically
  return (
    <section id="portfolio" className="relative z-10 py-28 md:py-36 overflow-x-clip">
      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        <SectionHeader label={dict.label} title={dict.title} index="03" />
      </div>

      {/* Full-bleed cylinder: turns with the scroll, drifts when idle, drag to spin */}
      <CylinderCarousel items={dict.items} t={dict.carousel} />

      {/* Marquee */}
      <div className="marquee-mask mt-24 overflow-hidden py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
            <span
              key={i}
              className={cn(
                'mr-14 text-[clamp(32px,5vw,64px)] font-bold uppercase tracking-[-0.01em] whitespace-nowrap',
                i % 2 ? 'text-[#E6EDF3]/90' : 'marquee-outline'
              )}
            >
              {w}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
