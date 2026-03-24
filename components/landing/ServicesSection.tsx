"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function ServicesSection({ dict }: { dict: any }) {
  const services = [
    {
      icon: "terminal",
      colorClass: "brand-cyan",
      title: dict.s1Title,
      desc: dict.s1Desc,
      tags: ["Next.js", "TypeScript"]
    },
    {
      icon: "architecture",
      colorClass: "brand-blue",
      title: dict.s2Title,
      desc: dict.s2Desc,
      tags: ["Figma", "Prototyping"]
    },
    {
      icon: "settings_suggest",
      colorClass: "brand-purple",
      title: dict.s3Title,
      desc: dict.s3Desc,
      tags: ["DevOps", "Uptime"]
    }
  ];

  return (
    <section className="py-20 md:py-40 relative z-10" id="services">
      <div className="max-w-[1440px] mx-auto px-12">
        <motion.div 
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="label-md uppercase tracking-[0.2em] text-primary-fixed-dim font-bold text-[0.75rem] mb-4 block">
              {dict.label}
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter text-on-surface">
              {dict.title}
            </h2>
          </div>
          <p className="text-on-surface-variant max-w-sm md:text-right text-left">
            {dict.desc}
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <motion.div 
              key={idx}
              className={`group p-10 rounded-2xl glass-card border border-white/5 hover:border-${srv.colorClass}/30 transition-all duration-500`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
            >
              <div className={`w-12 h-12 bg-${srv.colorClass}/10 flex items-center justify-center rounded-lg mb-8 group-hover:scale-110 transition-transform`}>
                <span className={`material-symbols-outlined text-${srv.colorClass}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                  {srv.icon}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-4 text-on-surface">{srv.title}</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">
                {srv.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {srv.tags.map((tag, i) => (
                  <span key={i} className={`px-3 py-1 bg-white/5 rounded text-[0.6875rem] font-bold text-${srv.colorClass} border-l-2 border-${srv.colorClass} uppercase`}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
