/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function PortfolioSection({ dict }: { dict: any }) {
  return (
    <section className="min-h-screen flex flex-col justify-center py-20 relative z-10 bg-[#0B0F14]" id="portfolio">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16 md:mb-24 flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#00D1B2] uppercase tracking-[0.15em] font-bold text-xs mb-4 block">
            {dict.label}
          </span>
          <h2 className="text-[2.5rem] md:text-[3.5rem] leading-[1.1] font-black tracking-tight text-[#E6EDF3] max-w-2xl">
            {dict.title}
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <motion.div 
            className="col-span-1 md:col-span-8 group relative overflow-hidden rounded-2xl aspect-video md:aspect-[16/9] border border-[#E6EDF3]/5 bg-[#0E1218]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              alt="Nexus Capital" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70" 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
              <h4 className="text-2xl md:text-3xl font-black text-[#E6EDF3] mb-3">Nexus Capital</h4>
              <p className="text-[#4DA3FF] text-xs md:text-sm uppercase tracking-widest font-bold">Fintech Platform / 2024</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="col-span-1 md:col-span-4 group relative overflow-hidden rounded-2xl aspect-square border border-[#E6EDF3]/5 bg-[#0E1218]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img 
              alt="Velo-Luxe" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70" 
              src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
              <h4 className="text-2xl md:text-3xl font-black text-[#E6EDF3] mb-3">Velo-Luxe</h4>
              <p className="text-[#00D1B2] text-xs md:text-sm uppercase tracking-widest font-bold">E-Commerce / 2023</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="col-span-1 md:col-span-12 group relative overflow-hidden rounded-2xl h-[300px] md:h-[500px] border border-[#E6EDF3]/5 bg-[#0E1218]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              alt="Auther CMS" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-70" 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14] via-[#0B0F14]/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
              <h4 className="text-2xl md:text-3xl font-black text-[#E6EDF3] mb-3">Auther CMS</h4>
              <p className="text-[#4DA3FF] text-xs md:text-sm uppercase tracking-widest font-bold">Developer Tooling / 2024</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
