"use client";
import React from 'react';
import Link from 'next/link';

export default function Navigation({ dict }: { dict: any }) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1E1826]/40 backdrop-blur-xl border-b border-white/5">
      <div className="flex justify-between items-center px-12 py-6 max-w-[1440px] mx-auto">
        <Link href="/" className="text-2xl font-black tracking-tighter text-[#eadef2]">
          Nostra Labs
        </Link>
        <div className="hidden md:flex items-center gap-10 font-['Inter'] tracking-tight font-medium text-sm">
          <Link href="#services" className="text-[#38f2f2] border-b-2 border-[#38f2f2] pb-1">
            {dict.services}
          </Link>
          <Link href="#portfolio" className="text-[#eadef2] hover:text-[#38f2f2] transition-colors">
            {dict.portfolio}
          </Link>
          <Link href="#about" className="text-[#eadef2] hover:text-[#38f2f2] transition-colors">
            {dict.about}
          </Link>
        </div>
        <Link href="#contact" className="bg-primary-container text-on-primary px-6 py-2.5 rounded-md font-bold text-sm scale-95 active:scale-90 transition-transform shadow-[0px_0px_15px_rgba(56,242,242,0.3)] hover:shadow-[0px_0px_20px_rgba(56,242,242,0.5)]">
          {dict.start}
        </Link>
      </div>
    </nav>
  );
}
