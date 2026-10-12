'use client';

import { useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

interface FadeInProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  threshold?: number;
  priority?: boolean;
}

export function FadeIn({ 
  children, 
  delay = 0, 
  direction = 'up', 
  threshold = 0.12,
  className,
  priority = false,
  ...props 
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  // We only run the IntersectionObserver if not priority
  const visible = useInView(ref, threshold);

  const directionClasses = {
    up: 'translate-y-6',
    left: '-translate-x-6',
    right: 'translate-x-6',
    none: ''
  };

  // For LCP elements, we bypass JS execution entirely to start rendering/animating at parse time
  if (priority) {
    const translateY = direction === 'up' ? '40px' : '0';
    const translateX = direction === 'left' ? '-40px' : direction === 'right' ? '40px' : '0';
    const transformStart = direction === 'none' ? 'none' : `translate(${translateX}, ${translateY})`;
    
    return (
      <div
        className={cn(className)}
        style={{ 
          animation: `fadeInPriority 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}s both`,
          ...props.style
        }}
        {...props}
      >
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes fadeInPriority {
            from { opacity: 0; transform: ${transformStart}; }
            to { opacity: 1; transform: translate(0, 0); }
          }
        `}} />
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={cn(
        'opacity-0 transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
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
