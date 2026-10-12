'use client';

import { useState, useEffect, useRef } from 'react';
import { useInView } from '@/hooks/useInView';

interface TypewriterTextProps {
  text: string;
  className?: string;
  speed?: number;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  cursorColor?: string;
}

export function TypewriterText({ text, className, speed = 45, delay = 0, as: Tag = 'p', cursorColor }: TypewriterTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref as React.RefObject<Element>, 0.3);
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView || started) return;
    const delayTimer = setTimeout(() => setStarted(true), delay * 1000);
    return () => clearTimeout(delayTimer);
  }, [inView, started, delay]);

  useEffect(() => {
    if (!started || displayed.length >= text.length) return;
    const t = setTimeout(() => setDisplayed(text.slice(0, displayed.length + 1)), speed);
    return () => clearTimeout(t);
  }, [started, displayed, text, speed]);

  const done = displayed.length === text.length;

  return (
    <Tag ref={ref as unknown as React.Ref<HTMLParagraphElement>} className={`relative ${className ?? ''}`}>
      {/* Invisible full text — reserves layout space */}
      <span className="invisible">{text}</span>
      {/* Typed text overlaid */}
      <span className="absolute inset-0">
        {displayed}
        <span
          className={`inline-block w-[2px] ml-[3px] ${done ? 'animate-blink' : ''}`}
          style={{
            height: '0.85em',
            background: cursorColor ?? 'currentColor',
            verticalAlign: 'middle',
            marginBottom: '0.05em',
          }}
        />
      </span>
    </Tag>
  );
}
