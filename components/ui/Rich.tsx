// Renders `*keyword*` from the dictionaries as emphasis, and `~word~` as a struck-out word.
// Both animate in (underline / strike line) inside a `[data-shown]` ancestor; see globals.css.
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
      {text.split(/(\*[^*]+\*|~[^~]+~)/g).filter(Boolean).map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <strong key={i} className={`hl ${TONES[tone]}`}>
            {part.slice(1, -1)}
          </strong>
        ) : part.startsWith('~') && part.endsWith('~') ? (
          <span key={i} className="strike">{part.slice(1, -1)}</span>
        ) : (
          part
        )
      )}
    </>
  );
}
