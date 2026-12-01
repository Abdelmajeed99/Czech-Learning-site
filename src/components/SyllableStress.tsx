interface SyllableStressProps {
  syllables: string[];
  className?: string;
}

/**
 * Highlights syllable #1 so beginners automatically internalize
 * Czech's golden first-syllable stress rule.
 */
export function SyllableStress({ syllables, className = '' }: SyllableStressProps) {
  return (
    <span className={`inline-flex flex-wrap items-center gap-0.5 ${className}`}>
      {syllables.map((syl, idx) => {
        const isFirst = idx === 0;
        return (
          <span key={`${syl}-${idx}`} className="inline-flex items-center">
            <span
              className={
                isFirst
                  ? 'font-bold text-[#C83E37] dark:text-rose-400 border-b-2 border-[#C83E37]/60 dark:border-rose-400/60 pb-0.5'
                  : 'text-stone-600 dark:text-stone-300'
              }
            >
              {syl}
            </span>
            {idx < syllables.length - 1 && (
              <span className="text-stone-300 dark:text-stone-600 mx-0.5">·</span>
            )}
          </span>
        );
      })}
    </span>
  );
}
