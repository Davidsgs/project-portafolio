import {
  DraftingCompass, Handshake, Code2, Bot, MonitorCog,
  ChartLine, RefreshCw, ShieldCheck, Sparkles, Box,
  type LucideProps,
} from 'lucide-react';
import type { FC } from 'react';
import { trackPointer } from '@/lib/utils';
import { Rich } from '@/components/ui/Rich';

const ICON_MAP: Record<string, FC<LucideProps>> = {
  DraftingCompass, Handshake, Code2, Bot, MonitorCog,
  ChartLine, RefreshCw, ShieldCheck, Sparkles, Box,
};

interface SpotlightCardProps {
  item: {
    icon: string;
    color: string;
    title: string;
    desc: string;
  };
  index: number;
}

export function SpotlightCard({ item, index }: SpotlightCardProps) {
  const iconKey = item.icon.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
  const IconComponent = ICON_MAP[iconKey] ?? Box;

  return (
    <div
      onPointerMove={trackPointer}
      className="group glass prism-edge spotlight relative h-full overflow-hidden rounded-[22px] p-7 md:p-8 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:hover:-translate-y-1"
      style={{ '--spot': `${item.color}26` } as React.CSSProperties}
    >
      <div className="relative z-10 flex items-start justify-between mb-8">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:group-hover:scale-110 md:group-hover:-rotate-6"
          // Opaque base under the tint: on the light iOS glass a see-through tile washed the icon out
          style={{
            background: `linear-gradient(135deg, ${item.color}45, ${item.color}12), #0B0F14`,
            boxShadow: `inset 0 0 0 1px ${item.color}70, 0 8px 24px -8px ${item.color}80`,
            color: `color-mix(in srgb, ${item.color} 60%, white)`,
          }}
        >
          <IconComponent size={21} strokeWidth={2} />
        </div>
        <span className="font-space-grotesk text-[11px] font-semibold tracking-[0.2em] text-[#E6EDF3]/45">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="relative z-10">
        <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-[#F2F6FA] mb-2.5 leading-tight">
          {item.title}
        </h3>
        <p className="t-body">
          <Rich text={item.desc} />
        </p>
      </div>
    </div>
  );
}
