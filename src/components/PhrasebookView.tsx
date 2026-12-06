import { useMemo, useState } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import { PHRASEBOOK } from '../data/phrasebook';
import type { PhraseEntry } from '../data/phrasebook';
import { normalizeCzechForComparison } from '../utils/srs';
import { AudioButton } from './AudioButton';
import { ShadowControl } from './ShadowControl';

interface PhrasebookViewProps {
  speechRate: 0.65 | 1;
}

const CATEGORIES: Array<'All' | PhraseEntry['category']> = [
  'All',
  'Greetings',
  'Café & Pub',
  'Shopping',
  'Directions',
  'Help',
];

export function PhrasebookView({ speechRate }: PhrasebookViewProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | PhraseEntry['category']>('All');

  const filtered = useMemo(() => {
    const q = normalizeCzechForComparison(query, true);
    return PHRASEBOOK.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      const cz = normalizeCzechForComparison(p.czech, true);
      const en = normalizeCzechForComparison(p.english, true);
      return cz.includes(q) || en.includes(q);
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C83E37] dark:text-rose-400">
          <MessageCircle className="w-3.5 h-3.5" />
          Prague Survival Kit
        </span>
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mt-1">
          Everyday Czech Phrasebook
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Search in English or Czech (even without typing accents—e.g. “dekuji” finds “děkuji”).
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coffee, metro, thank you, prosím..."
            className="w-full rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 pl-10 pr-4 py-2.5 text-sm text-stone-900 dark:text-stone-50 focus:outline-none focus:border-[#1D4E89]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                category === cat
                  ? 'bg-[#1D4E89] text-white'
                  : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-[#1D4E89]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 shadow-xs flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  {item.category}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    item.register === 'polite'
                      ? 'bg-sky-500/12 text-sky-700 dark:text-sky-300'
                      : item.register === 'casual'
                        ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                  }`}
                >
                  {item.register}
                </span>
              </div>

              <div className="font-display text-xl font-bold text-stone-900 dark:text-stone-50">
                {item.czech}
              </div>
              <div className="text-sm font-medium text-stone-700 dark:text-stone-200 mt-1">
                {item.english}
              </div>
              <div className="text-xs font-mono-ipa text-stone-500 dark:text-stone-400 mt-1">
                {item.phonetic}
              </div>

              {(item.literal || item.note) && (
                <div className="mt-2.5 text-xs text-stone-600 dark:text-stone-400 bg-[#FAF8F5] dark:bg-stone-800/70 rounded-xl p-2.5 space-y-1">
                  {item.literal && (
                    <div>
                      <strong>Literal:</strong> “{item.literal}”
                    </div>
                  )}
                  {item.note && <div>{item.note}</div>}
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-stone-100 dark:border-stone-800 space-y-2">
              <AudioButton
                text={item.czech}
                rate={speechRate}
                showSlowOption
                size="sm"
                label="Speak"
              />
              <ShadowControl text={item.czech} rate={speechRate} compact />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
