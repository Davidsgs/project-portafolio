import React from 'react';

export default function Footer({ dict }: { dict: any }) {
  return (
    <footer className="w-full border-t border-white/5 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 py-16 w-full max-w-[1440px] mx-auto gap-8">
        <div className="text-lg font-bold text-[#eadef2]">Nostra Labs</div>
        <div className="flex gap-8 font-['Inter'] text-[0.6875rem] uppercase tracking-[0.05em]">
          <a className="text-[#eadef2]/60 hover:text-brand-cyan transition-colors duration-200" href="#">Twitter</a>
          <a className="text-[#eadef2]/60 hover:text-brand-cyan transition-colors duration-200" href="#">Github</a>
          <a className="text-[#eadef2]/60 hover:text-brand-cyan transition-colors duration-200" href="#">LinkedIn</a>
        </div>
        <div className="font-['Inter'] text-[0.6875rem] uppercase tracking-[0.05em] text-[#eadef2]/60">
          {dict.copy}
        </div>
      </div>
    </footer>
  );
}
