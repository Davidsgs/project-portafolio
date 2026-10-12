import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { StatItem } from '@/components/ui/StatItem';
import { TerminalWindow } from '@/components/ui/TerminalWindow';
import { TypewriterText } from '@/components/ui/TypewriterText';
import { GradientReveal } from '@/components/ui/GradientReveal';
import { CircuitLines } from '@/components/ui/Backdrops';
import { SectionChip } from '@/components/ui/SectionHeader';
import { Rich } from '@/components/ui/Rich';

interface AboutSectionProps {
  dict: Dictionary['about'];
  accentColor?: string;
  tealColor?: string;
}

export function AboutSection({ dict, accentColor = "#4DA3FF", tealColor = "#00D1B2" }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative z-10 py-28 md:py-36 overflow-hidden"
    >
      <CircuitLines />
      <div className="relative max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(40px,8vw,96px)] items-center">

          {/* Image / Canvas */}
          <FadeIn direction="left" className="flex justify-center md:justify-end">
            <TerminalWindow accent={accentColor} teal={tealColor} />
          </FadeIn>

          {/* Text */}
          <FadeIn direction="right">
            <SectionChip index="04" label={dict.label} className="mb-6" />
            <h2 className="t-h2 mb-7">
              <TypewriterText
                text={dict.title1}
                as="span"
                className="block text-[#F2F6FA]"
                speed={45}
                cursorColor={accentColor}
              />
              <GradientReveal
                text={dict.title2}
                className="mt-1"
                delay={2.1}
                fromColor={accentColor}
                toColor={tealColor}
              />
            </h2>
            <p className="t-lead mb-4">
              <Rich text={dict.p1} />
            </p>
            <p className="t-lead mb-10">
              <Rich text={dict.p2} />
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
