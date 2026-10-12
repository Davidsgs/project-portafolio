import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Rich } from '@/components/ui/Rich';
import Image from 'next/image';

interface PortfolioCardProps {
  item: {
    title: string;
    cat: string;
    desc: string;
    link?: string;
    img: string;
    placeholder?: boolean;
  };
}

export function PortfolioCard({ item }: PortfolioCardProps) {
  const live = !!item.link && !item.placeholder;

  return (
    <a
      href={item.link || '#'}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => { if (!live) e.preventDefault(); }}
      className={cn(
        'group glass prism-edge relative flex flex-col h-full rounded-[22px] overflow-hidden no-underline transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98]',
        live ? 'cursor-pointer md:hover:-translate-y-1.5' : 'cursor-default'
      )}
    >
      <div className="relative aspect-4/3 overflow-hidden m-2 mb-0 rounded-[16px] bg-[#0B0F14]">
        <Image
          src={item.img}
          alt={item.title}
          fill
          sizes="(min-width: 768px) 400px, 82vw"
          className={cn(
            'object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]',
            live && 'md:group-hover:scale-105',
            item.placeholder && 'opacity-40 grayscale'
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/60 via-transparent to-transparent" />

        {item.placeholder && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="glass-chip rounded-full px-4 py-2 t-label text-[#E6EDF3] uppercase">
              Próximamente
            </span>
          </div>
        )}

        {live && (
          <span className="glass-chip absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-[#E6EDF3] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:group-hover:rotate-45 md:group-hover:bg-white/15">
            <ArrowUpRight size={17} />
          </span>
        )}
      </div>

      <div className="relative p-5 md:p-6 flex flex-col flex-1">
        <span className="t-label block mb-2 text-[#00D1B2]">
          {item.cat}
        </span>
        <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[#F2F6FA] mb-2 leading-[1.2]">
          {item.title}
        </h3>
        <p className="t-body text-[14.5px] line-clamp-2">
          <Rich text={item.desc} />
        </p>
      </div>
    </a>
  );
}
