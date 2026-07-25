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
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: false, email: false, message: false });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const MAX_CHARS = 1000;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: !form.name.trim(),
      email: !form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email),
      message: !form.message.trim()
    };

    setErrors(newErrors);

    if (newErrors.name || newErrors.email || newErrors.message) {
      return;
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      const phone = "5491173650421";
      const text = encodeURIComponent(`*${form.name}*\n${form.email}\n\n${form.message}`);
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
      setTimeout(() => setSent(false), 4000);
      setForm({ name: '', email: '', message: '' });
    }, 800);
  };

  const inputStyle = {
    width: '100%',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid',
    paddingBottom: 14,
    outline: 'none',
    transition: 'border-color 0.2s, color 0.2s',
  };

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>, fieldName: keyof typeof errors) => {
    e.target.style.borderBottomColor = errors[fieldName] ? '#ef4444' : accentColor;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>, fieldName: keyof typeof errors) => {
    e.target.style.borderBottomColor = errors[fieldName] ? '#ef4444' : 'rgba(230,237,243,0.1)';
  };

  return (
    <form
      onSubmit={submit}
      noValidate
      className="bg-[#0E1218] p-6 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden"
    >
      <div
        className="absolute top-0 right-0 w-[200px] h-[200px] blur-[60px] pointer-events-none rounded-full"
        style={{ background: `${accentColor}10` }}
      />

      <div className="mb-7">
        <label
          className="block font-space-grotesk text-[9px] font-bold tracking-[0.22em] uppercase mb-2.5 transition-colors"
          style={{ color: errors.name ? '#ef4444' : '#E6EDF3' }}
        >
          {dict.name}
        </label>
        <input
          type="text"
          placeholder="Jhon Mendez"
          value={form.name}
          onChange={e => {
            setForm({ ...form, name: e.target.value });
            if (errors.name) setErrors({ ...errors, name: false });
          }}
          className="w-full bg-transparent pb-3.5 font-poppins text-[14px] font-light outline-none select-text"
          style={{
            ...inputStyle,
            borderBottomColor: errors.name ? '#ef4444' : 'rgba(230,237,243,0.1)',
            color: errors.name ? '#ef4444' : '#E6EDF3'
          }}
          onFocus={e => handleFocus(e, 'name')}
          onBlur={e => handleBlur(e, 'name')}
        />
      </div>

      <div className="mb-7">
        <label
          className="block font-space-grotesk text-[9px] font-bold tracking-[0.22em] uppercase mb-2.5 transition-colors"
          style={{ color: errors.email ? '#ef4444' : '#E6EDF3' }}
        >
          {dict.email}
        </label>
        <input
          type="email"
          placeholder="john@company.com"
          value={form.email}
          onChange={e => {
            setForm({ ...form, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: false });
          }}
          className="w-full bg-transparent pb-3.5 font-poppins text-[14px] font-light outline-none select-text"
          style={{
            ...inputStyle,
            borderBottomColor: errors.email ? '#ef4444' : 'rgba(230,237,243,0.1)',
            color: errors.email ? '#ef4444' : '#E6EDF3'
          }}
          onFocus={e => handleFocus(e, 'email')}
          onBlur={e => handleBlur(e, 'email')}
        />
      </div>

      <div className="mb-8 relative">
        <div className="flex justify-between items-end mb-2.5">
          <label
            className="block font-space-grotesk text-[9px] font-bold tracking-[0.22em] uppercase transition-colors"
            style={{ color: errors.message ? '#ef4444' : '#E6EDF3' }}
          >
            {dict.message}
          </label>
          <span
            className="font-space-grotesk text-[9px] font-medium tracking-[0.1em] transition-colors"
            style={{ color: form.message.length >= MAX_CHARS ? '#ef4444' : '#E6EDF3' }}
          >
            {form.message.length} / {MAX_CHARS}
          </span>
        </div>
        <textarea
          rows={4}
          maxLength={MAX_CHARS}
          placeholder={dict.placeholder}
          value={form.message}
          onChange={e => {
            setForm({ ...form, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: false });
          }}
          className="w-full bg-transparent pb-3.5 font-poppins text-[14px] font-light outline-none resize-none min-h-[90px] select-text"
          style={{
            ...inputStyle,
            borderBottomColor: errors.message ? '#ef4444' : 'rgba(230,237,243,0.1)',
            color: errors.message ? '#ef4444' : '#E6EDF3'
          }}
          onFocus={e => handleFocus(e, 'message')}
          onBlur={e => handleBlur(e, 'message')}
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
        onMouseEnter={e => { if (!sending) e.currentTarget.style.boxShadow = `0 0 40px ${accentColor}50`; }}
        onMouseLeave={e => e.currentTarget.style.boxShadow = `0 0 24px ${accentColor}25`}
      >
        {sent ? (
          <span key="sent" className="animate-check-pop flex items-center gap-2.5">
            <Check size={18} stroke="#0B0F14" /> Enviado
          </span>
        ) : sending ? (
          <><Loader2 size={18} stroke="#0B0F14" className="animate-spin" /> Procesando</>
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
