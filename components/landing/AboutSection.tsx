/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function AboutSection({ dict }: { dict: any }) {
  return (
    <section className="py-24 md:py-32 relative z-10 bg-[#16121D]" id="about">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        <motion.div 
          className="flex justify-center md:justify-start order-2 md:order-1 relative"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-[#1E1826] flex items-center justify-center p-8">
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <img 
                alt="Abstract graphic" 
                className="w-full h-full object-cover opacity-90" 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800"
              />
              <div className="absolute inset-0 bg-[#38f2f2] mix-blend-color opacity-20"></div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#16121D] rounded-bl-full translate-x-4 -translate-y-4"></div>
          </div>
        </motion.div>
        
        <motion.div 
          className="order-1 md:order-2 flex flex-col items-start"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#38f2f2] uppercase tracking-[0.15em] font-bold text-xs mb-4 block">
            {dict.label}
          </span>
          <h2 className="text-[2.5rem] md:text-[3.5rem] leading-[1.1] font-black tracking-tight text-white mb-8">
            {dict.title}
          </h2>
          <div className="space-y-6 text-gray-400 text-base leading-relaxed font-light mb-12">
            <p>{dict.p1}</p>
            <p>{dict.p2}</p>
          </div>
          <div className="flex flex-wrap gap-12 md:gap-16">
            <div className="flex flex-col">
              <span className="text-4xl font-black text-[#38f2f2] tracking-tighter">99.9%</span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gray-500 font-semibold mt-2">{dict.stat1}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-black text-white tracking-tighter">50+</span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gray-500 font-semibold mt-2">{dict.stat2}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-black text-white tracking-tighter">08+</span>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gray-500 font-semibold mt-2">{dict.stat3}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
