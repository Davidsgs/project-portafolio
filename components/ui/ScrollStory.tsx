'use client';

import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue
} from 'framer-motion';
import { Search, Lock, CheckCheck, ChevronLeft, Clock, Mail, Check, FileSpreadsheet } from 'lucide-react';
import type { Dictionary } from '@/types';
import { Rich } from '@/components/ui/Rich';
import { cn } from '@/lib/utils';
import { Phrase, STYLES } from '@/components/ui/WordRotator';

type Urgency = Dictionary['urgency'];
type Phone = Urgency['phone'];

const EASE = [0.23, 1, 0.32, 1] as const;
const COLORS = ['#4DA3FF', '#FF5C5C', '#FF5C5C', '#FF5C5C'];
// Status-bar clock per scene: the story jumps hours, then a day
const CLOCK = ['12:40', '12:45', '20:45', '09:12'];

// 0→1 progress inside scene `i` of `n`, from the story's overall scroll progress
function useScene(progress: MotionValue<number>, i: number, n: number) {
  return useTransform(progress, (v) => Math.min(1, Math.max(0, v * n - i)));
}

/* ---------- Scenes (each fills the phone screen) ---------- */

function SearchScene({ t, p }: { t: MotionValue<number>; p: Phone }) {
  const typed = (v: number) => Math.round(Math.min(1, v / 0.55) * p.query.length);
  const [chars, setChars] = useState(() => typed(t.get()));
  useMotionValueEvent(t, 'change', (v) => setChars(typed(v)));
  const tap = useTransform(t, [0.65, 0.8], [0, 1]);

  return (
    <div className="px-3.5 pt-3 space-y-3">
      <div className="flex items-center gap-2 h-9 rounded-full bg-white/[0.08] border border-white/10 px-3 text-[11px] text-[#E6EDF3]">
        <Search size={13} className="text-[#E6EDF3]/60 shrink-0" />
        <span className="truncate">{p.query.slice(0, chars)}</span>
        <span className="w-px h-3.5 bg-[#4DA3FF] animate-[caret_1.06s_step-end_infinite]" />
      </div>

      <motion.div style={{ opacity: tap }} className="relative rounded-xl p-2.5 bg-[#4DA3FF]/[0.1] border border-[#4DA3FF]/40">
        <div className="text-[8px] font-semibold text-[#E6EDF3]/60">{p.ad} · {p.site}</div>
        <div className="text-[11px] font-semibold text-[#8EC5FF] leading-tight mt-0.5">{p.resultTitle}</div>
        <div className="text-[9px] text-[#E6EDF3]/65 mt-0.5">{p.resultDesc}</div>
        {/* Finger tap */}
        <span className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6">
          <span className="absolute inset-0 rounded-full bg-white/40 animate-ring-pulse" />
          <span className="absolute inset-1.5 rounded-full bg-white/70" />
        </span>
      </motion.div>

      {[0, 1, 2].map((k) => (
        <div key={k} className="rounded-xl p-2.5 bg-white/[0.04] space-y-1.5">
          <div className="h-1.5 w-1/3 rounded-full bg-white/10" />
          <div className="h-2 w-4/5 rounded-full bg-white/15" />
          <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
        </div>
      ))}
    </div>
  );
}

function ChatScene({ t, p }: { t: MotionValue<number>; p: Phone }) {
  const wait = useTransform(t, [0.45, 0.65], [0, 1]);
  const waitY = useTransform(t, [0.45, 0.65], [8, 0]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 px-2.5 py-2 border-b border-white/[0.06] bg-white/[0.03]">
        <ChevronLeft size={14} className="text-[#E6EDF3]/70" />
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4DA3FF] to-[#423F92] shrink-0" />
        <div className="min-w-0">
          <div className="text-[11px] font-semibold text-[#E6EDF3] truncate">{p.chatName}</div>
          <div className="text-[8.5px] text-[#E6EDF3]/55 truncate">{p.lastSeen}</div>
        </div>
      </div>

      <div className="flex-1 px-3 pt-4 flex flex-col items-end gap-2.5">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-[#005C4B] px-3 py-2 text-[11px] text-white leading-snug">
          {p.chatMsg}
          <span className="flex items-center justify-end gap-1 mt-1 text-[8px] text-white/60">
            12:41 <CheckCheck size={11} className="text-[#53BDEB]" />
          </span>
        </div>
        <div className="self-start max-w-[85%] rounded-2xl rounded-bl-md bg-white/[0.09] px-3 py-2 text-[11px] text-[#E6EDF3]/90 leading-snug">
          {p.autoReply}
          <span className="block text-right mt-1 text-[8px] text-white/45">12:41</span>
        </div>
        <motion.div
          style={{ opacity: wait, y: waitY }}
          className="self-center mt-1.5 flex items-center gap-1.5 rounded-full bg-[#FF5C5C]/15 border border-[#FF5C5C]/40 px-3 py-1.5 text-[10px] font-semibold text-[#FF8A8A]"
        >
          <Clock size={11} /> {p.noReply}
        </motion.div>
      </div>
    </div>
  );
}

// The quote, built by hand: spreadsheet cells fill one by one while the clock keeps running
const SHEET_ROWS = 6;
const SHEET_CELLS = SHEET_ROWS * 3;

function SheetScene({ t, p }: { t: MotionValue<number>; p: Phone }) {
  const cells = (v: number) => Math.floor(Math.min(1, v / 0.85) * SHEET_CELLS);
  // Start from the current value: on desktop the scene can mount mid-scrub
  const [filled, setFilled] = useState(() => cells(t.get()));
  useMotionValueEvent(t, 'change', (v) => setFilled(cells(v)));
  // 7 h 35 min -> 8 h 04 min
  const elapsed = useTransform(t, (v) => {
    const m = 455 + Math.round(Math.min(1, v) * 29);
    return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')} min`;
  });

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-1.5 px-2.5 py-2 bg-[#1D6F42]/25 border-b border-white/[0.06] text-[9px] font-semibold text-[#E6EDF3]/85">
        <FileSpreadsheet size={11} className="text-[#3DDC84] shrink-0" />
        <span className="truncate">{p.sheetName}</span>
      </div>
      <div className="grid grid-cols-[14px_repeat(3,1fr)] mx-2 mt-2 rounded-sm overflow-hidden border border-white/10 text-[7px] text-[#E6EDF3]/40">
        <span className="bg-white/[0.04]" />
        {['A', 'B', 'C'].map((c) => (
          <span key={c} className="text-center py-0.5 bg-white/[0.04] border-l border-white/10">{c}</span>
        ))}
        {Array.from({ length: SHEET_ROWS }, (_, r) => (
          <Fragment key={r}>
            <span className="flex items-center justify-center bg-white/[0.04] border-t border-white/10">{r + 1}</span>
            {[0, 1, 2].map((c) => {
              const i = r * 3 + c;
              return (
                <span
                  key={c}
                  className={cn(
                    'h-[18px] flex items-center px-1 border-t border-l border-white/10',
                    i === filled && 'bg-[#3DDC84]/10 outline outline-1 -outline-offset-1 outline-[#3DDC84]'
                  )}
                >
                  {i < filled && <span className="block h-1 rounded-full bg-white/25" style={{ width: `${40 + ((i * 37) % 50)}%` }} />}
                </span>
              );
            })}
          </Fragment>
        ))}
      </div>
      <div className="flex-1 flex flex-col items-center justify-center gap-1">
        <Clock size={14} className="text-[#FF5C5C]" />
        <motion.span className="font-space-grotesk text-[20px] font-bold tabular-nums text-[#FF8A8A]">{elapsed}</motion.span>
      </div>
    </div>
  );
}

function LostScene({ t, p }: { t: MotionValue<number>; p: Phone }) {
  // Notification drops in from above the screen like a real push
  const y = useTransform(t, [0.15, 0.45], [-90, 0]);
  const o = useTransform(t, [0.15, 0.35], [0, 1]);

  return (
    <div className="h-full flex flex-col items-center pt-6">
      <div className="text-[9px] font-medium text-[#E6EDF3]/60">{p.tomorrow}</div>
      <div className="font-space-grotesk text-[46px] font-semibold text-[#E6EDF3] leading-none tracking-tight">{CLOCK[3]}</div>
      <motion.div
        style={{ y, opacity: o }}
        className="mt-5 mx-2.5 self-stretch flex gap-2.5 items-start rounded-2xl bg-white/[0.12] border border-white/15 p-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
      >
        <div className="w-7 h-7 rounded-lg bg-[#22C55E] flex items-center justify-center shrink-0">
          <Mail size={14} className="text-white" />
        </div>
        <div className="min-w-0">
          <div className="text-[8.5px] font-semibold uppercase tracking-wider text-[#E6EDF3]/55">{p.notifApp}</div>
          <div className="text-[11px] font-semibold text-white leading-tight">{p.notifTitle}</div>
          <div className="text-[10px] text-[#E6EDF3]/75 leading-snug">{p.notifBody}</div>
        </div>
      </motion.div>
    </div>
  );
}

// Desktop ending: the customer's request gets confirmed by the competitor instead of you
function CheckoutScene({ t, p }: { t: MotionValue<number>; p: Phone }) {
  const pop = useTransform(t, [0.1, 0.35], [0.6, 1]);
  const o = useTransform(t, [0.1, 0.3], [0, 1]);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center px-6">
      <motion.div style={{ scale: pop, opacity: o }} className="w-12 h-12 rounded-full bg-[#22C55E] flex items-center justify-center shadow-[0_0_30px_rgba(34,197,94,0.45)]">
        <Check size={24} strokeWidth={3} className="text-white" />
      </motion.div>
      <div className="mt-3 text-[15px] font-semibold text-white">{p.notifTitle}</div>
      <div className="text-[10px] text-[#E6EDF3]/70 mt-0.5">{p.notifBody}</div>
      <div className="mt-4 w-full max-w-[220px] rounded-xl bg-white/[0.05] p-2.5 space-y-1.5">
        {['w-3/4', 'w-1/2', 'w-2/3'].map((w) => (
          <div key={w} className="flex justify-between gap-3">
            <div className={cn('h-1.5 rounded-full bg-white/15', w)} />
            <div className="h-1.5 w-8 rounded-full bg-white/15" />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-[9px] text-[#E6EDF3]/50">
        <Clock size={10} /> {p.tomorrow} · {CLOCK[3]}
      </div>
    </div>
  );
}

/* ---------- Story ---------- */

const SCENE_FADE = {
  initial: { opacity: 0, scale: 0.97 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.02 },
  transition: { duration: 0.35, ease: EASE }
};

// Phone tilt/zoom per stage (mobile steps between stages, so the camera moves per stage, not per pixel)
const PHONE_TILT = [-4, -1.5, 1, 3];
const PHONE_SCALE = [0.95, 0.98, 1, 0.97];

const isPhone = () => window.matchMedia('(max-width: 767px)').matches;

// Scrollytelling: the stage pins for the length of the story while a device plays one scene per
// step — a phone on mobile, a browser window on desktop.
// Desktop scrubs with the scroll. Mobile moves one whole stage per swipe (native scroll is off over the
// pinned stage) and each scene plays on its own clock once it lands.
export function ScrollStory({ dict, onDone }: { dict: Urgency; onDone: (done: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const n = dict.steps.length;
  const [step, setStep] = useState(0);
  const [pinned, setPinned] = useState(false);
  const doneRef = useRef(false);
  const reduce = useReducedMotion();

  const { scrollYProgress: progress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(progress, 'change', (v) => {
    setStep(Math.min(n - 1, Math.floor(v * n)));
    setPinned(v > 0 && v < 1);
    if ((v > 0.97) !== doneRef.current) onDone((doneRef.current = v > 0.97));
  });

  const scenes = [useScene(progress, 0, n), useScene(progress, 1, n), useScene(progress, 2, n), useScene(progress, 3, n)];

  // Camera: the device drifts and tilts as the story goes wrong; the frame closes in with red
  const scale = useTransform(progress, [0, 0.75, 1], reduce ? [1, 1, 1] : [0.94, 1, 0.97]);
  const rotateY = useTransform(progress, [0, 1], reduce ? [0, 0] : [-10, 6]);
  const rotateX = useTransform(progress, [0, 1], reduce ? [0, 0] : [6, -2]);
  const vignette = useTransform(progress, [0.2, 0.9], [0, 1]);

  // Mobile scenes run on a clock that restarts whenever a new stage lands
  const timed = useMotionValue(0);
  useEffect(() => {
    if (reduce) { timed.set(1); return; }
    timed.set(0);
    const c = animate(timed, 1, { duration: 2.2, ease: 'easeOut' });
    return () => c.stop();
  }, [step, reduce, timed]);

  // Jump to stage k (centered in its scroll range). k = n leaves below the story, k = -1 above it.
  const goTo = useCallback((k: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const target = k >= n
      ? top + el.offsetHeight - window.innerHeight * 0.5
      : k < 0
        ? top - window.innerHeight * 0.6
        : top + (el.offsetHeight - window.innerHeight) * ((k + 0.5) / n);
    window.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
  }, [n, reduce]);

  // Phone: if momentum leaves the page between two stages (e.g. arriving from above), settle on the nearest
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const v = progress.get();
        if (v <= 0 || v >= 1 || !isPhone()) return;
        const k = Math.min(n - 1, Math.floor(v * n));
        if (Math.abs(v * n - (k + 0.5)) > 0.08) goTo(k);
      }, 140);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener('scroll', onScroll); };
  }, [goTo, n, progress]);

  const touch = useRef<{ x: number; y: number } | null>(null);
  const onSwipe = (e: React.TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    const ax = Math.abs(dx), ay = Math.abs(dy);
    if (ax >= 50 && ax > ay * 1.5) {
      if (dx < 0) goTo(step + 1);
      else if (step > 0) goTo(step - 1);
    } else if (pinned && ay >= 40 && isPhone()) {
      goTo(dy < 0 ? step + 1 : step - 1);
    }
  };

  const color = COLORS[step];
  const s = dict.steps[step];
  const p = dict.phone;
  const t = scenes[step];
  const urls = [p.query, p.contactUrl, p.sheetName, p.rivalUrl];

  const glow = `0 30px 80px -20px rgba(0,0,0,0.8), 0 0 60px -10px ${color}55, inset 0 0 0 1px rgba(255,255,255,0.12)`;
  const lossTint = (
    <div className="absolute inset-0 pointer-events-none bg-[#FF5C5C]/10 transition-opacity duration-700" style={{ opacity: step === 3 ? 1 : 0 }} />
  );
  const progressDots = (className: string) => (
    <div className={cn('relative z-10 flex gap-1.5', className)} aria-hidden="true">
      {dict.steps.map((_, i) => (
        <span
          key={i}
          className="h-1 rounded-full transition-[width,background-color] duration-500"
          style={{ width: i === step ? 22 : 6, background: i <= step ? COLORS[i] : 'rgba(255,255,255,0.18)' }}
        />
      ))}
    </div>
  );

  return (
    <div ref={ref} className="relative" style={{ height: `${n * 85 + 100}svh` }}>
      {/* Stage is the *large* viewport tall, so when the mobile URL bar hides there's no uncovered strip
          under it; the extra bottom padding (lvh - svh) keeps the content centered in the visible area
          while the bar is showing. Swipes step through the scenes; on phones, native scroll is off while pinned. */}
      <div
        className={cn(
          'sticky top-0 h-lvh flex flex-col md:flex-row items-center justify-center md:gap-14 lg:gap-20 pt-20 pb-[calc(100lvh-100svh+2rem)] px-5 md:px-12',
          pinned ? 'touch-none md:touch-pan-y' : 'touch-pan-y'
        )}
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={onSwipe}
      >
        {/* Scene light: blue while there's hope, red once it's lost. Spills 60vh past the stage and
            fades out, so when the stage unpins the red bleeds into the next block instead of ending in a line.
            The top fades in too, so the header above flows into the stage without a seam. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -bottom-[60vh] pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_55%,transparent)]"
        >
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: step === 0 ? 1 : 0, background: 'radial-gradient(60vw 45vh at 50% 58vh, rgba(77,163,255,0.28), transparent 70%)' }}
          />
          <div
            className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: step === 0 ? 0 : 1, background: 'radial-gradient(80vw 70vh at 50% 70vh, rgba(255,92,92,0.24), transparent 72%)' }}
          />
          {/* Vignette lives in this tall faded layer too: its opacity is scroll-driven from JS and can lag
              the compositor's sticky release by a few frames, so it must never have a bottom edge to show. */}
          <motion.div
            style={{ opacity: vignette }}
            className="absolute inset-0 will-change-[opacity] shadow-[inset_0_0_120px_40px_rgba(120,0,0,0.55)] md:shadow-[inset_0_0_220px_60px_rgba(120,0,0,0.5)]"
          />
        </div>

        {/* Giant timestamp behind the device, like a film title card */}
        <AnimatePresence>
          <motion.div
            key={'bg' + step}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            aria-hidden="true"
            className="absolute top-[56%] md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-space-grotesk font-bold text-[16vw] md:text-[14vw] leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(230,237,243,0.12)] md:[-webkit-text-stroke:1px_rgba(230,237,243,0.08)]"
          >
            {s.time}
          </motion.div>
        </AnimatePresence>

        {/* Whole story for screen readers; the animated caption below is visual only */}
        <ol className="sr-only">
          {dict.steps.map((st) => <li key={st.time}>{st.time}: {st.title}. {st.desc.replace(/\*/g, '')}</li>)}
        </ol>

        {/* Caption */}
        <div className="relative z-10 w-full max-w-[340px] md:max-w-[380px] text-center md:text-left" aria-hidden="true">
          <div className="min-h-[158px] md:min-h-[262px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <span className="t-label inline-block rounded-full px-2.5 py-1 mb-2.5 md:mb-4 tabular-nums text-[#0B0F14]" style={{ background: color }}>
                  {s.time}
                </span>
                <h3 className="text-[22px] md:text-[clamp(2rem,3.2vw,2.9rem)] font-semibold md:font-bold tracking-[-0.02em] md:tracking-[-0.03em] md:leading-[1.05] text-[#F2F6FA] mb-1.5 md:mb-4">
                  {s.title}
                </h3>
                <p className="t-body text-[15px] md:text-[18px] leading-snug md:leading-relaxed">
                  <Rich text={s.desc} />
                </p>
                {s.reason !== undefined && (
                  // Ties the step back to the headline: same phrase, same animation
                  <span className="mt-3 md:mt-5 flex flex-wrap items-baseline justify-center md:justify-start gap-x-[0.35em] text-[15px] md:text-[19px] font-semibold">
                    <span className="font-medium text-[#E6EDF3]/60">{dict.reasonLabel}</span>
                    <motion.span initial={reduce ? false : 'in'} animate="show" className="whitespace-nowrap text-[#FF5C5C]">
                      <Phrase word={dict.titleWords[s.reason]} style={STYLES[s.reason % STYLES.length]} />
                    </motion.span>
                  </span>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          {progressDots('hidden md:flex mt-8')}
        </div>

        {/* Phone (mobile) */}
        <motion.div
          animate={{ rotate: reduce ? 0 : PHONE_TILT[step], scale: reduce ? 1 : PHONE_SCALE[step] }}
          transition={{ type: 'spring', duration: 0.8, bounce: 0.15 }}
          className="md:hidden relative z-10 mt-5 will-change-transform"
          aria-hidden="true"
        >
          <div
            className="relative h-[min(50svh,115vw,460px)] aspect-[9/18.5] rounded-[36px] p-[7px] bg-gradient-to-b from-[#2A3140] to-[#141821]"
            style={{ boxShadow: glow }}
          >
            <div className="relative h-full rounded-[29px] overflow-hidden [clip-path:inset(0_round_29px)] bg-[#0D1118]">
              {/* Device boxes are sized by height (width from aspect-ratio): Safari mis-sizes h-full children of
                a width + aspect-ratio + max-height box. clip-path: Safari can skip radius clipping for animated layers. */}
              {/* Status bar + island */}
              <div className="relative h-7 flex items-center justify-between px-5 text-[9px] font-semibold text-[#E6EDF3]">
                <span className="tabular-nums">{CLOCK[step]}</span>
                <span className="absolute left-1/2 -translate-x-1/2 top-1.5 w-[34%] h-[15px] rounded-full bg-black" />
                <span className="flex items-center gap-1">
                  <span className="flex items-end gap-[1.5px] h-2">
                    {[3, 5, 7, 8].map((h) => <span key={h} className="w-[2px] rounded-sm bg-[#E6EDF3]" style={{ height: h }} />)}
                  </span>
                  <span className="w-4 h-2 rounded-[3px] border border-[#E6EDF3]/70 p-[1px]">
                    <span className="block h-full rounded-[1px] bg-[#E6EDF3]" style={{ width: step === 3 ? '30%' : '80%' }} />
                  </span>
                </span>
              </div>

              <div className="absolute inset-x-0 top-7 bottom-0">
                <AnimatePresence initial={false}>
                  <motion.div key={step} className="absolute inset-0" {...SCENE_FADE}>
                    {step === 0 && <SearchScene t={timed} p={p} />}
                    {step === 1 && <ChatScene t={timed} p={p} />}
                    {step === 2 && <SheetScene t={timed} p={p} />}
                    {step === 3 && <LostScene t={timed} p={p} />}
                  </motion.div>
                </AnimatePresence>
              </div>
              {lossTint}
            </div>
          </div>
        </motion.div>

        {/* Browser window (desktop) */}
        <div className="hidden md:block relative z-10 [perspective:1400px]" aria-hidden="true">
          <motion.div
            style={{ rotateY, rotateX, scale, boxShadow: glow }}
            className="relative will-change-transform h-[min(66svh,32.5vw,475px)] aspect-[16/10] rounded-2xl overflow-hidden [clip-path:inset(0_round_1rem)] bg-[#0D1118] flex flex-col"
          >
            {/* Chrome */}
            <div className="shrink-0 h-11 flex items-center gap-4 px-4 bg-[#161B24] border-b border-white/[0.06]">
              <span className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              </span>
              <div className="flex-1 max-w-[460px] mx-auto flex items-center gap-2 h-7 rounded-lg bg-white/[0.06] px-3 text-[12px] text-[#E6EDF3]/75">
                {step === 0 ? <Search size={12} /> : step === 2 ? <FileSpreadsheet size={12} /> : <Lock size={12} />}
                <span className="flex-1 truncate tabular-nums">{urls[step]}</span>
              </div>
              <span className="w-[54px]" />
            </div>

            {/* Viewport: scenes are designed at phone scale; zoom (layout-time, stays crisp — unlike a
                scale transform, which would upscale the scene's own layer as a bitmap) fills the window */}
            <div className="relative flex-1 overflow-hidden">
              <div className="absolute inset-0" style={{ zoom: 1.5 }}>
                <AnimatePresence initial={false}>
                  <motion.div key={step} className="absolute inset-0 max-w-[360px] mx-auto pt-2" {...SCENE_FADE}>
                    {step === 0 && <SearchScene t={t} p={p} />}
                    {step === 1 && <ChatScene t={t} p={p} />}
                    {step === 2 && <SheetScene t={t} p={p} />}
                    {step === 3 && <CheckoutScene t={t} p={p} />}
                  </motion.div>
                </AnimatePresence>
              </div>
              {lossTint}
            </div>
          </motion.div>
        </div>

        {progressDots('md:hidden mt-6')}
      </div>
    </div>
  );
}
