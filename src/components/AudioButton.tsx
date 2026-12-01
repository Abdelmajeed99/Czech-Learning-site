import { useState } from 'react';
import { Loader2, Snail, Volume2 } from 'lucide-react';
import { speakCzech } from '../utils/speech';

interface AudioButtonProps {
  text: string;
  rate: 0.65 | 1;
  showSlowOption?: boolean;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export function AudioButton({
  text,
  rate,
  showSlowOption = false,
  size = 'md',
  label,
}: AudioButtonProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'speaking'>('idle');

  const handlePlay = (customRate: 0.65 | 1) => {
    setStatus('loading');
    void speakCzech(
      text,
      customRate,
      () => setStatus('speaking'),
      () => setStatus('idle')
    );
  };

  const sizeClasses =
    size === 'sm'
      ? 'h-8 px-2.5 text-xs gap-1.5'
      : size === 'lg'
        ? 'h-11 px-4 text-sm gap-2'
        : 'h-9 px-3 text-xs gap-1.5';

  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handlePlay(rate);
        }}
        className={`inline-flex items-center justify-center rounded-xl font-semibold transition cursor-pointer ${sizeClasses} ${
          status === 'speaking'
            ? 'bg-[#C83E37] text-white shadow-sm ring-2 ring-[#C83E37]/30'
            : status === 'loading'
              ? 'bg-[#1D4E89] text-white opacity-90'
              : 'bg-[#1D4E89]/10 dark:bg-[#1D4E89]/25 text-[#1D4E89] dark:text-sky-300 hover:bg-[#1D4E89]/20 dark:hover:bg-[#1D4E89]/40'
        }`}
        title={`Listen (${rate === 0.65 ? 'Slow' : 'Normal'})`}
      >
        {status === 'loading' ? (
          <Loader2 className={`${iconSize} animate-spin`} />
        ) : (
          <Volume2
            className={`${iconSize} ${status === 'speaking' ? 'animate-pulse' : ''}`}
          />
        )}
        {label && <span>{label}</span>}
      </button>

      {showSlowOption && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePlay(0.65);
          }}
          className="inline-flex items-center justify-center h-9 px-2.5 rounded-xl text-xs font-medium bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition cursor-pointer gap-1"
          title="Play slowly (0.65×)"
        >
          <Snail className="w-3.5 h-3.5" />
          <span>0.65×</span>
        </button>
      )}
    </div>
  );
}
