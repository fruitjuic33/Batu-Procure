interface LetterRollProps {
  text: string;
  className?: string;
}

/**
 * Pure-CSS rolling letter hover (see .letter-roll in globals.css).
 * No client JS needed: the copy spans are aria-hidden and the full word
 * is exposed to assistive tech via aria-label.
 */
export function LetterRoll({ text, className = "" }: LetterRollProps) {
  const chars = text.split("");

  return (
    <span className={`letter-roll group/roll ${className}`} aria-label={text}>
      <span className="roll-inner" aria-hidden="true">
        {chars.map((char, i) => (
          <span key={i} className="roll-char">
            {char}
          </span>
        ))}
        {chars.map((char, i) => (
          <span key={`c-${i}`} className="roll-copy">
            {char}
          </span>
        ))}
      </span>
    </span>
  );
}
