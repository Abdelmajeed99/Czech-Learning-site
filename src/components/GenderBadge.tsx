import type { Gender } from '../types';

export function GenderBadge({ gender }: { gender: Gender }) {
  if (gender === 'none') return null;

  const config = {
    m: {
      label: 'ten · Masc',
      classes: 'bg-sky-500/12 text-sky-700 dark:text-sky-300 border-sky-500/25',
    },
    f: {
      label: 'ta · Fem',
      classes: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/25',
    },
    n: {
      label: 'to · Neut',
      classes: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    },
  }[gender];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold tracking-wide ${config.classes}`}
    >
      {config.label}
    </span>
  );
}
