'use client';

import { createElement, useState, type FC } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  DraftingCompass, Handshake, Code2, Bot, MonitorCog,
  ChartLine, RefreshCw, ShieldCheck, Sparkles, Box,
  type LucideProps,
} from 'lucide-react';
import type { Dictionary } from '@/types';
import { MarkerText } from '@/components/ui/MarkerText';

type Groups = Dictionary['services']['groups'];
const EASE = [0.23, 1, 0.32, 1] as const;

const ICON_MAP: Record<string, FC<LucideProps>> = {
  DraftingCompass, Handshake, Code2, Bot, MonitorCog,
  ChartLine, RefreshCw, ShieldCheck, Sparkles, Box,
};
const iconFor = (name: string) =>
  ICON_MAP[name.split('-').map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join('')] ?? Box;

function useLoop() {
  const reduce = useReducedMotion();
  return (delay = 0, duration = 1.2) =>
    reduce ? { duration: 0 } : { duration, delay, ease: EASE, repeat: Infinity, repeatDelay: 1.6, repeatType: 'loop' as const };
}

// One small animation per group: a wireframe drawing itself, data moving between nodes, a heartbeat with uptime bars
function StageVisual({ index, color }: { index: number; color: string }) {
  const loop = useLoop();
  const stroke = { stroke: color, strokeWidth: 2, fill: 'none', strokeLinecap: 'round' as const };
  const draw = (d: number) => ({ initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: loop(d) });

  if (index === 0)
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        <motion.rect x="20" y="16" width="280" height="148" rx="12" {...stroke} {...draw(0)} />
        <motion.line x1="20" y1="40" x2="300" y2="40" {...stroke} {...draw(0.3)} />
        <motion.rect x="36" y="56" width="70" height="92" rx="6" {...stroke} strokeOpacity={0.6} {...draw(0.5)} />
        <motion.rect x="122" y="56" width="162" height="40" rx="6" {...stroke} strokeOpacity={0.6} {...draw(0.7)} />
        <motion.line x1="122" y1="114" x2="250" y2="114" {...stroke} strokeOpacity={0.4} {...draw(0.9)} />
        <motion.line x1="122" y1="132" x2="210" y2="132" {...stroke} strokeOpacity={0.4} {...draw(1)} />
      </svg>
    );

  if (index === 1) {
    const nodes = [[50, 90], [160, 36], [160, 144], [270, 90]];
    const edges = [[0, 1], [0, 2], [1, 3], [2, 3]];
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
        {edges.map(([a, b]) => (
          <line key={`${a}${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="rgba(255,255,255,0.14)" strokeWidth={2} />
        ))}
        {[[0, 1, 3], [0, 2, 3]].map((path, k) => (
          <motion.circle
            key={k}
            r={5}
            fill={color}
            initial={{ cx: nodes[0][0], cy: nodes[0][1] }}
            animate={{ cx: path.map((n) => nodes[n][0]), cy: path.map((n) => nodes[n][1]) }}
            transition={loop(k * 0.6, 1.6)}
          />
        ))}
        {nodes.map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r={12} fill="#0B0F14" stroke={k === 3 ? color : 'rgba(255,255,255,0.3)'} strokeWidth={2} />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
      <motion.path d="M20 80 H110 L126 44 L146 116 L162 64 L172 80 H300" {...stroke} {...draw(0)} />
      {Array.from({ length: 14 }, (_, k) => (
        <motion.rect
          key={k}
          x={20 + k * 20}
          y={136}
          width={12}
          height={24}
          rx={3}
          fill={color}
          initial={{ opacity: 0.15 }}
          animate={{ opacity: 0.85 }}
          transition={loop(0.6 + k * 0.05, 0.3)}
        />
      ))}
    </svg>
  );
}

// Group animation, swapped with a crossfade only when the group changes
function GroupVisual({ index, color, className }: { index: number; color: string; className: string }) {
  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          className="h-full"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <StageVisual index={index} color={color} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Phones: group tabs + stage ---------------- */

function ServicesTabs({ groups, label }: { groups: Groups; label: string }) {
  const [active, setActive] = useState(0);
  const g = groups[active];

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex gap-2 overflow-x-auto">
        {groups.map((grp, i) => (
          <button
            key={grp.label}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-[15px] font-bold tracking-[-0.02em] transition-colors duration-300 ${
              i === active ? 'bg-white/[0.07] text-[#F2F6FA]' : 'text-[#E6EDF3]/60'
            }`}
          >
            {grp.label.charAt(0) + grp.label.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div role="tabpanel" className="glass prism-edge relative mt-6 overflow-hidden rounded-[28px] p-6">
        <GroupVisual index={active} color={g.color} className="h-[150px]" />
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <p className="t-label mt-4 text-[#E6EDF3]/80">{g.title}</p>
            <ul className="mt-4 border-t border-white/10">
              {g.items.map((item) => (
                <li key={item.title} className="border-b border-white/10 py-5 last:border-b-0 last:pb-0">
                  {createElement(iconFor(item.icon), { size: 20, strokeWidth: 2, style: { color: item.color } })}
                  <h3 className="mt-3 text-[17px] font-semibold leading-tight text-[#F2F6FA]">{item.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#E6EDF3]/78"><MarkerText text={item.desc} color={g.color} /></p>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- Desktop: system map + stage ---------------- */

// Hub and node positions on a 1000×600 canvas (percent = x / 10, y / 6)
const HUBS = [[230, 300], [610, 160], [640, 450]];
const NODES = [
  [[90, 150], [70, 330], [200, 500]],
  [[450, 50], [800, 60], [870, 220]],
  [[470, 560], [860, 370], [880, 540]],
];

export function ServicesMap({ groups, label }: { groups: Groups; label: string }) {
  const [sel, setSel] = useState<[number, number]>([0, 0]);
  const reduce = useReducedMotion();
  const group = groups[sel[0]];
  const item = group.items[sel[1]];

  return (
    <>
      <div className="hidden grid-cols-[1fr_360px] items-center gap-10 lg:grid">
        <div className="relative aspect-[1000/600] w-full">
          <svg viewBox="0 0 1000 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {/* hub ↔ hub, with a point of light travelling along each link */}
            {[[0, 1], [0, 2], [1, 2]].map(([a, b]) => (
              <g key={`${a}${b}`}>
                <line x1={HUBS[a][0]} y1={HUBS[a][1]} x2={HUBS[b][0]} y2={HUBS[b][1]} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} strokeDasharray="4 6" />
                {!reduce && (
                  <motion.circle
                    r={3.5}
                    fill="#E6EDF3"
                    initial={{ cx: HUBS[a][0], cy: HUBS[a][1], opacity: 0 }}
                    animate={{ cx: [HUBS[a][0], HUBS[b][0]], cy: [HUBS[a][1], HUBS[b][1]], opacity: [0, 0.8, 0] }}
                    transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity, repeatDelay: 1.2, delay: a + b * 0.5 }}
                  />
                )}
              </g>
            ))}
            {/* hub → service */}
            {NODES.map((ns, gi) =>
              ns.map(([x, y], ni) => {
                const on = sel[0] === gi && sel[1] === ni;
                return (
                  <motion.line
                    key={`${gi}${ni}`}
                    x1={HUBS[gi][0]}
                    y1={HUBS[gi][1]}
                    x2={x}
                    y2={y}
                    strokeWidth={on ? 2.5 : 1.5}
                    initial={false}
                    animate={{ stroke: on ? groups[gi].color : sel[0] === gi ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.1)' }}
                    transition={{ duration: 0.3 }}
                  />
                );
              })
            )}
          </svg>

          {groups.map((g, gi) => (
            <button
              key={g.label}
              onClick={() => setSel([gi, 0])}
              className={`t-label glass-chip absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full border px-4 py-2 transition-colors duration-300 ${
                sel[0] === gi ? 'text-[#F2F6FA]' : 'text-[#E6EDF3]/70'
              }`}
              style={{ left: `${HUBS[gi][0] / 10}%`, top: `${HUBS[gi][1] / 6}%`, borderColor: sel[0] === gi ? g.color : `${g.color}55` }}
            >
              {g.label}
            </button>
          ))}

          {groups.map((g, gi) =>
            g.items.map((it, ni) => {
              const on = sel[0] === gi && sel[1] === ni;
              const [x, y] = NODES[gi][ni];
              // The label sits on the side away from its hub, so the link never crosses it
              const above = y < HUBS[gi][1];
              return (
                <button
                  key={it.title}
                  onPointerEnter={() => setSel([gi, ni])}
                  onFocus={() => setSel([gi, ni])}
                  onClick={() => setSel([gi, ni])}
                  aria-pressed={on}
                  aria-label={it.title}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                  style={{ left: `${x / 10}%`, top: `${y / 6}%` }}
                >
                  <motion.span
                    className="grid h-10 w-10 place-items-center rounded-full border bg-[#0B0F14]"
                    initial={false}
                    animate={{ scale: on ? 1.15 : 1, borderColor: on ? g.color : 'rgba(255,255,255,0.2)' }}
                    transition={{ duration: 0.3, ease: EASE }}
                    style={{ color: on ? g.color : 'rgba(230,237,243,0.7)' }}
                  >
                    {createElement(iconFor(it.icon), { size: 17, strokeWidth: 2 })}
                  </motion.span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[13px] font-medium transition-colors duration-300 ${
                      above ? 'bottom-full mb-2' : 'top-full mt-2'
                    } ${on ? 'text-[#F2F6FA]' : 'text-[#E6EDF3]/70'}`}
                  >
                    {it.title}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Stage: the group's animation + the selected service */}
        <div className="glass prism-edge rounded-[28px] p-7" aria-live="polite">
          <span className="t-label text-[#E6EDF3]/70">{group.label}</span>
          <GroupVisual index={sel[0]} color={group.color} className="mt-4 h-[150px]" />
          <div className="mt-5 border-t border-white/10 pt-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {createElement(iconFor(item.icon), { size: 24, strokeWidth: 2, style: { color: item.color } })}
                <h3 className="mt-3 text-[22px] font-semibold leading-tight text-[#F2F6FA]">{item.title}</h3>
                <p className="t-body mt-2"><MarkerText text={item.desc} color={group.color} /></p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Phones and tablets: the map doesn't fit, so it becomes tabs + stage */}
      <div className="lg:hidden">
        <ServicesTabs groups={groups} label={label} />
      </div>
    </>
  );
}
