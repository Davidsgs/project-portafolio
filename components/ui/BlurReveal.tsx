'use client';

import { motion } from 'framer-motion';

interface BlurRevealProps {
  text: string;
  className?: string;
  delay?: number;
  wordDelay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

// Word-by-word blur-in. `*a few words*` are highlighted (the span may cover several words).
export function BlurReveal({ text, className, delay = 0, wordDelay = 0.07, as: Tag = 'p' }: BlurRevealProps) {
  const words: { text: string; strong: boolean }[] = [];
  let emphasis = false;
  for (const raw of text.split(' ')) {
    if (raw.startsWith('*')) emphasis = true;
    words.push({ text: raw.replace(/\*/g, ''), strong: emphasis });
    if (raw.endsWith('*') && raw.length > 1) emphasis = false;
  }

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{
            duration: 0.9,
            ease: [0.25, 0.46, 0.45, 0.94],
            delay: delay + i * wordDelay,
          }}
          className={word.strong ? 'font-semibold text-[#F2F6FA]' : undefined}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {word.text}
        </motion.span>
      ))}
    </Tag>
  );
}
