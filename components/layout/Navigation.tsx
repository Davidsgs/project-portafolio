'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import type { Dictionary, Locale } from '@/types';
import { cn } from '@/lib/utils';

interface NavigationProps {
  dict: Dictionary['nav'];
  lang: Locale;
}

const EASE = [0.23, 1, 0.32, 1] as const;

export function Navigation({ dict, lang }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  // At the top of a page with the hero the bar has no surface (the hero is a plain black stage);
  // its glass comes back as soon as the page scrolls
  const [overHero, setOverHero] = useState(false);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      setOverHero(window.scrollY <= 40 && !!document.getElementById('hero'));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    const ids = Object.keys(dict).filter((k) => k !== 'start');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [dict]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id.replace('#', ''));
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      window.location.assign(`/${lang}#${id.replace('#', '')}`);
    }
  };

  const navLinks = Object.entries(dict).filter(([k]) => k !== 'start');

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-[#4DA3FF] to-[#00D1B2]"
        style={{ scaleX: scrollYProgress }}
      />

      <nav
        className={cn(
          'fixed left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-[1120px] rounded-full glass-strong border transition-[top,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]',
          scrolled ? 'top-2.5 border-white/12' : 'top-4 border-white/8',
          overHero && !mobileOpen && 'nav-bare'
        )}
      >
        <div className="flex justify-between items-center py-2.5 pl-5 pr-2.5 md:pl-6">
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center no-underline"
          >
            {/* ?v=N: bump when logo.svg changes — the file is cached for hours (old copies had live text that Safari rendered in a fallback font) */}
            <img src="/logo.svg?v=2" alt="Noster Labs" width={400} height={60} fetchPriority="high" className="h-[20px] md:h-[22px] w-auto" />
          </a>

          {/* Desktop links: the active one gets a sliding glass pill */}
          <div className="hidden lg:flex items-center gap-1 font-space-grotesk">
            {navLinks.map(([key, label]) => (
              <button
                key={key}
                onClick={() => scrollToSection(key)}
                className={cn(
                  'relative px-4 py-2 rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase cursor-pointer transition-colors duration-200',
                  activeSection === key ? 'text-white' : 'text-[#E6EDF3]/85 hover:text-white'
                )}
              >
                {activeSection === key && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/10"
                    transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
                  />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex gap-2 items-center">
            <Link
              href={`/${lang === 'es' ? 'en' : 'es'}`}
              className="btn-glass glass-chip h-9 px-3 text-[11px] font-bold tracking-[0.14em] font-space-grotesk no-underline"
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </Link>

            <button
              className="btn-prism hidden lg:inline-flex h-9 px-5 text-[13px] tracking-[0.02em] cursor-pointer"
              onClick={() => scrollToSection('contact')}
            >
              {dict.start}
            </button>

            <button
              className="lg:hidden glass-chip rounded-full w-9 h-9 flex flex-col items-center justify-center gap-[4px] cursor-pointer active:scale-[0.95] transition-transform"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="block w-[14px] h-[1.5px] bg-[#E6EDF3] rounded-full transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{
                    transform: mobileOpen
                      ? (i === 0 ? 'translateY(5.5px) rotate(45deg)' : i === 2 ? 'translateY(-5.5px) rotate(-45deg)' : 'none')
                      : 'none',
                    opacity: mobileOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu: translucent sheet, links cascade in */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 z-[45] glass-strong flex flex-col justify-center px-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            <div className="bg-grid opacity-60" />
            <motion.ul
              className="relative flex flex-col gap-2"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {navLinks.map(([key, label], i) => (
                <motion.li
                  key={key}
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } } }}
                >
                  <button
                    onClick={() => scrollToSection(key)}
                    className="w-full flex items-baseline gap-4 py-3 border-b border-white/[0.07] text-left cursor-pointer active:opacity-70"
                  >
                    <span className="font-space-grotesk text-[11px] text-[#4DA3FF] tracking-[0.2em]">0{i + 1}</span>
                    <span className="text-[30px] font-bold tracking-[-0.02em] text-[#E6EDF3]">{label as string}</span>
                  </button>
                </motion.li>
              ))}
              <motion.li
                variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } } }}
                className="mt-8"
              >
                <button
                  onClick={() => scrollToSection('contact')}
                  className="btn-prism w-full h-14 text-[14px] tracking-[0.04em] cursor-pointer"
                >
                  {dict.start}
                </button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
