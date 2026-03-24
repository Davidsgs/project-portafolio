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
    <section className="py-20 md:py-40 relative z-10 border-t border-white/5" id="contact">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-brand-cyan/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-[1440px] mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-[3rem] md:text-[4rem] font-black tracking-tighter leading-[1.1] mb-8 text-on-surface">
            {dict.title}
          </h2>
          <p className="text-xl text-on-surface-variant max-w-md mb-12">
            {dict.desc}
          </p>
          <div className="flex items-center gap-4 text-on-surface-variant">
            <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse"></span>
            <span className="font-bold tracking-widest uppercase text-xs">
              {dict.location}
            </span>
          </div>
        </motion.div>
        
        <motion.form 
          onSubmit={handleSendWhatsApp}
          className="glass-card p-8 md:p-12 rounded-3xl border border-white/10"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-8">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface/60 mb-3">{dict.name}</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-transparent border-b border-white/20 pb-4 text-on-surface focus:outline-none focus:border-brand-cyan transition-colors" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface/60 mb-3">{dict.email}</label>
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-transparent border-b border-white/20 pb-4 text-on-surface focus:outline-none focus:border-brand-cyan transition-colors" 
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-on-surface/60 mb-3">{dict.message}</label>
              <textarea 
                rows={4} 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-transparent border-b border-white/20 pb-4 text-on-surface focus:outline-none focus:border-brand-cyan transition-colors resize-none"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-primary-container text-on-primary py-5 rounded-xl font-black tracking-tight text-lg shadow-[0px_0px_20px_rgba(56,242,242,0.15)] hover:shadow-[0px_0px_30px_rgba(56,242,242,0.3)] transition-all flex items-center justify-center gap-3"
            >
              <span className="material-symbols-outlined">send</span> {dict.send}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
