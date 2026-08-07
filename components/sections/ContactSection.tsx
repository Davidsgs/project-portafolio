import type { Dictionary } from '@/types';
import { FadeIn } from '@/components/ui/FadeIn';
import { ContactForm } from '@/components/features/ContactForm';
import { ShieldCheck, Lock, Users } from 'lucide-react';

interface ContactSectionProps {
  dict: Dictionary['contact'];
  accentColor?: string;
  tealColor?: string;
  cardRadius?: number;
}

export function ContactSection({ 
  dict, 
  accentColor = "#4DA3FF", 
  tealColor = "#00D1B2",
  cardRadius = 12
}: ContactSectionProps) {
  const badges = [
    { icon: ShieldCheck, color: '#4DA3FF', text: dict.badge1 },
    { icon: Lock, color: '#00D1B2', text: dict.badge2 },
    { icon: Users, color: '#584DB4', text: dict.badge3 }
  ];

  const titleParts = dict.title.split(/(\*[^*]+\*|_[^_]+_)/g).filter(Boolean);

  return (
    <section 
      id="contact" 
      className="relative z-10 pt-[110px] pb-[100px] border-t border-white/5 bg-[#0B0F14]"
    >
      <div 
        className="absolute top-[10%] right-[20%] w-[500px] h-[500px] blur-[120px] rounded-full pointer-events-none"
        style={{ background: 'rgba(77,163,255,0.05)' }} 
      />
      <div 
        className="absolute bottom-[5%] left-[15%] w-[400px] h-[400px] blur-[120px] rounded-full pointer-events-none"
        style={{ background: 'rgba(0,209,178,0.04)' }} 
      />

      <div className="max-w-[1440px] mx-auto px-[clamp(20px,4vw,48px)] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(40px,6vw,96px)] items-center">
          
          {/* Left */}
          <FadeIn direction="left">
            <span 
              className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase block mb-[18px]"
              style={{ color: accentColor }}
            >
              {dict.label}
            </span>
            <h2 className="text-[clamp(2.4rem,5vw,4rem)] font-black tracking-[-0.03em] leading-none text-[#E6EDF3] mb-7 text-balance">
              {titleParts.map((part, i) => {
                if (part.startsWith('*') && part.endsWith('*')) {
                  return <span key={i} style={{ color: '#FF5C5C' }}>{part.slice(1, -1)}</span>;
                }
                if (part.startsWith('_') && part.endsWith('_')) {
                  return <span key={i} style={{ color: accentColor }}>{part.slice(1, -1)}</span>;
                }
                return part;
              })}
            </h2>
            <p className="text-[16px] font-light text-[#E6EDF3] max-w-[420px] leading-[1.75] mb-12">
              {dict.desc}
            </p>

            {/* Location indicator */}
            <div className="flex items-center gap-3 mb-8">
              <div className="relative w-2.5 h-2.5">
                <span 
                  className="block w-2.5 h-2.5 rounded-full animate-[pulse-dot_2.2s_ease-in-out_infinite]"
                  style={{ background: tealColor, boxShadow: `0 0 10px ${tealColor}` }} 
                />
                <span 
                  className="absolute inset-0 rounded-full border-2 animate-[ring-pulse_2.2s_ease-out_infinite]"
                  style={{ borderColor: tealColor }} 
                />
              </div>
              <span className="font-space-grotesk text-[11px] font-bold tracking-[0.2em] uppercase text-[#E6EDF3]">
                {dict.location}
              </span>
            </div>

            {/* Trust badges */}
            <div className="flex flex-col gap-3.5">
              {badges.map(({ icon: Icon, color, text }, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div 
                    className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
                    style={{ background: `${color}12`, borderColor: `${color}20` }}
                  >
                    <Icon size={14} color={color} strokeWidth={1.9} />
                  </div>
                  <span className="text-[13px] font-light text-[#E6EDF3]">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Form */}
          <FadeIn direction="right">
            <ContactForm dict={dict} accentColor={accentColor} tealColor={tealColor} />
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
