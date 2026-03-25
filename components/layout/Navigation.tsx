/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React from 'react';
import Link from 'next/link';

export default function Navigation({ dict }: { dict: any }) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0B0F14]/90 backdrop-blur-md border-b border-[#4DA3FF]/10">
      <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-[1440px] mx-auto">
        <Link href="/" className="text-xl font-bold tracking-tight text-[#E6EDF3] flex items-center gap-2">
          Noster Labs
        </Link>
        <div className="hidden md:flex items-center gap-8 font-['Space_Grotesk',sans-serif] tracking-widest uppercase text-xs font-semibold">
          <Link href="#services" className="text-[#4DA3FF] border-b border-[#4DA3FF] pb-1">
            {dict.services}
          </Link>
          <Link href="#lab" className="text-[#E6EDF3]/70 hover:text-[#4DA3FF] transition-colors pb-1">
            {dict.lab}
          </Link>
          <Link href="#portfolio" className="text-[#E6EDF3]/70 hover:text-[#4DA3FF] transition-colors pb-1">
            {dict.portfolio}
          </Link>
          <Link href="#process" className="text-[#E6EDF3]/70 hover:text-[#4DA3FF] transition-colors pb-1">
            {dict.process}
          </Link>
          <Link href="#about" className="text-[#E6EDF3]/70 hover:text-[#4DA3FF] transition-colors pb-1">
            {dict.about}
          </Link>
        </div>
        <Link href="#contact" className="bg-[#4DA3FF] text-[#0B0F14] px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 hover:shadow-[0_0_20px_rgba(77,163,255,0.4)] transition-all">
          {dict.start}
        </Link>
      </div>
    </nav>
  );
}
