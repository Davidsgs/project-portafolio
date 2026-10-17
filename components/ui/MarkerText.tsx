'use client';

import { motion } from 'framer-motion';

// `*keyword*` as a marker highlight in `color`: the tint sweeps in behind the word while `on`.
// Mounting with `on` already true also plays the sweep (e.g. when a keyed panel swaps content).
export function MarkerText({ text, color, on = true }: { text: string; color: string; on?: boolean }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, k) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <motion.strong
            key={k}
            className="-mx-[3px] rounded-[4px] bg-no-repeat px-[3px] font-semibold"
            style={{ backgroundImage: `linear-gradient(${color}2e, ${color}2e)` }}
            initial={{ backgroundSize: '0% 100%', color: '#F2F6FA' }}
            animate={{ backgroundSize: on ? '100% 100%' : '0% 100%', color: on ? color : '#F2F6FA' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: on ? 0.15 + k * 0.05 : 0 }}
          >
            {part.slice(1, -1)}
          </motion.strong>
        ) : (
          part
        )
      )}
    </>
  );
}
