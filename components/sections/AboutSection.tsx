import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { StatItem } from '@/components/ui/StatItem';
import { TerminalWindow } from '@/components/ui/TerminalWindow';
import { TypewriterText } from '@/components/ui/TypewriterText';
import { GradientReveal } from '@/components/ui/GradientReveal';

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
            <TerminalWindow accent={accentColor} teal={tealColor} />
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right">
            <span
              className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase block mb-[18px]"
              style={{ color: accentColor }}
            >
              {dict.label}
            </span>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.8rem)] font-black tracking-[-0.02em] leading-[1.1] mb-8">
              <TypewriterText
                text={dict.title1}
                as="span"
                className="block text-[#E6EDF3]"
                speed={45}
                cursorColor={accentColor}
              />
              <GradientReveal
                text={dict.title2}
                className="mt-1 text-center"
                delay={2.1}
                fromColor={accentColor}
                toColor={tealColor}
              />
            </h2>
            <p className="text-[15px] font-light text-[#E6EDF3] leading-[1.75] mb-[18px]">
              {dict.p1}
            </p>
            <p className="text-[15px] font-light text-[#E6EDF3] leading-[1.75] mb-11">
              {dict.p2}
            </p>

            {/* Stats */}
            <div className="flex gap-[clamp(20px,4vw,48px)] flex-wrap">
              <StatItem value="5+" label={dict.stat3} color="#E6EDF3" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
