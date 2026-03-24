"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function AboutSection({ dict }: { dict: any }) {
  return (
    <section className="py-20 md:py-40 relative z-10" id="about">
      <div className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
        <motion.div 
          className="col-span-1 md:col-span-5 order-2 md:order-1"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <div className="absolute -inset-10 bg-brand-blue/20 blur-[80px] rounded-full"></div>
            <img 
              alt="React Development" 
              className="relative z-10 w-full h-[400px] md:h-[600px] object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700 border border-white/5" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwmxwZSIb8Ges_atYBws0mQE6VArXRVxKojzcyL0_nbfCsMlF1aF93f6mbueOwrbkDCN3R4jatWogTm6Lp-9PPPp9kKDNqEveekGdsbunSXIvfYROvyGQNZVY483sElyglXD6s1L30ZFTtenNRnQxfSP-UzWZ3uWwUV2T_Ov6W16zVxz4ykv4Q2igmHdCg3ML4ZWjFk64E2Be9BgStT1ufa4HklVY7a5PgAnrGsI8TkwoJh_ZRbt_OAD6hYBQp9NpS2AqQujtFq3A"
            />
          </div>
        </motion.div>
        <motion.div 
          className="col-span-1 md:col-span-7 order-1 md:order-2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="label-md uppercase tracking-[0.2em] text-primary-fixed-dim font-bold text-[0.75rem] mb-4 block">
            {dict.label}
          </span>
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-8 text-on-surface">
            {dict.title}
          </h2>
          <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed">
            <p>{dict.p1}</p>
            <p>{dict.p2}</p>
          </div>
          <div className="mt-12 flex flex-wrap gap-8 md:gap-12">
            <div className="text-center md:text-left">
              <div className="text-3xl font-black text-primary-container mb-1">99.9%</div>
              <div className="text-[0.6875rem] uppercase tracking-widest text-on-surface/60">{dict.stat1}</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-3xl font-black text-brand-blue mb-1">50+</div>
              <div className="text-[0.6875rem] uppercase tracking-widest text-on-surface/60">{dict.stat2}</div>
            </div>
            <div className="text-center md:text-left">
              <div className="text-3xl font-black text-brand-purple mb-1">08+</div>
              <div className="text-[0.6875rem] uppercase tracking-widest text-on-surface/60">{dict.stat3}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
