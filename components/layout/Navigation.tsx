/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Navigation({ dict }: { dict: any }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { id: 'services', label: dict.services },
    { id: 'portfolio', label: dict.portfolio },
    { id: 'about', label: dict.about },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 overflow-hidden ${scrolled
        ? 'bg-transparent backdrop-blur-md border-b border-transparent'
        : 'bg-transparent border-b border-transparent'
        }`}
    >
      <div className={`flex justify-between items-center px-4 md:px-12 max-w-[1440px] mx-auto w-full transition-all duration-300 ${scrolled ? 'py-3' : 'py-5'}`}>

        {/* Logo */}
        <Link href="/" onClick={() => scrollTo('hero')} className="flex items-center shrink-0">
          <img src="/images/logotipo-alter-tzr.svg" alt="Noster Labs" className="h-8 md:h-10 w-auto" />
        </Link>

        {/* Nav links — desktop only */}
        <div className="hidden md:flex items-center gap-8 font-['Space_Grotesk',sans-serif] tracking-widest uppercase text-xs font-semibold">
          {links.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-[#E6EDF3]/70 hover:text-[#4DA3FF] transition-colors duration-200 cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA — visible mobile + desktop */}
        <button
          onClick={() => scrollTo('contact')}
          className="bg-[#4DA3FF] text-[#0B0F14] px-3 py-1.5 md:px-6 md:py-2.5 rounded-full font-bold text-xs md:text-sm hover:scale-105 hover:shadow-[0_0_20px_rgba(77,163,255,0.4)] transition-all shrink-0 cursor-pointer"
        >
          {dict.start}
        </button>

      </div>
    </nav>
  );
}