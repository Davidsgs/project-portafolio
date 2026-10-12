'use client';

import { useState } from 'react';
import { Check, Loader2, Send } from 'lucide-react';
import type { Dictionary } from '@/types';
import { cn } from '@/lib/utils';

interface ContactFormProps {
  dict: Dictionary['contact'];
}

const MAX_CHARS = 1000;

type Field = 'name' | 'email' | 'message';

export function ContactForm({ dict }: ContactFormProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: false, email: false, message: false });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (field: Field, value: string) => {
    setForm({ ...form, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: false });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = {
      name: !form.name.trim(),
      email: !form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email),
      message: !form.message.trim()
    };

    setErrors(newErrors);
    if (newErrors.name || newErrors.email || newErrors.message) return;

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

  const labelClass = (field: Field) => cn(
    't-label block mb-2.5 transition-colors',
    errors[field] ? 'text-red-400' : 'text-[#E6EDF3]/85'
  );

  return (
    <form onSubmit={submit} noValidate className="glass prism-edge relative rounded-[28px] p-6 md:p-10 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(77,163,255,0.25),transparent_65%)]" />

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        <div>
          <label htmlFor="cf-name" className={labelClass('name')}>{dict.name}</label>
          <input
            id="cf-name"
            type="text"
            autoComplete="name"
            placeholder="Jhon Mendez"
            value={form.name}
            aria-invalid={errors.name}
            onChange={e => update('name', e.target.value)}
            className="field select-text"
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={labelClass('email')}>{dict.email}</label>
          <input
            id="cf-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="john@company.com"
            value={form.email}
            aria-invalid={errors.email}
            onChange={e => update('email', e.target.value)}
            className="field select-text"
          />
        </div>
      </div>

      <div className="relative mb-7">
        <div className="flex justify-between items-end mb-2.5">
          <label htmlFor="cf-message" className={cn(labelClass('message'), 'mb-0')}>{dict.message}</label>
          <span className={cn(
            'font-space-grotesk text-[11px] font-medium tracking-[0.1em] tabular-nums',
            form.message.length >= MAX_CHARS ? 'text-red-400' : 'text-[#E6EDF3]/60'
          )}>
            {form.message.length} / {MAX_CHARS}
          </span>
        </div>
        <textarea
          id="cf-message"
          rows={5}
          maxLength={MAX_CHARS}
          placeholder={dict.placeholder}
          value={form.message}
          aria-invalid={errors.message}
          onChange={e => update('message', e.target.value)}
          className="field resize-none select-text"
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className={cn(
          'btn-prism relative w-full h-14 text-[14px] tracking-[0.08em] uppercase',
          sending ? 'opacity-80 cursor-wait' : 'cursor-pointer',
          sent && 'bg-none bg-[#00D1B2]'
        )}
      >
        {sent ? (
          <span key="sent" className="animate-check-pop flex items-center gap-2.5">
            <Check size={18} /> Enviado
          </span>
        ) : sending ? (
          <><Loader2 size={18} className="animate-spin" /> Procesando</>
        ) : (
          <>
            <Send size={16} fill="currentColor" stroke="none" />
            {dict.send}
          </>
        )}
      </button>
    </form>
  );
}
