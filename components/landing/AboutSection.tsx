/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function AboutSection({ dict }: { dict: any }) {
  return (
    <section className="min-h-screen flex flex-col justify-center py-20 relative z-10 bg-[#0B0F14]" id="about">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        <motion.div 
          className="flex justify-center md:justify-start order-2 md:order-1 relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-[#0B0F14] border border-[#4DA3FF]/10 flex items-center justify-center p-8">
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <img 
                alt="Abstract graphic" 
                className="w-full h-full object-cover opacity-80" 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800"
              />
              <div className="absolute inset-0 bg-[#4DA3FF] mix-blend-color opacity-15"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0B0F14]/60"></div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#0B0F14] rounded-bl-full translate-x-4 -translate-y-4"></div>
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full shadow-[0_0_60px_rgba(77,163,255,0.10)]"></div>
          </div>
        </motion.div>
        
        <motion.div 
          className="order-1 md:order-2 flex flex-col items-start"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#4DA3FF] uppercase tracking-[0.15em] font-bold text-xs mb-4 block">
            {dict.label}
          </span>
          <h2 className="text-[2.5rem] md:text-[3.5rem] leading-[1.1] font-black tracking-tight text-[#E6EDF3] mb-8">
            {dict.title}
          </h2>
          <div className="space-y-6 text-[#E6EDF3]/50 text-base leading-relaxed font-light mb-12">
            <p>{dict.p1}</p>
            <p>{dict.p2}</p>
          </div>
          <div className="flex flex-wrap gap-12 md:gap-16">
            <div className="flex flex-col">
              <span className="text-4xl font-black text-[#4DA3FF] tracking-tighter">99.9%</span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#E6EDF3]/40 font-semibold mt-2">{dict.stat1}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-black text-[#00D1B2] tracking-tighter">50+</span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#E6EDF3]/40 font-semibold mt-2">{dict.stat2}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-black text-[#E6EDF3] tracking-tighter">08+</span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#E6EDF3]/40 font-semibold mt-2">{dict.stat3}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
