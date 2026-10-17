import React from 'react';

export type LegalDoc = {
  label: string;
  title: string;
  updated: string;
  intro: string;
  sections: { h: string; p: string[] }[];
};

export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <main className="relative w-full flex-grow px-5 pt-36 pb-24 md:pt-44">
      <article className="mx-auto max-w-[760px]">
        <span className="t-label text-[#E6EDF3]/80">{doc.label}</span>
        <h1 className="t-h2 mt-4 text-[#F2F6FA]">{doc.title}</h1>
        <p className="mt-3 text-[14.5px] text-[#E6EDF3]/60">{doc.updated}</p>
        <p className="t-lead mt-8 text-[#E6EDF3]/80">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.h} className="mt-12 border-t border-white/10 pt-8">
            <h2 className="text-[18px] font-semibold text-[#F2F6FA]">{s.h}</h2>
            {s.p.map((p) => (
              <p key={p} className="t-body mt-3 text-[#E6EDF3]/80">{p}</p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}
