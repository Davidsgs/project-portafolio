'use client';

import { useEffect, useRef, useState } from 'react';

type LineColor = 'accent' | 'teal' | 'dim' | 'white';

interface ScriptLine {
  text: string;
  color: LineColor;
  typing: boolean;
}

const SCRIPT: ScriptLine[] = [
  { text: '$ noster init --project digital-future', color: 'accent', typing: true },
  { text: '✓ Bootstrapping workspace...', color: 'teal', typing: false },
  { text: '✓ Loading design system...', color: 'teal', typing: false },
  { text: '✓ Syncing services...', color: 'teal', typing: false },
  { text: '', color: 'dim', typing: false },
  { text: '// stack configured', color: 'dim', typing: false },
  { text: 'const config = {', color: 'white', typing: true },
  { text: '  frontend : ["Next.js", "TypeScript"],', color: 'white', typing: true },
  { text: '  backend  : ["Node.js", "Go"],', color: 'white', typing: true },
  { text: '  infra    : ["Docker", "Vercel"],', color: 'white', typing: true },
  { text: '};', color: 'white', typing: true },
  { text: '', color: 'dim', typing: false },
  { text: '$ noster deploy --env prod', color: 'accent', typing: true },
  { text: '✓ Build complete. Ready to ship.', color: 'teal', typing: false },
];

interface TerminalWindowProps {
  accent?: string;
  teal?: string;
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function TerminalWindow({ accent = '#4DA3FF', teal = '#00D1B2' }: TerminalWindowProps) {
  const [displayLines, setDisplayLines] = useState<{ text: string; color: LineColor }[]>([]);
  const [typingText, setTypingText] = useState('');
  const [typingColor, setTypingColor] = useState<LineColor>('accent');
  const bodyRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const resolveColor = (key: LineColor): string => {
    if (key === 'accent') return accent;
    if (key === 'teal') return teal;
    if (key === 'dim') return '#4B5563';
    return '#E6EDF3';
  };

  // Auto-scroll
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [displayLines, typingText]);

  // Typewriter loop. Every wait also blocks while the terminal is off-screen, so it stops
  // re-rendering once scrolled past instead of typing forever in the background.
  useEffect(() => {
    let dead = false;
    let visible = false;
    let wake: (() => void) | null = null;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake?.();
    });
    if (rootRef.current) io.observe(rootRef.current);

    const pause = async (ms: number) => {
      await sleep(ms);
      while (!visible && !dead) await new Promise<void>((r) => { wake = r; });
    };

    const run = async () => {
      while (!dead) {
        setDisplayLines([]);
        setTypingText('');

        for (const line of SCRIPT) {
          if (dead) return;
          setTypingColor(line.color);

          if (!line.typing || line.text === '') {
            await pause(line.text === '' ? 100 : 160);
            if (dead) return;
            setDisplayLines((prev) => [...prev, { text: line.text, color: line.color }]);
          } else {
            for (let i = 0; i <= line.text.length; i++) {
              if (dead) return;
              setTypingText(line.text.slice(0, i));
              const delay = line.color === 'accent'
                ? 42 + Math.random() * 38
                : 22 + Math.random() * 18;
              await pause(delay);
            }
            await pause(90);
            if (dead) return;
            setDisplayLines((prev) => [...prev, { text: line.text, color: line.color }]);
            setTypingText('');
          }
        }

        await pause(2800);
        if (dead) return;
        // Fade clear effect: remove lines one by one
        for (let i = 0; i < SCRIPT.length; i++) {
          if (dead) return;
          setDisplayLines((prev) => prev.slice(1));
          await pause(30);
        }
        setTypingText('');
        await pause(400);
      }
    };

    run();
    return () => { dead = true; wake?.(); io.disconnect(); };
  }, []);

  return (
    <div ref={rootRef} className="relative w-full max-w-[500px]">
      {/* Ambient glow */}
      <div
        className="absolute -inset-6 rounded-3xl opacity-20 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at 40% 60%, ${accent}, transparent 70%)` }}
      />

      {/* Window chrome */}
      <div
        className="glass prism-edge relative rounded-[22px] overflow-hidden"
        style={{ boxShadow: `inset 0 1px 0 rgba(150,200,255,0.12), 0 40px 100px -30px rgba(0,0,0,0.8), 0 0 80px -20px ${accent}40` }}
      >
        {/* Title bar */}
        <div className="relative flex items-center gap-[6px] px-4 py-[11px] bg-white/[0.03] border-b border-white/[0.06]">
          <div className="w-[11px] h-[11px] rounded-full bg-[#FF5F57]" />
          <div className="w-[11px] h-[11px] rounded-full bg-[#FFBD2E]" />
          <div className="w-[11px] h-[11px] rounded-full bg-[#28C840]" />
          <span className="absolute left-1/2 -translate-x-1/2 font-space-grotesk text-[11px] tracking-[0.14em] text-white/45 select-none">
            noster-cli — bash
          </span>
        </div>

        {/* Terminal body */}
        <div
          ref={bodyRef}
          className="relative bg-[#0B0F14]/55 px-5 pt-4 pb-5 font-mono text-[12.5px] leading-[1.85] h-[310px] overflow-y-auto"
          style={{ scrollbarWidth: 'none' }}
        >
          {/* Scanlines */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.012) 3px, rgba(255,255,255,0.012) 4px)',
            }}
          />

          {/* Completed lines */}
          <div className="relative z-10">
            {displayLines.map((line, i) => (
              <div key={i} style={{ color: resolveColor(line.color) }}>
                {line.text || ' '}
              </div>
            ))}

            {/* Typing line + cursor */}
            <div style={{ color: resolveColor(typingColor) }}>
              {typingText}
              <span
                className="inline-block w-[2px] h-[0.85em] align-middle ml-px rounded-sm animate-[caret_1.06s_step-end_infinite]"
                style={{ background: accent }}
              />
            </div>
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="flex items-center gap-3 px-4 py-[7px] bg-white/[0.03] border-t border-white/[0.06]">
          <span
            className="w-[6px] h-[6px] rounded-full animate-pulse"
            style={{ background: teal }}
          />
          <span className="font-space-grotesk text-[11px] tracking-widest text-white/55 uppercase">
            connected
          </span>
          <span className="ml-auto font-space-grotesk text-[11px] text-white/40">
            v2.1.0
          </span>
        </div>
      </div>
    </div>
  );
}
