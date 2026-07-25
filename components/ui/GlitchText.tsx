interface GlitchTextProps {
  text: string;
  className?: string;
  highlightColor?: string;
}

export function GlitchText({ text, className, highlightColor = '#FF5C5C' }: GlitchTextProps) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean);

  return (
    <span className={`glitch-text ${className ?? ''}`}>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <span key={i} style={{ color: highlightColor }}>
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        )
      )}
    </span>
  );
}
