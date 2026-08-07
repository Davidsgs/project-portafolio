'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { X } from 'lucide-react';
import { SOCIAL_ICONS } from '@/lib/socialIcons';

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

const EASE = [0.16, 1, 0.3, 1] as const;

const contentVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.18 } }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } }
};

export function TeamMemberModal({ member, onClose }: TeamMemberModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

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
          className="fixed inset-0 z-[200] bg-[#0B0F14] overflow-y-auto md:overflow-hidden overscroll-contain"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={onClose}
        >
          <div className="relative min-h-full md:h-full flex flex-col md:flex-row">
            {/* Photo */}
            <div className="relative w-full h-[42vh] md:h-full md:w-1/2 shrink-0 overflow-hidden">
              <img
                src={member.image || '/images/team/default.webp'}
                alt={member.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  if (e.currentTarget.src.indexOf('/images/team/default.webp') === -1) {
                    e.currentTarget.src = '/images/team/default.webp';
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0B0F14] via-transparent to-transparent" />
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
                  className="text-[17px] md:text-[21px] font-light text-[#E6EDF3] leading-[1.7] mb-10 text-balance"
                >
                  {member.bio}
                </motion.p>

                {Object.keys(member.links).length > 0 && (
                  <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
                    {Object.entries(member.links).map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10 text-[13px] font-medium text-[#E6EDF3] capitalize no-underline transition-all duration-200"
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = `${member.color}18`;
                          e.currentTarget.style.borderColor = `${member.color}40`;
                          e.currentTarget.style.color = member.color;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(230,237,243,0.04)';
                          e.currentTarget.style.borderColor = 'rgba(230,237,243,0.08)';
                          e.currentTarget.style.color = '#E6EDF3';
                        }}
                      >
                        {SOCIAL_ICONS[platform] || <span className="text-[9px] font-bold">{platform[0].toUpperCase()}</span>}
                        {platform}
                      </a>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            </div>

            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Cerrar"
              className="fixed top-5 right-5 md:top-7 md:right-7 z-10 w-10 h-10 rounded-full bg-[#0B0F14]/70 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#E6EDF3] transition-colors duration-200 hover:bg-[#0B0F14]/90 hover:border-white/30"
            >
              <X size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
