'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { X } from 'lucide-react';
import { SOCIAL_ICONS } from '@/lib/socialIcons';
import { Rich } from '@/components/ui/Rich';
import Image from 'next/image';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  image?: string;
  color: string;
  links: Record<string, string>;
}

interface TeamMemberModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

const EASE = [0.16, 1, 0.3, 1] as const;

const contentVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.18 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } }
};

// Tinted shimmer + spinner while the photo downloads, then it develops in (fade, de-blur, settle).
function Photo({ src, alt, color }: { src: string; alt: string; color: string }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <>
      <div
        aria-hidden="true"
        className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${loaded ? 'opacity-0' : 'opacity-100'}`}
        style={{ background: `linear-gradient(135deg, ${color}26, #0B0F14 75%)` }}
      >
        <div className="absolute inset-0 photo-shimmer" />
        <div
          className="absolute top-1/2 left-1/2 -mt-5 -ml-5 w-10 h-10 rounded-full border-2 border-white/10 animate-spin motion-reduce:animate-none"
          style={{ borderTopColor: color }}
        />
      </div>
      <Image
        src={failed ? '/images/team/default.webp' : src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        onLoad={() => setLoaded(true)}
        onError={() => (failed ? setLoaded(true) : setFailed(true))}
        className={`object-cover transition-[opacity,scale,filter] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:scale-100 motion-reduce:blur-none ${
          loaded ? 'opacity-100 scale-100 blur-none' : 'opacity-0 scale-[1.06] blur-[10px]'
        }`}
      />
    </>
  );
}

export function TeamMemberModal({ member, onClose }: TeamMemberModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  useEffect(() => {
    if (!member) return;

    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [member, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {member && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="team-modal-name"
          className="fixed inset-0 z-[200] glass-strong overflow-y-auto md:overflow-hidden overscroll-contain"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
          transition={{ duration: 0.3, ease: EASE }}
          onClick={onClose}
        >
          <motion.div
            className="relative min-h-full md:h-full flex flex-col md:flex-row"
            initial={{ scale: 0.97, filter: 'blur(8px)' }}
            animate={{ scale: 1, filter: 'blur(0px)' }}
            exit={{ scale: 0.98, filter: 'blur(4px)' }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {/* Photo */}
            <div className="relative w-full h-[42vh] md:h-full md:w-1/2 shrink-0 overflow-hidden">
              <Photo key={member.name} src={member.image || '/images/team/default.webp'} alt={member.name} color={member.color} />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0B0F14]/90 via-transparent to-transparent" />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at 20% 0%, ${member.color}30, transparent 60%)` }}
              />
            </div>

            {/* Info panel */}
            <div className="relative flex-1 md:h-full md:overflow-y-auto overscroll-contain flex items-center">
              <motion.div
                variants={contentVariants}
                initial="hidden"
                animate="visible"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-[720px] mx-auto px-6 md:px-16 py-10 md:py-16"
              >
                <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
                  <div
                    className="w-[64px] h-[64px] shrink-0 rounded-full flex items-center justify-center border"
                    style={{
                      background: `linear-gradient(135deg, ${member.color}30, ${member.color}10)`,
                      borderColor: `${member.color}40`,
                      boxShadow: `0 0 24px ${member.color}35`
                    }}
                  >
                    <span className="font-poppins text-[20px] font-extrabold tracking-tight" style={{ color: member.color }}>
                      {member.avatar}
                    </span>
                  </div>
                  <div>
                    <div id="team-modal-name" className="text-[30px] md:text-[40px] font-black tracking-[-0.02em] text-[#E6EDF3] leading-[1.05]">
                      {member.name}
                    </div>
                    <div
                      className="font-space-grotesk text-[12px] md:text-[13px] font-bold tracking-[0.16em] uppercase"
                      style={{ color: member.color }}
                    >
                      {member.role}
                    </div>
                  </div>
                </motion.div>

                <motion.p
                  variants={itemVariants}
                  className="text-[18px] md:text-[22px] font-normal text-[#E6EDF3]/85 leading-[1.6] mb-10 text-balance"
                >
                  <Rich text={member.bio} />
                </motion.p>

                {Object.keys(member.links).length > 0 && (
                  <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
                    {Object.entries(member.links).map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ '--c': member.color } as React.CSSProperties}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-full glass-chip text-[13px] font-medium text-[#E6EDF3] capitalize no-underline transition-colors duration-200 active:scale-[0.97] hover:text-[var(--c)] hover:border-[color-mix(in_srgb,var(--c)_45%,transparent)] hover:bg-[color-mix(in_srgb,var(--c)_14%,transparent)]"
                      >
                        {SOCIAL_ICONS[platform] || <span className="text-[11px] font-bold">{platform[0].toUpperCase()}</span>}
                        {platform}
                      </a>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* Outside the scaled/filtered layer: `fixed` would otherwise anchor to it */}
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Cerrar"
            className="btn-glass glass-chip fixed top-5 right-5 md:top-7 md:right-7 z-10 w-11 h-11 cursor-pointer text-black md:text-[#E6EDF3]"
          >
            <X size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
