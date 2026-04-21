'use client';

import { useState } from 'react';
import { Check, Loader2, Send } from 'lucide-react';
import type { Dictionary } from '@/types';

interface ContactFormProps {
  dict: Dictionary['contact'];
  accentColor?: string;
  tealColor?: string;
}

export function ContactForm({ dict, accentColor = "#4DA3FF", tealColor = "#00D1B2" }: ContactFormProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '', service: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      const phone = "5491132838255";
      const text = encodeURIComponent(`*${form.name}*\n${form.email}\nServicio: ${form.service}\n\n${form.message}`);
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
      setTimeout(() => setSent(false), 4000);
      setForm({ name: '', email: '', message: '', service: '' });
    }, 800);
  };

  const inputStyle = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid rgba(230,237,243,0.1)',
    paddingBottom: 14,
    color: '#E6EDF3',
    outline: 'none',
    transition: 'border-color 0.2s',
  };

  return (
    <form 
      onSubmit={submit}
      className="bg-[#0E1218] p-6 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden"
    >
      <div 
        className="absolute top-0 right-0 w-[200px] h-[200px] blur-[60px] pointer-events-none rounded-full"
        style={{ background: `${accentColor}10` }} 
      />

      <div className="mb-7">
        <label className="block font-space-grotesk text-[9px] font-bold tracking-[0.22em] uppercase text-[#E6EDF3]/35 mb-2.5">
          {dict.name}
        </label>
        <input 
          type="text" 
          required 
          placeholder="John Doe" 
          value={form.name} 
          onChange={e => setForm({ ...form, name: e.target.value })}
          className="w-full bg-transparent border-b border-white/10 pb-3.5 text-[#E6EDF3] font-poppins text-[14px] font-light outline-none transition-colors focus:border-[#4DA3FF]"
          style={{ ...inputStyle }}
          onFocus={e => e.target.style.borderBottomColor = accentColor}
          onBlur={e => e.target.style.borderBottomColor = 'rgba(230,237,243,0.1)'}
        />
      </div>

      <div className="mb-7">
        <label className="block font-space-grotesk text-[9px] font-bold tracking-[0.22em] uppercase text-[#E6EDF3]/35 mb-2.5">
          {dict.email}
        </label>
        <input 
          type="email" 
          required 
          placeholder="john@company.com" 
          value={form.email} 
          onChange={e => setForm({ ...form, email: e.target.value })}
          className="w-full bg-transparent border-b border-white/10 pb-3.5 text-[#E6EDF3] font-poppins text-[14px] font-light outline-none transition-colors focus:border-[#4DA3FF]"
          style={{ ...inputStyle }}
          onFocus={e => e.target.style.borderBottomColor = accentColor}
          onBlur={e => e.target.style.borderBottomColor = 'rgba(230,237,243,0.1)'}
        />
      </div>

      <div className="mb-8">
        <label className="block font-space-grotesk text-[9px] font-bold tracking-[0.22em] uppercase text-[#E6EDF3]/35 mb-2.5">
          {dict.message}
        </label>
        <textarea 
          rows={4} 
          required 
          maxLength={1000} 
          placeholder="Tell us about your project..." 
          value={form.message} 
          onChange={e => setForm({ ...form, message: e.target.value })}
          className="w-full bg-transparent border-b border-white/10 pb-3.5 text-[#E6EDF3] font-poppins text-[14px] font-light outline-none transition-colors focus:border-[#4DA3FF] resize-none min-h-[90px]"
          style={{ ...inputStyle }}
          onFocus={e => e.target.style.borderBottomColor = accentColor}
          onBlur={e => e.target.style.borderBottomColor = 'rgba(230,237,243,0.1)'}
        />
      </div>

      <button 
        type="submit" 
        disabled={sending}
        className="w-full text-[#0B0F14] py-4 px-6 rounded-xl border-none cursor-pointer text-[13px] font-bold tracking-[0.1em] uppercase flex items-center justify-center gap-2.5 transition-all duration-300 font-poppins hover:brightness-110"
        style={{ 
          background: sent ? tealColor : accentColor,
          boxShadow: `0 0 24px ${accentColor}25`,
          opacity: sending ? 0.8 : 1,
          cursor: sending ? 'wait' : 'pointer'
        }}
        onMouseEnter={e => { if(!sending) e.currentTarget.style.boxShadow = `0 0 40px ${accentColor}50`; }}
        onMouseLeave={e => e.currentTarget.style.boxShadow = `0 0 24px ${accentColor}25`}
      >
        {sent ? (
          <><Check size={18} stroke="#0B0F14" /> Sent!</>
        ) : sending ? (
          <><Loader2 size={18} stroke="#0B0F14" className="animate-spin" /> Sending…</>
        ) : (
          <>
            <Send size={16} fill="#0B0F14" stroke="none" />
            {dict.send}
          </>
        )}
      </button>
    </form>
  );
}
