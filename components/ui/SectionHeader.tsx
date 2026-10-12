import { FadeIn } from '@/components/ui/FadeIn';
import { Rich } from '@/components/ui/Rich';
import { cn } from '@/lib/utils';

export function SectionChip({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <span className={cn('t-label glass-chip inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[#E6EDF3]', className)}>
      <span className="rounded-full bg-gradient-to-br from-[#4DA3FF] to-[#00D1B2] text-[#06101C] px-2 py-0.5 tracking-[0.06em]">
        {index}
      </span>
      {label}
    </span>
  );
}

interface SectionHeaderProps {
  label: string;
  title: string;
  index: string;
  body?: string;
  className?: string;
}

// Shared header: numbered label chip + title (+ optional body). `*word*` highlights.
export function SectionHeader({ label, title, index, body, className }: SectionHeaderProps) {
  return (
    <div className={cn('flex flex-col items-center text-center gap-5 mb-14 md:mb-16', className)}>
      <FadeIn>
        <SectionChip index={index} label={label} />
      </FadeIn>
      <FadeIn delay={0.08}>
        <h2 className="t-h2 max-w-[760px]">
          <Rich text={title} tone="accent" />
        </h2>
      </FadeIn>
      {body && (
        <FadeIn delay={0.16}>
          <p className="t-lead max-w-[560px]"><Rich text={body} /></p>
        </FadeIn>
      )}
    </div>
  );
}
