'use client';

import type { Dictionary } from '@/types';

interface FooterProps {
  dict: Dictionary['footer'];
  accentColor?: string;
}

export function Footer({ dict, accentColor = "#4DA3FF" }: FooterProps) {
  return (
    <footer className="bg-[#0B0F14] relative z-10 overflow-hidden pt-20 pb-10">
      {/* Gradient transition zone at the top of the footer */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%)`
        }}
      />
      <div
        className="absolute top-0 left-0 right-0 h-[180px] pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${accentColor}0a 0%, rgba(11, 15, 20, 0) 100%)`
        }}
      />

      <div className="max-w-[1440px] mx-auto px-[clamp(20px,4vw,48px)] relative z-10">
        {/* Top Section: Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-16">
          {/* Description */}
          <div className="md:col-span-6 flex flex-col gap-4">
            <span className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: accentColor }}>
              NOSTER LABS
            </span>
            <p className="text-[14px] font-light text-[#E6EDF3] leading-[1.7] max-w-[420px]">
              {dict.description}
            </p>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase text-[#E6EDF3]">
              {dict.contactTitle}
            </span>
            <div className="flex flex-col gap-2.5 text-[14px] font-light text-[#E6EDF3]">
              <a
                href="mailto:info@nosterlabs.com"
                className="hover:text-[#4DA3FF] transition-colors duration-200 no-underline self-start"
                style={{ '--hover-color': accentColor } as React.CSSProperties}
                onMouseEnter={(e) => e.currentTarget.style.color = accentColor}
                onMouseLeave={(e) => e.currentTarget.style.color = ''}
              >
                info@nosterlabs.com
              </a>
              <span className="font-space-grotesk text-[10px] tracking-[0.1em] uppercase border border-white/10 rounded-full px-2.5 py-1 w-max">
                Worldwide Remote
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <span className="font-space-grotesk text-[11px] font-bold tracking-[0.18em] uppercase text-[#E6EDF3]">
              {dict.linksTitle}
            </span>
            <div className="flex flex-col gap-2.5 text-[14px] font-light">
              {dict.links.map((link) => (
                <a
                  key={link.label}
                  href={link.hash}
                  className="text-[#E6EDF3] hover:text-[#4DA3FF] transition-colors duration-200 no-underline self-start"
                  onMouseEnter={(e) => e.currentTarget.style.color = accentColor}
                  onMouseLeave={(e) => e.currentTarget.style.color = ''}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Large Logo Section */}
        <div className="border-t border-white/5 pt-12 md:pt-16 pb-8">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="block w-full transition-all duration-300 hover:scale-[1.005] group cursor-pointer"
            aria-label="Volver al inicio"
          >
            <img
              src="/logo.svg"
              alt="Noster Labs"
              loading="lazy"
              decoding="async"
              className="w-full h-auto max-h-[14vw] md:max-h-[16vw] lg:max-h-[220px] object-contain opacity-[0.92] group-hover:opacity-100 transition-all duration-300"
            />
          </a>
        </div>

        {/* Bottom Section: Copyright & Socials */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[#E6EDF3] text-[11px] font-space-grotesk">
          <span>
            {dict.copy}
          </span>
          <div className="flex gap-6">
            <a
              href="https://github.com/Davidsgs"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-200 no-underline"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/davidsgs/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-200 no-underline"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
