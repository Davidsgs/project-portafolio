import type { Dictionary } from '@/types';


interface FooterProps {
  dict: Dictionary['footer'];
  accentColor?: string;
}

export function Footer({ dict, accentColor = "#4DA3FF" }: FooterProps) {
  return (
    <footer className="bg-[#0B0F14] border-t border-white/5 relative z-10">
      <div className="max-w-[1440px] mx-auto py-12 px-[clamp(20px,4vw,48px)] flex flex-col md:flex-row justify-between items-start md:items-center flex-wrap gap-6">
        <div className="flex flex-col gap-2">
          <img 
            src="/logo.svg" 
            alt="Noster Labs" 
            className="h-[36px] w-auto"
          />
          <span className="hidden font-space-grotesk text-[14px] font-bold text-[#E6EDF3]">
            NOSTER LABS
          </span>
          <span className="font-space-grotesk text-[10px] font-medium tracking-[0.16em] uppercase text-[#E6EDF3]/25 mt-0.5">
            {dict.tagline}
          </span>
        </div>

        <div className="flex gap-[clamp(20px,3vw,28px)] font-space-grotesk text-[10px] tracking-[0.12em] uppercase flex-wrap">
          {dict.links.map((link) => (
            <a 
              key={link.label} 
              href={link.hash} 
              className="bg-transparent border-none cursor-pointer text-[#E6EDF3]/30 transition-colors duration-200 py-1 no-underline hover:text-[#4DA3FF]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex gap-5 items-center">
          {[
            ['Twitter', 'https://twitter.com', '#4DA3FF'],
            ['LinkedIn', 'https://linkedin.com', '#4DA3FF'],
            ['GitHub', 'https://github.com', '#00D1B2']
          ].map(([name, href, hoverCol]) => (
            <a 
              key={name} 
              href={href} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-space-grotesk text-[10px] font-semibold tracking-[0.12em] uppercase text-[#E6EDF3]/25 no-underline transition-colors duration-200 hover:text-white"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
      
      <div className="max-w-[1440px] mx-auto py-4 px-[clamp(20px,4vw,48px)] border-t border-white/5 flex justify-center">
        <span className="font-space-grotesk text-[10px] tracking-[0.1em] text-[#E6EDF3]/20">
          {dict.copy}
        </span>
      </div>
    </footer>
  );
}
