'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, useScroll } from 'framer-motion';
import type { Dictionary, Locale } from '@/types';
import { cn } from '@/lib/utils';

interface NavigationProps {
  dict: Dictionary['nav'];
  lang: Locale;
  accentColor?: string;
}

export function Navigation({ dict, lang, accentColor = "#4DA3FF" }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const router = useRouter();
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id.replace('#', ''));
    if (el) { 
      const y = el.getBoundingClientRect().top + window.scrollY - 80; 
      window.scrollTo({ top: y, behavior: 'smooth' }); 
    }
  };

  const toggleLanguage = () => {
    const nextLocale = lang === 'es' ? 'en' : 'es';
    // Logic to change locale path (depends on Next.js i18n setup)
    // Assuming simple path structure like /es or /en
    const newPath = pathname.replace(`/${lang}`, `/${nextLocale}`);
    router.push(newPath);
  };

  const navLinks = Object.entries(dict).filter(([k]) => k !== 'start');

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[60] pointer-events-none"
        style={{ scaleX: scrollYProgress, background: accentColor }}
      />
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled 
            ? "bg-[#0B0F14]/85 backdrop-blur-[16px] border-b border-white/5" 
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div 
          className="flex justify-between items-center max-w-[1440px] mx-auto transition-all duration-350 px-[clamp(20px,4vw,48px)]"
          style={{ padding: scrolled ? '16px clamp(20px,4vw,48px)' : '24px clamp(20px,4vw,48px)' }}
        >
          {/* Logo */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center no-underline"
          >
            <img 
              src="/logo.svg" 
              alt="Noster Labs" 
              fetchPriority="high"
              className="h-[20px] md:h-[26px] w-auto transition-all duration-300"
              style={{ height: scrolled ? 20 : 26 }}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                if (e.currentTarget.nextSibling) {
                  (e.currentTarget.nextSibling as HTMLElement).style.display = 'block';
                }
              }}
            />
            <span className="hidden font-space-grotesk text-[14px] font-bold tracking-[0.1em] text-[#E6EDF3]">
              NOSTER LABS
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center font-space-grotesk">
            {navLinks.map(([key, label]) => (
              <button
                key={key}
                onClick={() => scrollToSection(key)}
                className="relative bg-transparent border-none cursor-pointer text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 py-1"
                style={{ color: activeSection === key ? accentColor : '#E6EDF3' }}
                onMouseEnter={(e) => e.currentTarget.style.color = accentColor}
                onMouseLeave={(e) => e.currentTarget.style.color = activeSection === key ? accentColor : '#E6EDF3'}
              >
                {label}
                {activeSection === key && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full"
                    style={{ background: accentColor }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex gap-2.5 items-center">
            {/* Language Toggle */}
            <Link
              href={`/${lang === 'es' ? 'en' : 'es'}`}
              className="bg-transparent border border-white/10 cursor-pointer text-[10px] font-bold tracking-[0.12em] text-[#E6EDF3] py-1.5 px-2.5 rounded-full transition-all duration-200 font-space-grotesk hover:border-white/30 hover:text-[#E6EDF3] no-underline"
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </Link>

            {/* CTA */}
            <button 
              className="hidden md:block bg-[#4DA3FF] text-[#0B0F14] py-[9px] px-[22px] rounded-full border-none cursor-pointer text-[12px] font-bold tracking-[0.06em] font-poppins transition-all duration-200 hover:scale-105"
              style={{ background: accentColor }}
              onClick={() => scrollToSection('contact')}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = `0 0 22px ${accentColor}55`}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              {dict.start}
            </button>

            {/* Hamburger */}
            <button 
              className="md:hidden bg-transparent border-none cursor-pointer flex flex-col gap-[5px] p-2 z-[60]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {[0, 1, 2].map((i) => (
                <span 
                  key={i} 
                  className="block w-[22px] h-[2px] bg-[#E6EDF3] rounded-[2px] transition-all duration-300"
                  style={{
                    transform: mobileOpen 
                      ? (i === 0 ? 'rotate(45deg) translate(5px,5px)' : i === 2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none') 
                      : 'none',
                    opacity: mobileOpen && i === 1 ? 0 : 1
                  }} 
                />
              ))}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-0 bg-[#0B0F14]/98 backdrop-blur-[20px] z-[45] flex flex-col items-center justify-center gap-10 animate-[menu-slide_0.25s_cubic-bezier(0.16,1,0.3,1)_forwards]">
          {navLinks.map(([key, label]) => (
            <button 
              key={key} 
              onClick={() => scrollToSection(key)}
              className="bg-transparent border-none cursor-pointer text-[28px] font-extrabold tracking-[-0.01em] text-[#E6EDF3] font-poppins transition-colors duration-200"
              onMouseEnter={(e) => e.currentTarget.style.color = accentColor}
              onMouseLeave={(e) => e.currentTarget.style.color = '#E6EDF3'}
            >
              {label as string}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection('contact')}
            className="text-[#0B0F14] py-[14px] px-[36px] rounded-full border-none cursor-pointer text-[14px] font-bold tracking-[0.06em] font-poppins mt-3"
            style={{ background: accentColor }}
          >
            {dict.start}
          </button>
        </div>
      )}
    </>
  );
}