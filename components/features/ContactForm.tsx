'use client';

import { useState } from 'react';
import { Check, Loader2, Send } from 'lucide-react';
import type { Dictionary } from '@/types';
import { cn } from '@/lib/utils';

interface ContactFormProps {
  dict: Dictionary['contact'];
}

type Field = 'name' | 'email' | 'message';

const FIELDS: Field[] = ['name', 'email', 'message'];

// [min, max] characters after trimming
const LIMITS: Record<Field, [number, number]> = {
  name: [2, 80],
  email: [6, 254],
  message: [10, 1000]
};

// local@domain.tld — no spaces, one @, no empty labels, alphabetic TLD of 2+
const EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i;

export function isInvalid(field: Field, value: string) {
  const v = value.trim();
  if (v.length < LIMITS[field][0] || v.length > LIMITS[field][1]) return true;
  return field === 'email' && !EMAIL_RE.test(v);
}

const EMPTY = { name: '', email: '', message: '' };
const NO_ERRORS = { name: false, email: false, message: false };

export function ContactForm({ dict }: ContactFormProps) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState(NO_ERRORS);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (field: Field, value: string) => {
    setForm({ ...form, [field]: value });
    // Once a field shows an error, re-check live so it clears as soon as it's fixed
    if (errors[field]) setErrors({ ...errors, [field]: isInvalid(field, value) });
  };

  // Check on blur, but don't flag a field the user only tabbed through
  const blur = (field: Field) => {
    if (form[field]) setErrors({ ...errors, [field]: isInvalid(field, form[field]) });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors = { name: isInvalid('name', form.name), email: isInvalid('email', form.email), message: isInvalid('message', form.message) };
    setErrors(newErrors);
    const firstInvalid = FIELDS.find((f) => newErrors[f]);
    if (firstInvalid) {
      document.getElementById(`cf-${firstInvalid}`)?.focus();
      return;
    }

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      const phone = "5491173650421";
      const text = encodeURIComponent(`*${form.name.trim()}*\n${form.email.trim()}\n\n${form.message.trim()}`);
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
      setTimeout(() => setSent(false), 4000);
      setForm(EMPTY);
    }, 800);
  };

  const errorText: Record<Field, string> = { name: dict.errName, email: dict.errEmail, message: dict.errMessage };

  const renderField = (field: Field, input: React.ReactElement<React.InputHTMLAttributes<HTMLInputElement>>) => {
    const max = LIMITS[field][1];
    const left = max - form[field].length;
    return (
      <div>
        <label htmlFor={`cf-${field}`} className={cn('t-label block mb-2.5 transition-colors', errors[field] ? 'text-red-400' : 'text-[#E6EDF3]/85')}>
          {dict[field]}
        </label>
        {input}
        <div className="flex justify-between items-start gap-3 mt-2 min-h-[18px]">
          <p id={`cf-${field}-error`} role="alert" className="text-[13px] leading-[1.35] text-red-400">
            {errors[field] && errorText[field]}
          </p>
          <span
            id={`cf-${field}-count`}
            className={cn(
              'font-space-grotesk text-[11px] font-medium tracking-[0.06em] tabular-nums whitespace-nowrap leading-[18px] transition-colors',
              left === 0 ? 'text-red-400' : left <= max * 0.1 ? 'text-amber-300' : 'text-[#E6EDF3]/60'
            )}
          >
            {dict.left.replace('{n}', String(left))}
          </span>
        </div>
      </div>
    );
  };

  const fieldProps = (field: Field) => ({
    id: `cf-${field}`,
    value: form[field],
    maxLength: LIMITS[field][1],
    required: true,
    'aria-invalid': errors[field],
    'aria-describedby': cn(`cf-${field}-count`, errors[field] && `cf-${field}-error`),
    onBlur: () => blur(field),
    className: 'field select-text'
  });

  return (
    <form onSubmit={submit} noValidate className="glass prism-edge relative rounded-[28px] p-6 md:p-10 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(77,163,255,0.25),transparent_65%)]" />

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
        {renderField('name',
          <input {...fieldProps('name')} type="text" autoComplete="name" placeholder={dict.namePh} onChange={(e) => update('name', e.target.value)} />
        )}
        {renderField('email',
          <input
            {...fieldProps('email')}
            type="email"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder={dict.emailPh}
            onChange={(e) => update('email', e.target.value.replace(/\s/g, ''))}
          />
        )}
      </div>

      <div className="relative mb-7">
        {renderField('message',
          <textarea
            {...fieldProps('message')}
            rows={5}
            placeholder={dict.placeholder}
            onChange={(e) => update('message', e.target.value)}
            className="field resize-none select-text"
          />
        )}
      </div>

      <button
        type="submit"
        disabled={sending}
        className={cn(
          'btn-prism relative w-full h-14 px-4 text-[13px] tracking-[0.04em] uppercase min-[360px]:whitespace-nowrap min-[400px]:text-[14px] min-[400px]:tracking-[0.08em]',
          sending ? 'opacity-80 cursor-wait' : 'cursor-pointer',
          sent && 'bg-[#00D1B2]'
        )}
      >
        {sent ? (
          <span key="sent" className="animate-check-pop flex items-center gap-2.5">
            <Check size={18} /> {dict.sent}
          </span>
        ) : sending ? (
          <><Loader2 size={18} className="animate-spin" /> {dict.sending}</>
        ) : (
          <>
            <Send size={16} fill="currentColor" stroke="none" className="shrink-0" />
            {dict.send}
          </>
        )}
      </button>
      <p className="relative mt-4 text-center text-[13px] text-[#E6EDF3]/70">
        {dict.consent}{' '}
        <a href={dict.privacyHref} className="underline underline-offset-2 hover:text-[#4DA3FF]">{dict.consentLink}</a>.
      </p>
    </form>
  );
}
