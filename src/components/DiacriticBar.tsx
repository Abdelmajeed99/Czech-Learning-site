import { useState } from 'react';
import { CZECH_DIACRITICS_LOWER, CZECH_DIACRITICS_UPPER } from '../data/phonetics';

interface DiacriticBarProps {
  onInsert: (char: string) => void;
  compact?: boolean;
}

export function DiacriticBar({ onInsert, compact = false }: DiacriticBarProps) {
  const [upper, setUpper] = useState(false);
  const chars = upper ? CZECH_DIACRITICS_UPPER : CZECH_DIACRITICS_LOWER;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setUpper((v) => !v)}
        className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
          upper
            ? 'border-[#1D4E89] bg-[#1D4E89] text-white'
            : 'border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
        }`}
        title="Toggle uppercase Czech characters"
      >
        Shift {upper ? 'ON' : 'off'}
      </button>
      {chars.map((ch) => (
        <button
          key={ch}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onInsert(ch)}
          className={`rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800/90 font-semibold text-stone-800 dark:text-stone-100 shadow-xs hover:border-[#C83E37] hover:bg-[#C83E37]/5 hover:text-[#C83E37] active:scale-95 transition cursor-pointer ${
            compact ? 'px-2 py-1 text-xs' : 'min-w-8 px-2.5 py-1.5 text-sm'
          }`}
        >
          {ch}
        </button>
      ))}
    </div>
  );
}
