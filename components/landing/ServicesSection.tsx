/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function ServicesSection({ dict }: { dict: any }) {
  const services = [
    {
      icon: "terminal",
      title: dict.s1Title,
      desc: dict.s1Desc,
      tags: ["Web", "Dev"],
      accentColor: "#4DA3FF",
    },
    {
      icon: "architecture",
      title: dict.s2Title,
      desc: dict.s2Desc,
      tags: ["UI/UX", "Design"],
      accentColor: "#00D1B2",
    },
    {
      icon: "settings_suggest",
      title: dict.s3Title,
      desc: dict.s3Desc,
      tags: ["Maintenance", "Support"],
      accentColor: "#4DA3FF",
    }
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 relative z-10 bg-[#0B0F14]" id="services">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <motion.div 
          className="flex flex-col mb-16 md:mb-24 items-start"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#4DA3FF] uppercase tracking-[0.15em] font-bold text-xs mb-4 block">
            {dict.label}
          </span>
          <div className="flex flex-col md:flex-row justify-between w-full gap-8 items-start md:items-end">
             <h2 className="text-[2.5rem] md:text-[3.5rem] leading-[1.1] font-black tracking-tight text-[#E6EDF3] max-w-xl">
               {dict.title}
             </h2>
             <p className="text-[#E6EDF3]/50 max-w-sm text-base leading-relaxed font-light">
               We deliver end-to-end digital solutions {dict.desc && `- ${dict.desc}`}
             </p>
          </div>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((srv, idx) => (
            <motion.div 
              key={idx}
              className="group p-10 lg:p-12 rounded-2xl bg-[#0E1218] border border-[#E6EDF3]/5 hover:border-[#4DA3FF]/25 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
            >
              <div 
                className="w-14 h-14 flex items-center justify-center rounded-xl mb-10 group-hover:scale-110 transition-transform duration-500"
                style={{ backgroundColor: `${srv.accentColor}15` }}
              >
                <span 
                  className="material-symbols-outlined text-3xl" 
                  style={{ color: srv.accentColor, fontVariationSettings: "'FILL' 1" }}
                >
                  {srv.icon}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#E6EDF3]">{srv.title}</h3>
              <p className="text-[#E6EDF3]/50 leading-relaxed mb-10 font-light">
                {srv.desc}
              </p>
              <div className="flex flex-wrap gap-3">
                {srv.tags.map((tag, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-1.5 rounded-full text-xs font-semibold border uppercase tracking-wider transition-colors"
                    style={{ 
                      color: srv.accentColor,
                      borderColor: `${srv.accentColor}25`,
                      backgroundColor: `${srv.accentColor}08`
                    }}
                  >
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
