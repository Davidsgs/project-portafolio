/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React from 'react';
import Link from 'next/link';

export default function Navigation({ dict }: { dict: any }) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1E1826] border-b border-white/5">
      <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-[1440px] mx-auto">
        <Link href="/" className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          Nostra Labs
        </Link>
        <div className="hidden md:flex items-center gap-8 font-['Space_Grotesk',sans-serif] tracking-widest uppercase text-xs font-semibold">
          <Link href="#services" className="text-[#38f2f2] border-b border-[#38f2f2] pb-1">
            {dict.services}
          </Link>
          <Link href="#lab" className="text-white hover:text-[#38f2f2] transition-colors pb-1">
            {dict.lab}
          </Link>
          <Link href="#portfolio" className="text-white hover:text-[#38f2f2] transition-colors pb-1">
            {dict.portfolio}
          </Link>
          <Link href="#process" className="text-white hover:text-[#38f2f2] transition-colors pb-1">
            {dict.process}
          </Link>
          <Link href="#about" className="text-white hover:text-[#38f2f2] transition-colors pb-1">
            {dict.about}
          </Link>
        </div>
        <Link href="#contact" className="bg-[#38f2f2] text-[#1E1826] px-6 py-2.5 rounded-full font-bold text-sm hover:scale-105 transition-transform">
          {dict.start}
        </Link>
      </div>
    </nav>
  );
}
