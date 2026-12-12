import type { Dictionary } from '@/types';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CylinderCarousel } from '@/components/ui/CylinderCarousel';
import { CurvedMarquee } from '@/components/ui/CurvedMarquee';

interface PortfolioSectionProps {
  dict: Dictionary['portfolio'];
}

export function PortfolioSection({ dict }: PortfolioSectionProps) {
  // overflow-x-clip, not hidden: hidden would also clip the cylinder's near cards vertically
  return (
    <section id="portfolio" className="relative z-10 py-28 md:py-36 overflow-x-clip">
      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        <SectionHeader label={dict.label} title={dict.title} index="03" />
      </div>

      {/* Full-bleed cylinder: turns with the scroll, drifts when idle, drag to spin */}
      <CylinderCarousel items={dict.items} t={dict.carousel} />

      {/* Keywords on an arch: drifts, drag to steer */}
      <CurvedMarquee words={dict.marqueeWords} />
    </section>
  );
}
