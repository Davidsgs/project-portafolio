import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { ContactForm } from '@/components/features/ContactForm';
import { SectionChip } from '@/components/ui/SectionHeader';
import { ShieldCheck, Lock, Users } from 'lucide-react';
import { LightCurtains } from '@/components/ui/Backdrops';
import { Rich } from '@/components/ui/Rich';

interface ContactSectionProps {
  dict: Dictionary['contact'];
}

export function ContactSection({ dict }: ContactSectionProps) {
  const badges = [
    { icon: ShieldCheck, color: '#4DA3FF', text: dict.badge1 },
    { icon: Lock, color: '#00D1B2', text: dict.badge2 },
    { icon: Users, color: '#8B84FF', text: dict.badge3 }
  ];

  const titleParts = dict.title.split(/(\*[^*]+\*|_[^_]+_)/g).filter(Boolean);

  return (
    <section id="contact" className="relative z-10 py-28 md:py-36 overflow-hidden">
      <LightCurtains />

      <div className="max-w-[1240px] mx-auto px-[clamp(20px,4vw,48px)] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-[clamp(48px,6vw,96px)] items-center">

          <FadeIn direction="left">
            <SectionChip index="02" label={dict.label} className="mb-6" />
            <h2 className="t-h2 text-[clamp(2.2rem,4.2vw,3.4rem)] mb-6">
              {titleParts.map((part, i) => {
                if (part.startsWith('*') && part.endsWith('*')) {
                  return <span key={i} className="text-[#FF5C5C]">{part.slice(1, -1)}</span>;
                }
                if (part.startsWith('_') && part.endsWith('_')) {
                  return <span key={i} className="text-[#4DA3FF]">{part.slice(1, -1)}</span>;
                }
                return part;
              })}
            </h2>
            <p className="t-lead max-w-[440px] mb-10">
              <Rich text={dict.desc} />
            </p>

            <div className="flex items-center gap-3 mb-8">
              <span className="relative flex w-2.5 h-2.5">
                <span className="absolute inset-0 rounded-full border-2 border-[#00D1B2] animate-ring-pulse" />
                <span className="relative w-2.5 h-2.5 rounded-full bg-[#00D1B2] shadow-[0_0_10px_#00D1B2]" />
              </span>
              <span className="t-label text-[#E6EDF3]">
                {dict.location}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {badges.map(({ icon: Icon, color, text }, idx) => (
                <div key={idx} className="glass-chip flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4">
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: `${color}1f` }}
                  >
                    <Icon size={13} color={color} strokeWidth={2} />
                  </span>
                  <span className="text-[14px] text-[#E6EDF3]/90">{text}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="right">
            <ContactForm dict={dict} />
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
