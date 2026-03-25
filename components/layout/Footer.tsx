/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
import React from 'react';

export default function Footer({ dict }: { dict: any }) {
  return (
    <footer className="w-full bg-[#0B0F14] border-t border-[#E6EDF3]/5 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-12 w-full max-w-[1440px] mx-auto gap-8">
        <img src="/images/logotipo-alter-tzr.svg" alt="Noster Labs" className="h-16 md:h-24 w-auto" />
        <div className="flex gap-8 font-mono text-[0.65rem] uppercase tracking-widest">
          <a className="text-[#E6EDF3]/30 hover:text-[#4DA3FF] transition-colors duration-200" href="#twitter">Twitter</a>
          <a className="text-[#E6EDF3]/30 hover:text-[#4DA3FF] transition-colors duration-200" href="#github">Github</a>
          <a className="text-[#E6EDF3]/30 hover:text-[#00D1B2] transition-colors duration-200" href="#linkedin">LinkedIn</a>
        </div>
        <div className="font-mono text-[0.65rem] uppercase tracking-widest text-[#E6EDF3]/30 text-center">
          {dict.copy}
        </div>
      </div>
    </footer>
  );
}
