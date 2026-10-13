'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { Search, CheckCheck, Loader2, XCircle, FileText, CalendarX } from 'lucide-react';

const EASE = [0.23, 1, 0.32, 1] as const;

// One look per phrase, by position: the dictionaries keep the same order in every language
export const STYLES = ['slow', 'search', 'chat', 'stamp', 'hand', 'scatter', 'offline'] as const;
type Style = (typeof STYLES)[number];

// Deterministic -1..1 offsets so every replay scatters the same way
const jitter = (k: number, seed: number) => (((k * 73 + seed * 31) % 17) - 8) / 8;

const exit = (k: number) => ({ y: '-0.45em', opacity: 0, transition: { delay: k * 0.01, duration: 0.22, ease: 'easeIn' as const } });
const rise: Variants = {
  in: { y: '0.55em', opacity: 0 },
  show: (k: number) => ({ y: 0, opacity: 1, transition: { delay: k * 0.022, duration: 0.45, ease: EASE } }),
  out: exit,
};

const LETTERS: Record<Style, Variants> = {
  slow: rise,
  // Typed into a search box
  // Typed into a search box: untyped letters take no space, so the caret follows the typing
  search: { in: { display: 'none' }, show: (k: number) => ({ display: 'inline-block', transition: { delay: 0.3 + k * 0.045 } }), out: { opacity: 0, transition: { duration: 0.15 } } },
  chat: { in: { opacity: 0 }, show: (k: number) => ({ opacity: 1, transition: { delay: 0.2 + k * 0.01, duration: 0.2 } }), out: exit },
  stamp: { in: {}, show: {}, out: {} }, // the stamp moves as one piece
  hand: { in: {}, show: {}, out: {} }, // written as one piece
  // Letters settle like loose papers
  scatter: {
    in: (k: number) => ({ opacity: 0, x: `${jitter(k, 1) * 1.2}em`, y: `${jitter(k, 2) * 1.4}em`, rotate: jitter(k, 3) * 90 }),
    show: (k: number) => ({ opacity: 1, x: 0, y: 0, rotate: 0, transition: { delay: 0.2 + k * 0.015, type: 'spring', duration: 0.7, bounce: 0.25 } }),
    out: exit,
  },
  offline: rise,
};

// Documents fluttering down around "un pedido traspapelado"
const DOCS = [{ left: '4%', r: -25, d: 0 }, { left: '50%', r: 18, d: 0.1 }, { left: '90%', r: -12, d: 0.2 }];

const underline: Variants = {
  in: { scaleX: 0, originX: 0 },
  show: { scaleX: 1, originX: 0, transition: { delay: 0.25, duration: 0.5, ease: EASE } },
  out: { scaleX: 0, originX: 1, transition: { duration: 0.2, ease: 'easeIn' } },
};

const pop = (from: object, to: object): Variants => ({
  in: { opacity: 0, ...from },
  show: { opacity: 1, ...to },
  out: { opacity: 0, scale: 0.95, transition: { delay: 0.12, duration: 0.18 } },
});

// Needs an ancestor motion element driving the 'in' / 'show' / 'out' labels
export function Phrase({ word, style }: { word: string; style: Style }) {
  const letters = [...word].map((ch, k) => (
    <motion.span key={k} custom={k} variants={LETTERS[style]} className="inline-block">
      {ch === ' ' ? ' ' : ch}
    </motion.span>
  ));

  switch (style) {
    case 'search':
      return (
        <motion.span
          variants={pop({ scale: 0.9 }, { scale: 1, transition: { duration: 0.3, ease: EASE } })}
          className="inline-flex items-center gap-[0.3em] rounded-full border border-white/15 bg-white/[0.06] px-[0.5em] py-[0.1em] text-[0.82em] text-[#F2F6FA]"
        >
          <Search className="w-[0.7em] h-[0.7em] shrink-0 text-[#E6EDF3]/60" strokeWidth={2.5} />
          {/* Invisible copy fixes the box width; the typed layer sits on top */}
          <span className="relative">
            <span className="invisible">{word}</span>
            <span className="absolute inset-0 flex items-center">
              {letters}
              <span className="w-[0.06em] h-[0.9em] bg-[#4DA3FF] animate-[caret_1.06s_step-end_infinite]" />
            </span>
          </span>
        </motion.span>
      );
    case 'chat':
      return (
        <motion.span
          variants={pop({ scale: 0.6 }, { scale: 1, transition: { type: 'spring', duration: 0.5, bounce: 0.3 } })}
          style={{ originX: 0, originY: 1 }}
          className="inline-flex items-end gap-[0.3em] rounded-[0.6em] rounded-bl-[0.15em] bg-[#005C4B] px-[0.5em] py-[0.12em] text-[0.82em] text-white"
        >
          <span>{letters}</span>
          <CheckCheck className="w-[0.6em] h-[0.6em] mb-[0.18em] shrink-0 text-white/50" strokeWidth={2.5} />
        </motion.span>
      );
    case 'stamp':
      return (
        <motion.span
          variants={pop({ scale: 1.8, rotate: -12 }, { scale: 1, rotate: -4, transition: { type: 'spring', duration: 0.45, bounce: 0.35 } })}
          className="inline-block rounded-[0.18em] border-[0.07em] border-[#FF5C5C] px-[0.3em] text-[0.88em] uppercase tracking-[0.03em]"
        >
          {word}
        </motion.span>
      );
    case 'hand':
      return (
        <span className="relative inline-block font-hand text-[1.3em] leading-none">
          <motion.span
            className="inline-block"
            variants={{
              in: { clipPath: 'inset(-40% 100% -40% -6%)' },
              show: { clipPath: 'inset(-40% -12% -40% -6%)', transition: { duration: 1.1, ease: 'linear' } },
              out: { opacity: 0, transition: { duration: 0.2 } },
            }}
          >
            {word}
          </motion.span>
          {/* The hand rides the leading edge of the reveal, then leaves */}
          <motion.span
            className="absolute top-[-0.15em] text-[0.55em] -translate-x-[30%] pointer-events-none"
            variants={{
              in: { left: '0%', opacity: 0 },
              show: { left: ['0%', '100%', '100%'], opacity: [1, 1, 0], transition: { duration: 1.5, times: [0, 0.73, 1], ease: 'linear' } },
              out: { opacity: 0 },
            }}
          >
            ✍️
          </motion.span>
        </span>
      );
    case 'offline':
      return (
        <span className="inline-flex items-center gap-[0.3em]">
          <span>{letters}</span>
          <motion.span
            className="inline-flex [perspective:200px]"
            variants={{
              in: { opacity: 0, y: '-0.7em' },
              show: { opacity: 1, y: 0, transition: { delay: 0.35, type: 'spring', duration: 0.5, bounce: 0.4 } },
              out: { opacity: 0, transition: { duration: 0.15 } },
            }}
          >
            <motion.span
              className="inline-flex"
              variants={{
                in: { rotateX: -90, x: 0 },
                show: { rotateX: [-90, 0, 0, 0, 0], x: [0, 0, -4, 4, 0], transition: { delay: 0.45, duration: 1, times: [0, 0.35, 0.6, 0.8, 1] } },
              }}
            >
              <CalendarX className="w-[0.72em] h-[0.72em] text-[#FF5C5C]" strokeWidth={2.5} />
            </motion.span>
          </motion.span>
        </span>
      );
    case 'slow':
      // Loading that never finishes: spinner + bar stall at 85%, then everything flips to an error
      return (
        <span className="inline-flex items-center gap-[0.3em]">
          <span className="relative inline-flex w-[0.62em] h-[0.62em] shrink-0">
            <motion.span
              className="absolute inset-0"
              variants={{ in: { opacity: 1 }, show: { opacity: [1, 1, 0], transition: { duration: 2, times: [0, 0.8, 0.86] } }, out: { opacity: 0 } }}
            >
              <Loader2 className="w-full h-full animate-spin text-[#4DA3FF]" strokeWidth={2.5} />
            </motion.span>
            <motion.span
              className="absolute inset-0"
              variants={{ in: { opacity: 0, scale: 0.4 }, show: { opacity: [0, 0, 1], scale: [0.4, 0.4, 1], transition: { duration: 2, times: [0, 0.82, 0.95] } }, out: { opacity: 0 } }}
            >
              <XCircle className="w-full h-full text-[#FF5C5C]" strokeWidth={2.5} />
            </motion.span>
          </span>
          <span className="relative inline-block">
            {letters}
            <motion.span
              className="absolute left-0 right-0 -bottom-[0.04em] h-[0.11em] rounded-full origin-left"
              variants={{
                in: { scaleX: 0, backgroundColor: '#4DA3FF' },
                show: { scaleX: [0, 0.85, 0.85, 1], backgroundColor: ['#4DA3FF', '#4DA3FF', '#FF5C5C', '#FF5C5C'], transition: { duration: 2, times: [0, 0.75, 0.82, 0.95], ease: 'easeOut' } },
                out: { opacity: 0, transition: { duration: 0.15 } },
              }}
            />
          </span>
        </span>
      );
    default: // scatter
      return (
        <span className="relative inline-block">
          {letters}
          <motion.span variants={underline} className="absolute left-0 right-0 -bottom-[0.04em] h-[0.11em] rounded-full bg-gradient-to-r from-[#FF5C5C] to-[#FF8A5C]" />
          {DOCS.map((doc, k) => (
            <motion.span
              key={k}
              className="absolute top-0 pointer-events-none text-[#E6EDF3]/75"
              style={{ left: doc.left }}
              variants={{
                in: { opacity: 0, y: '-1.3em', rotate: doc.r * 3 },
                show: { opacity: [0, 1, 1, 0], y: ['-1.3em', '0em', '0.2em', '0.5em'], rotate: [doc.r * 3, doc.r, doc.r, doc.r], transition: { delay: doc.d, duration: 1.5, times: [0, 0.35, 0.75, 1] } },
                out: { opacity: 0 },
              }}
            >
              <FileText className="w-[0.55em] h-[0.55em]" strokeWidth={2} />
            </motion.span>
          ))}
        </span>
      );
  }
}

// Motion-graphics phrase swap: each phrase has its own entrance look (see STYLES), then lifts out before the
// next one. Visual only (aria-hidden): the parent provides the readable text. Waits for `start`, then cycles
// every `interval` ms; reduced motion shows the first phrase still.
export function WordRotator({ words, suffix = '', start, interval = 2800, className = '' }: {
  words: string[];
  suffix?: string;
  start: boolean;
  interval?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [live, setLive] = useState(false);

  // Let the headline's own entrance (strike-through) land first
  useEffect(() => {
    if (!start) return;
    const t = setTimeout(() => setLive(true), reduce ? 0 : 1100);
    return () => clearTimeout(t);
  }, [start, reduce]);

  useEffect(() => {
    if (!live || reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [live, reduce, interval, words.length]);

  const word = words[i];
  const style = STYLES[i % STYLES.length];

  return (
    <span aria-hidden="true" className={`relative whitespace-nowrap ${className}`}>
      {/* Invisible copy holds the line height before the first phrase arrives */}
      {!live && <span className="invisible">{words[0]}{suffix}</span>}
      <AnimatePresence mode="wait">
        {live && (
          <motion.span
            key={word}
            className="inline-block"
            initial={reduce ? false : 'in'}
            animate="show"
            exit="out"
            // Parent holds the slot until the letters have left
            variants={{ out: { opacity: 0, transition: { delay: 0.3, duration: 0.01 } } }}
          >
            <Phrase word={word} style={style} />
            <motion.span custom={word.length} variants={rise} className="inline-block text-[#F2F6FA]">
              {suffix}
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
