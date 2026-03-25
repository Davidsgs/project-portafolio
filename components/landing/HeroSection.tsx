/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection({ dict }: { dict: any }) {
  return (
    <section className="min-h-screen flex items-center pt-24 overflow-hidden relative z-10 bg-[#16121D]" id="hero">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div 
          className="flex flex-col items-start"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-[#38f2f2] uppercase tracking-[0.15em] font-bold text-xs mb-6 block">
            {dict.label}
          </span>
          <h1 className="text-[3.5rem] md:text-[4.5rem] leading-[1.05] font-black tracking-tight text-white mb-6">
            {dict.title}<br/>
            <span className="text-[#38f2f2]">
              {dict.highlight}
            </span>
            {dict.titleEnd}
          </h1>
          <p className="text-base text-gray-400 max-w-lg mb-10 leading-relaxed font-light">
            {dict.description}
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <button className="bg-[#38f2f2] text-[#16121D] px-8 py-3.5 rounded-sm font-bold shadow-[0_0_20px_rgba(56,242,242,0.4)] hover:scale-105 transition-all">
              {dict.ctaPrimary}
            </button>
            <button className="text-white hover:text-[#38f2f2] text-sm font-medium transition-all flex items-center gap-2">
              {dict.ctaSecondary} <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          className="relative w-full aspect-square md:aspect-auto md:h-[600px] flex justify-end"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <div className="relative w-full h-full rounded-[2rem] p-[2px] bg-gradient-to-br from-[#38f2f2]/40 to-transparent">
            <div className="w-full h-full rounded-[2rem] overflow-hidden bg-[#16121D]">
              <img 
                alt="Cyberpunk workstation" 
                className="w-full h-full object-cover opacity-80" 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000"
              />
              <div className="absolute inset-0 bg-[#16121D]/20 mix-blend-overlay"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
