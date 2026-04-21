import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { StatItem } from '@/components/ui/StatItem';
import { AlchemyOrb } from '@/components/ui/AlchemyOrb';

interface AboutSectionProps {
  dict: Dictionary['about'];
  accentColor?: string;
  tealColor?: string;
}

export function AboutSection({ dict, accentColor = "#4DA3FF", tealColor = "#00D1B2" }: AboutSectionProps) {
  return (
    <section 
      id="about" 
      className="relative z-10 py-[100px] border-t border-white/5 bg-[#0B0F14]"
    >
      <div className="max-w-[1440px] mx-auto px-[clamp(20px,4vw,48px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(40px,8vw,96px)] items-center">
          
          {/* Image / Canvas */}
          <FadeIn direction="left" className="flex justify-center md:justify-end">
            <AlchemyOrb accent={accentColor} teal={tealColor} />
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right">
            <span 
              className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase block mb-[18px]"
              style={{ color: accentColor }}
            >
              {dict.label}
            </span>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-[-0.02em] leading-[1.1] text-[#E6EDF3] mb-8 text-balance">
              {dict.title}
            </h2>
            <p className="text-[15px] font-light text-[#E6EDF3]/50 leading-[1.75] mb-[18px]">
              {dict.p1}
            </p>
            <p className="text-[15px] font-light text-[#E6EDF3]/50 leading-[1.75] mb-11">
              {dict.p2}
            </p>

            {/* Stats */}
            <div className="flex gap-[clamp(20px,4vw,48px)] flex-wrap">
              <StatItem value="99.9%" label={dict.stat1} color={accentColor} />
              <StatItem value="50+" label={dict.stat2} color={tealColor} />
              <StatItem value="08+" label={dict.stat3} color="#E6EDF3" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
