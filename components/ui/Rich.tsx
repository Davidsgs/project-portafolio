// Renders `*keyword*` from the dictionaries as emphasis.
// strong: brighter + heavier inside body copy. accent/danger/teal: colored, for headings.
const TONES = {
  strong: 'font-semibold text-[#F2F6FA]',
  accent: 'font-[inherit] text-[#4DA3FF]',
  danger: 'font-[inherit] text-[#FF5C5C]',
  teal: 'font-[inherit] text-[#00D1B2]',
};

export function Rich({ text, tone = 'strong' }: { text: string; tone?: keyof typeof TONES }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <strong key={i} className={TONES[tone]}>
            {part.slice(1, -1)}
          </strong>
        ) : (
          part
        )
      )}
    </>
  );
}
