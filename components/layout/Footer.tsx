/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-page-custom-font */
import React from 'react';

export default function Footer({ dict }: { dict: any }) {
  return (
    <footer className="w-full bg-[#16121D] border-t border-white/5 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 py-12 w-full max-w-[1440px] mx-auto gap-8">
        <div className="text-xl font-bold tracking-tighter text-white">Nostra Labs</div>
        <div className="flex gap-8 font-mono text-[0.65rem] uppercase tracking-widest">
          <a className="text-gray-500 hover:text-[#38f2f2] transition-colors duration-200" href="#">Twitter</a>
          <a className="text-gray-500 hover:text-[#38f2f2] transition-colors duration-200" href="#">Github</a>
          <a className="text-gray-500 hover:text-[#38f2f2] transition-colors duration-200" href="#">LinkedIn</a>
        </div>
        <div className="font-mono text-[0.65rem] uppercase tracking-widest text-gray-500">
          {dict.copy}
        </div>
      </div>
    </footer>
  );
}
