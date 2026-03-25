/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactSection({ dict }: { dict: any }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = "5491132838255";
    const text = `Name: ${formData.name}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`;
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 relative z-10 bg-[#0B0F14] border-t border-[#E6EDF3]/5" id="contact">
      {/* Ambient glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#4DA3FF]/8 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#00D1B2]/6 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#4DA3FF] uppercase tracking-[0.15em] font-bold text-xs mb-4 block">
            {dict.label || "LET'S TALK"}
          </span>
          <h2 className="text-[3rem] md:text-[4.5rem] font-black tracking-tight leading-[1] mb-8 text-[#E6EDF3]">
            {dict.title}
          </h2>
          <p className="text-xl text-[#E6EDF3]/50 max-w-md mb-12 font-light">
            {dict.desc}
          </p>
          <div className="flex items-center gap-4 text-[#E6EDF3]/60">
            <span className="w-2 h-2 rounded-full bg-[#00D1B2] animate-pulse shadow-[0_0_10px_#00D1B2]"></span>
            <span className="font-bold tracking-widest uppercase text-xs text-[#E6EDF3]">
              {dict.location}
            </span>
          </div>
        </motion.div>
        
        <motion.form 
          onSubmit={handleSendWhatsApp}
          className="bg-[#0E1218] p-8 md:p-12 rounded-2xl border border-[#E6EDF3]/5"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-8">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#E6EDF3]/40 mb-2">{dict.name}</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-transparent border-b border-[#E6EDF3]/10 pb-4 text-[#E6EDF3] focus:outline-none focus:border-[#4DA3FF] transition-colors placeholder:text-[#E6EDF3]/20 font-light" 
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#E6EDF3]/40 mb-2">{dict.email}</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-transparent border-b border-[#E6EDF3]/10 pb-4 text-[#E6EDF3] focus:outline-none focus:border-[#4DA3FF] transition-colors placeholder:text-[#E6EDF3]/20 font-light" 
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#E6EDF3]/40 mb-2">{dict.message}</label>
              <textarea 
                rows={4} 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-transparent border-b border-[#E6EDF3]/10 pb-4 text-[#E6EDF3] focus:outline-none focus:border-[#4DA3FF] transition-colors resize-none placeholder:text-[#E6EDF3]/20 font-light"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-[#4DA3FF] text-[#0B0F14] py-5 rounded-xl font-bold tracking-wider text-sm shadow-[0_0_20px_rgba(77,163,255,0.25)] hover:shadow-[0_0_35px_rgba(77,163,255,0.45)] hover:bg-[#6db8ff] transition-all flex items-center justify-center gap-3 uppercase"
            >
              <span>{dict.send}</span> <span className="material-symbols-outlined text-[1.2rem]">arrow_forward</span>
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
