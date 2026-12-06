import { useMemo, useState } from 'react';
import { Check, Layers, Plus, Search, TrendingUp } from 'lucide-react';
import { COMMON_WORDS_LIST } from '../data/commonWords';
import type { CommonWordEntry, SRSCardState } from '../types';
import { normalizeCzechForComparison } from '../utils/srs';
import { AudioButton } from './AudioButton';
import { ShadowControl } from './ShadowControl';
import { SyllableStress } from './SyllableStress';

interface CommonWordsViewProps {
  speechRate: 0.65 | 1;
  srsCards: Record<string, SRSCardState>;
  onAddToSrs: (vocabIds: string[]) => void;
}

const POS_FILTERS: Array<'All' | CommonWordEntry['partOfSpeech']> = [
  'All',
  'Expression',
  'Verb',
  'Pronoun / Connector',
  'Adjective / Adverb',
  'Time',
  'Noun',
];

export function CommonWordsView({
  speechRate,
  srsCards,
  onAddToSrs,
}: CommonWordsViewProps) {
  const [query, setQuery] = useState('');
  const [pos, setPos] = useState<'All' | CommonWordEntry['partOfSpeech']>('All');

  const filtered = useMemo(() => {
    const q = normalizeCzechForComparison(query, true);
    return COMMON_WORDS_LIST.filter((w) => {
      if (pos !== 'All' && w.partOfSpeech !== pos) return false;
      if (!q) return true;
      const cz = normalizeCzechForComparison(w.czech, true);
      const en = normalizeCzechForComparison(w.english, true);
      return cz.includes(q) || en.includes(q);
    });
  }, [query, pos]);

  const missingIds = useMemo(
    () =>
      COMMON_WORDS_LIST.map((w) => w.vocabId).filter((id) => !srsCards[id]),
    [srsCards]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C83E37] dark:text-rose-400">
            <TrendingUp className="w-3.5 h-3.5" />
            High-Frequency Core · Nejčastější slova
          </span>
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mt-1">
            Most Common Words & Expressions
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-2xl">
            These {COMMON_WORDS_LIST.length} words and everyday reactions make up the backbone of real spoken Czech. Search with or without accents (e.g. “pohode” finds “v pohodě”).
          </p>
        </div>

        <button
          type="button"
          disabled={missingIds.length === 0}
          onClick={() => onAddToSrs(missingIds)}
          className={`shrink-0 inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition ${
            missingIds.length === 0
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 cursor-default'
              : 'bg-[#1D4E89] hover:bg-[#163d6b] text-white shadow-xs cursor-pointer'
          }`}
        >
          {missingIds.length === 0 ? (
            <>
              <Check className="w-4 h-4" />
              All {COMMON_WORDS_LIST.length} in Flashcards
            </>
          ) : (
            <>
              <Layers className="w-4 h-4" />
              Add {missingIds.length} Remaining to Flashcards
            </>
          )}
        </button>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Czech or English (e.g. jasne, nevadi, tomorrow, want)..."
            className="w-full rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 pl-10 pr-4 py-2.5 text-sm text-stone-900 dark:text-stone-50 focus:outline-none focus:border-[#1D4E89]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {POS_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setPos(f)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                pos === f
                  ? 'bg-[#1D4E89] text-white'
                  : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-[#1D4E89]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Frequency Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => {
          const inDeck = Boolean(srsCards[item.vocabId]);
          return (
            <div
              key={item.rank}
              className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 shadow-xs flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-ipa rounded-lg bg-[#C83E37]/10 text-[#C83E37] dark:text-rose-400 px-2 py-0.5 text-xs font-bold">
                      #{item.rank}
                    </span>
                    <span className="rounded-full bg-stone-100 dark:bg-stone-800 px-2.5 py-0.5 text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                      {item.partOfSpeech}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={inDeck}
                    onClick={() => onAddToSrs([item.vocabId])}
                    className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-[11px] font-bold transition ${
                      inDeck
                        ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                        : 'border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-[#1D4E89] hover:text-[#1D4E89] cursor-pointer'
                    }`}
                  >
                    {inDeck ? (
                      <>
                        <Check className="w-3 h-3" />
                        In SRS
                      </>
                    ) : (
                      <>
                        <Plus className="w-3 h-3" />
                        Add SRS
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
                    {item.czech}
                  </h2>
                  <span className="text-sm font-semibold text-[#1D4E89] dark:text-sky-300">
                    {item.english}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                  <SyllableStress syllables={item.syllables} />
                  <span className="text-stone-400">•</span>
                  <span className="font-mono-ipa text-stone-500 dark:text-stone-400">
                    {item.phonetic}
                  </span>
                </div>

                <div className="mt-3 rounded-xl bg-[#FAF8F5] dark:bg-stone-800/70 p-3 text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-stone-800 dark:text-stone-100">
                      {item.exampleCz}
                    </strong>
                    <AudioButton text={item.exampleCz} rate={speechRate} size="sm" />
                  </div>
                  <div className="text-stone-500 dark:text-stone-400">
                    {item.exampleEn}
                  </div>
                  {item.note && (
                    <div className="text-[11px] text-amber-800 dark:text-amber-300 pt-1">
                      Tip: {item.note}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 border-t border-stone-100 dark:border-stone-800 space-y-2">
                <AudioButton
                  text={item.czech.split(' / ')[0].replace(/\s*\(.*?\)/g, '')}
                  rate={speechRate}
                  showSlowOption
                  size="sm"
                  label="Word"
                />
                <ShadowControl text={item.exampleCz} rate={speechRate} compact />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
