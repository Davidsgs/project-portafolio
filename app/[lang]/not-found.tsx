'use client';

import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Rich } from '@/components/ui/Rich';

// not-found gets no params, so the locale comes from the URL (the proxy always prefixes one)
const COPY = {
  es: {
    label: 'Error 404',
    title: 'Te perdiste, pero *no por mucho*.',
    body: 'La página que buscás no existe o cambió de lugar. Volvé al inicio o contanos qué necesitás.',
    home: 'Volver al inicio',
    talk: 'Hablemos',
    links: [['Servicios', 'services'], ['Portafolio', 'portfolio'], ['Nosotros', 'about']],
  },
  en: {
    label: 'Error 404',
    title: 'You got lost, but *not by much*.',
    body: 'The page you are looking for does not exist or has moved. Go back home or tell us what you need.',
    home: 'Back to home',
    talk: "Let's talk",
    links: [['Services', 'services'], ['Portfolio', 'portfolio'], ['About', 'about']],
  },
};

export default function NotFound() {
  const lang = usePathname()?.split('/')[1] === 'es' ? 'es' : 'en';
  const t = COPY[lang];
  const reduce = useReducedMotion();
  const digit = 'text-transparent [-webkit-text-stroke:1.5px_rgba(230,237,243,0.3)]';

  return (
    <main className="relative flex w-full flex-grow items-center px-[clamp(20px,4vw,48px)] pt-36 pb-24">
      <title>{`404 | Noster Labs`}</title>
      <div className="mx-auto flex max-w-[760px] flex-col items-center text-center">
        {/* Outlined 404; the brand's blue dot circles inside the 0, looking for the page */}
        <div aria-hidden="true" className="flex select-none text-[clamp(120px,24vw,260px)] font-bold leading-[0.8] tracking-[-0.06em]">
          <span className={digit}>4</span>
          <span className={`relative ${digit}`}>
            0
            <motion.span
              className="absolute left-1/2 top-1/2 h-[0.34em] w-[0.34em] -translate-x-1/2 -translate-y-1/2"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
            >
              <span className="absolute left-1/2 top-0 h-[0.09em] w-[0.09em] -translate-x-1/2 rounded-full bg-[#4DA3FF]" />
            </motion.span>
          </span>
          <span className={digit}>4</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.15 }}
          className="flex flex-col items-center"
        >
          <span className="t-label mt-10 text-[#E6EDF3]/80">{t.label}</span>
          <h1 className="t-h2 mt-4 text-[#F2F6FA]">
            <Rich text={t.title} tone="accent" />
          </h1>
          <p className="t-lead mt-5 max-w-[560px]">{t.body}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href={`/${lang}`} className="btn-prism h-[52px] px-8 text-[15px] tracking-[0.01em] no-underline">
              {t.home}
              <ArrowRight size={17} />
            </a>
            <a href={`/${lang}#contact`} className="btn-glass glass-chip h-[52px] px-8 text-[15px] font-medium no-underline">
              {t.talk}
            </a>
          </div>

          <nav className="mt-10 flex gap-6 text-[14.5px]">
            {t.links.map(([label, id]) => (
              <a key={id} href={`/${lang}#${id}`} className="text-[#E6EDF3]/70 no-underline transition-colors duration-200 hover:text-white">
                {label}
              </a>
            ))}
          </nav>
        </motion.div>
      </div>
    </main>
  );
}
