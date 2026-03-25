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
    <section className="py-24 md:py-32 relative z-10 bg-[#16121D] border-t border-white/5" id="contact">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#38f2f2]/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#38f2f2] uppercase tracking-[0.15em] font-bold text-xs mb-4 block">
            {dict.label || "LET'S TALK"}
          </span>
          <h2 className="text-[3rem] md:text-[4.5rem] font-black tracking-tight leading-[1] mb-8 text-white">
            {dict.title}
          </h2>
          <p className="text-xl text-gray-400 max-w-md mb-12 font-light">
            {dict.desc}
          </p>
          <div className="flex items-center gap-4 text-gray-400">
            <span className="w-2 h-2 rounded-full bg-[#38f2f2] animate-pulse shadow-[0_0_10px_#38f2f2]"></span>
            <span className="font-bold tracking-widest uppercase text-xs text-white">
              {dict.location}
            </span>
          </div>
        </motion.div>
        
        <motion.form 
          onSubmit={handleSendWhatsApp}
          className="bg-[#1E1826] p-8 md:p-12 rounded-2xl border border-white/5"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-8">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{dict.name}</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 pb-4 text-white focus:outline-none focus:border-[#38f2f2] transition-colors placeholder:text-gray-600 font-light" 
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{dict.email}</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 pb-4 text-white focus:outline-none focus:border-[#38f2f2] transition-colors placeholder:text-gray-600 font-light" 
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{dict.message}</label>
              <textarea 
                rows={4} 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-transparent border-b border-white/10 pb-4 text-white focus:outline-none focus:border-[#38f2f2] transition-colors resize-none placeholder:text-gray-600 font-light"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-[#38f2f2] text-[#16121D] py-5 rounded-xl font-bold tracking-wider text-sm shadow-[0_0_20px_rgba(56,242,242,0.2)] hover:shadow-[0_0_30px_rgba(56,242,242,0.4)] transition-all flex items-center justify-center gap-3 uppercase"
            >
              <span>{dict.send}</span> <span className="material-symbols-outlined text-[1.2rem]">arrow_forward</span>
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
