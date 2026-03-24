"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function PortfolioSection({ dict }: { dict: any }) {
  return (
    <section className="py-20 md:py-40 relative z-10" id="portfolio">
      <div className="max-w-[1440px] mx-auto px-12">
        <motion.div 
          className="text-center mb-16 md:mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="label-md uppercase tracking-[0.2em] text-primary-fixed-dim font-bold text-[0.75rem] mb-4 block">
            {dict.label}
          </span>
          <h2 className="text-[2.5rem] md:text-[3.5rem] font-black tracking-tighter text-on-surface">
            {dict.title}
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <motion.div 
            className="col-span-1 md:col-span-8 group relative overflow-hidden rounded-2xl aspect-video md:aspect-[16/9] border border-white/5"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img 
              alt="Nexus Capital" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFtEpKUaG6QAd0grnqZQ-M5fPvhXZ_-Y4pV5lk5rUVdg-CsjDsBXIE6JfT3OsIn1Vm8NOZgLISyhyFGxYw3Z5dBhxuk19GEGCfk61-tekY2sR9YrdailQh5IhWWQUtKHHnfnSA4w_tVL2unYIAmD7i5lCBdfVsyoEJs8eO7M9V-qXcYW3eXHGmMgD9eIQOuRNGc_6lL7OmhYxRe-Cw8UCepgnmemc9Hma5yip7EXPi4ed_3TPoZOPdnPMsxnqvDf6V-FUVgeWs_wM" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1826] via-[#1E1826]/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
              <h4 className="text-xl md:text-2xl font-black text-on-surface mb-2">Nexus Capital</h4>
              <p className="text-brand-cyan text-xs md:text-sm uppercase tracking-widest font-bold">Fintech Platform / 2024</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="col-span-1 md:col-span-4 group relative overflow-hidden rounded-2xl aspect-square border border-white/5"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img 
              alt="Velo-Luxe" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWHXmNP1C4FHSAlyOKt47Kpl9Txgtpuwzhey1tJJ6LkhVpoUtf3sks9umPMsjQiVpiOAof4J1YkqfsdWaSAerq8naFyK9VDOENeduadkDbNEK5Wyx2stUkfJxfc3HNHpAyL71fF-0c-zKVrWiNxBBzW4YKMt6ugNZIlKfm-9OqqNcrwCH8NaGxexNJkZALOoggbW-uWWqMh3nB7TR-cqSfJ1yR9iUXpkiHYkiXCP5Po76vAym8zuik1kSKeFtgDlbjbaAjYsm9xqc" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1826] via-[#1E1826]/20 to-transparent"></div>
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
              <h4 className="text-xl md:text-2xl font-black text-on-surface mb-2">Velo-Luxe</h4>
              <p className="text-brand-blue text-xs md:text-sm uppercase tracking-widest font-bold">E-Commerce / 2023</p>
            </div>
          </motion.div>
          
          <motion.div 
            className="col-span-1 md:col-span-12 group relative overflow-hidden rounded-2xl h-[300px] md:h-[400px] border border-white/5"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img 
              alt="Auther CMS" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC50wwWbDaGcCrn0e4pTbTlFWUa4b05ki5H2AcMqKDalZKFoWojkR8ritrvOJKDanyUJCMNWSpFCTapx8po216WCsFzfI0dI2fEAxaPiqX5AgIB06XUVXxQOc6sFEH_zXGPQ4vkOGDzsalgzhOtneq-ncqfaZHFCrPzVkWP7r0GRg6M23pNV3GIZPGhaLRuk0Cw94m88zW5CIkhZDfH3FpDocvM33GfheAAn8dbfDkC6aV99v9aLuzwUOPb2BrWarvOZPsYrB5ahbM" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1826] via-[#1E1826]/40 to-transparent"></div>
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
              <h4 className="text-xl md:text-2xl font-black text-on-surface mb-2">Auther CMS</h4>
              <p className="text-brand-purple text-xs md:text-sm uppercase tracking-widest font-bold">Developer Tooling / 2024</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
