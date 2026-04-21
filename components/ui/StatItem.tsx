'use client';

import { useRef } from 'react';
import { useCounter } from '@/hooks/useCounter';
import { useInView } from '@/hooks/useInView';

interface StatItemProps {
  value: string;
  label: string;
  color: string;
}

export function StatItem({ value, label, color }: StatItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  
  const suffix = value.replace(/[0-9.]/g, '');
  const count = useCounter(value, 1600, visible);
  const display = value.includes('.') ? count.toFixed(1) : Math.round(count);
  const padded = value.startsWith('0') ? String(display).padStart(2, '0') : display;

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div 
        className="text-[clamp(2rem,4vw,3rem)] font-black tracking-tight leading-none"
        style={{ color }}
      >
        {padded}{suffix}
      </div>
      <div className="font-space-grotesk text-[clamp(8px,1.2vw,9px)] font-bold tracking-[0.22em] uppercase text-[#E6EDF3]/30 leading-[1.4]">
        {label}
      </div>
    </div>
  );
}
