'use client';

import { useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

interface FadeInProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  threshold?: number;
}

export function FadeIn({ 
  children, 
  delay = 0, 
  direction = 'up', 
  threshold = 0.12,
  className,
  ...props 
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, threshold);

  const directionClasses = {
    up: 'translate-y-10',
    left: '-translate-x-10',
    right: 'translate-x-10',
    none: ''
  };

  return (
    <div
      ref={ref}
      className={cn(
        'opacity-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]',
        directionClasses[direction],
        visible && 'opacity-100 translate-y-0 translate-x-0',
        className
      )}
      style={{ transitionDelay: `${delay}s` }}
      {...props}
    >
      {children}
    </div>
  );
}
