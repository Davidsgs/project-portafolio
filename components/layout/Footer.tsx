'use client';

import type { Dictionary } from '@/types';

interface FooterProps {
  dict: Dictionary['footer'];
  accentColor?: string;
}

export function Footer({ dict, accentColor = "#4DA3FF" }: FooterProps) {
  return (
    <footer className="relative z-[42] overflow-hidden pt-20 pb-10 [background:radial-gradient(130%_160%_at_50%_10%,transparent_40%,#4DA3FF_100%),linear-gradient(to_bottom,transparent,#05070B_240px)]">
      {/* Gradient transition zone at the top of the footer */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: `linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.08) 50%, transparent 100%)`
        }}
      />

      <div className="max-w-[1440px] mx-auto px-[clamp(20px,4vw,48px)] relative z-10">
        {/* Top Section: Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 mb-16">
          {/* Description */}
          <div className="md:col-span-6 flex flex-col gap-4 items-center text-center md:items-start md:text-left">
            <span className="font-space-grotesk text-[14px] md:text-[15px] font-bold tracking-[0.16em] uppercase" style={{ color: accentColor }}>
              NOSTER LABS
            </span>
            <p className="t-body max-w-[420px] mx-auto md:mx-0">
              {dict.description}
            </p>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 flex flex-col gap-4 items-center text-center md:items-start md:text-left">
            <span className="font-space-grotesk text-[14px] md:text-[15px] font-bold tracking-[0.16em] uppercase text-[#00D1B2]">
              {dict.contactTitle}
            </span>
            <div className="flex flex-col items-center md:items-start gap-2.5 text-[15px] text-[#E6EDF3]">
              <a
                href="mailto:info@nosterlabs.com"
                className="hover:text-[#4DA3FF] transition-colors duration-200 no-underline self-center md:self-start"
              >
                info@nosterlabs.com
              </a>
              <span className="glass-chip font-space-grotesk text-[11px] tracking-[0.1em] uppercase rounded-full px-3 py-1.5 w-max">
                {dict.remote}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 flex flex-col gap-4 items-center text-center md:items-start md:text-left">
            <span className="font-space-grotesk text-[14px] md:text-[15px] font-bold tracking-[0.16em] uppercase text-[#A39FFF]">
              {dict.linksTitle}
            </span>
            <div className="flex flex-col gap-2.5 text-[15px]">
              {dict.links.map((link) => (
                <a
                  key={link.label}
                  href={link.hash}
                  className="text-[#E6EDF3] hover:text-[#4DA3FF] transition-colors duration-200 no-underline self-center md:self-start"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Large Logo Section */}
        <div className="border-white/5 pt-12 md:pt-16 pb-8">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="block w-full group cursor-pointer"
            aria-label="Volver al inicio"
          >
            <div
              role="img"
              aria-label="Noster Labs"
              className="w-full h-[22vw] md:h-[16vw] lg:h-[220px] bg-center bg-no-repeat bg-contain opacity-90 transition-[opacity,scale] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-hover:scale-[1.01]"
              style={{ backgroundImage: 'url(/logo.svg?v=2)' }}
            />
          </a>
        </div>

        {/* Bottom Section: Copyright & Socials */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[#E6EDF3]/80 text-[12px] font-space-grotesk">
          <span className="text-center">
            {dict.copy}
          </span>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {dict.legal.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white transition-colors duration-200 no-underline">{l.label}</a>
            ))}
            <a
              href="https://wa.me/5491173650421"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-200 no-underline"
            >
              WhatsApp
            </a>
            <a
              href="https://github.com/NosterLabs"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors duration-200 no-underline"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
