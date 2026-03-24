"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection({ dict }: { dict: any }) {
  return (
    <section className="min-h-screen flex items-center pt-24 overflow-hidden relative z-10" id="hero">
      <div className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <motion.div 
          className="col-span-1 md:col-span-7"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="label-md uppercase tracking-[0.2em] text-primary-fixed-dim font-bold text-[0.75rem] mb-6 block">
            {dict.label}
          </span>
          <h1 className="text-[3rem] md:text-[4rem] leading-[1.1] font-black tracking-tighter text-on-surface mb-8">
            {dict.title}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple">
              {dict.highlight}
            </span>
            {dict.titleEnd}
          </h1>
          <p className="text-lg text-on-surface-variant max-w-xl mb-12 leading-relaxed">
            {dict.description}
          </p>
          <div className="flex flex-wrap gap-6">
            <button className="bg-primary-container text-on-primary px-8 py-4 rounded-xl font-bold tracking-tight shadow-[0px_0px_25px_rgba(56,242,242,0.2)] hover:scale-105 transition-all">
              {dict.ctaPrimary}
            </button>
            <button className="border border-outline-variant/30 text-secondary px-8 py-4 rounded-xl font-bold tracking-tight hover:bg-white/5 transition-all flex items-center gap-2">
              {dict.ctaSecondary} <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          className="col-span-1 md:col-span-5 relative mt-12 md:mt-0"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <div className="relative glass-card border border-white/10 p-2 rounded-[2rem] shadow-2xl overflow-hidden group">
            <img 
              alt="Cyberpunk workstation" 
              className="w-full h-[300px] md:h-[500px] object-cover rounded-[1.8rem] opacity-90 group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBm1UvclyyeXjkVd3LWGDuZgiQbOz-BqGUDhDNjvF4D7RGAfkiDQBRhK5o-jIBD-o5pDvozFiht6-d22SDn9T45r3pPLYtiG3qOBLQh0YNTWQSFDx-69UtgMJ1cbdwULCUJeeF0rYPMPWesqB6aF8fRVhyEylSM2GoLN5479btPlxy3otKv-yxXaDvgrjIufCu_raGV1a8X0TcbP2842hgdF5x93pkmEwj92BpHo3DcAPJCzHEAwn77bxUo50yISChm6a9uG-ukke4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1826] via-transparent to-transparent opacity-40"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
