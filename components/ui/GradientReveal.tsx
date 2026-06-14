'use client';

import { motion } from 'framer-motion';

interface GradientRevealProps {
  text: string;
  className?: string;
  delay?: number;
  fromColor?: string;
  toColor?: string;
}

export function GradientReveal({
  text,
  className,
  delay = 0,
  fromColor = '#4DA3FF',
  toColor = '#00D1B2',
}: GradientRevealProps) {
  return (
    <motion.span
      className={`block ${className ?? ''}`}
      initial={{ opacity: 0, filter: 'blur(14px)' }}
      whileInView={{ opacity: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay }}
      style={{
        background: `linear-gradient(100deg, ${fromColor} 0%, ${toColor} 100%)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        textShadow: 'none',
      }}
    >
      {text}
    </motion.span>
  );
}
