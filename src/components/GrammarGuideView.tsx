import { useState } from 'react';
import { ArrowRight, BookMarked, Sparkles } from 'lucide-react';
import {
  ACCUSATIVE_TRANSFORMER_ITEMS,
  VERB_CONJUGATIONS,
} from '../data/grammar';
import { AudioButton } from './AudioButton';
import { GenderBadge } from './GenderBadge';

interface GrammarGuideViewProps {
  speechRate: 0.65 | 1;
}

export function GrammarGuideView({ speechRate }: GrammarGuideViewProps) {
  const [selectedVerbId, setSelectedVerbId] = useState(VERB_CONJUGATIONS[0].id);
  const [showNegative, setShowNegative] = useState(false);
  const [selectedAccIdx, setSelectedAccIdx] = useState(0);

  const activeVerb =
    VERB_CONJUGATIONS.find((v) => v.id === selectedVerbId) ??
    VERB_CONJUGATIONS[0];
  const activeAcc = ACCUSATIVE_TRANSFORMER_ITEMS[selectedAccIdx];

  return (
    <div className="space-y-8">
      <div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4E89] dark:text-sky-400">
          <BookMarked className="w-3.5 h-3.5" />
          Gramatika bez stresu
        </span>
        <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mt-1">
          Zero-Jargon Grammar Studio
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Czech has 7 grammatical cases—but at Level 0 to A1, you only need these 4 visual building blocks.
        </p>
      </div>

      {/* SECTION 1: INTERACTIVE VERB CONJUGATOR */}
      <section className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-100 dark:border-stone-800">
          <div>
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
              1. Essential Present-Tense Verbs
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 dark:text-stone-400 mt-1">
              {activeVerb.note}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowNegative((n) => !n)}
            className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              showNegative
                ? 'border-[#C83E37] bg-[#C83E37] text-white'
                : 'border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200'
            }`}
          >
            {showNegative ? 'Showing Negative (ne-)' : 'Switch to Negative (ne-)'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {VERB_CONJUGATIONS.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedVerbId(v.id)}
              className={`rounded-xl px-4 py-2 text-sm font-bold transition cursor-pointer ${
                v.id === activeVerb.id
                  ? 'bg-[#1D4E89] text-white'
                  : 'bg-[#FAF8F5] dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-200/70'
              }`}
            >
              {v.infinitive}{' '}
              <span className="font-normal opacity-75">({v.english})</span>
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeVerb.forms.map((row) => {
            const formWord = showNegative ? row.negative : row.czech;
            return (
              <div
                key={row.pronoun}
                className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-[#FAF8F5] dark:bg-stone-800/60 p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    {row.pronoun}
                  </div>
                  <div className="text-lg font-extrabold text-[#C83E37] dark:text-rose-400">
                    {formWord}
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-300 mt-1">
                    {showNegative ? (
                      <span>
                        Negative form of <strong>{row.czech}</strong> (add{' '}
                        <code className="font-mono-ipa">ne-</code>)
                      </span>
                    ) : (
                      <>
                        <strong>{row.exampleCz}</strong> — {row.exampleEn}
                      </>
                    )}
                  </div>
                </div>
                <AudioButton
                  text={showNegative ? formWord : row.exampleCz}
                  rate={speechRate}
                  size="sm"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2: GENDER DECODER */}
      <section className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-7 shadow-xs">
        <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
          2. Gender Decoder: Ten · Ta · To
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Czech has no “a” or “the”. Every noun belongs to one of three genders—and the final letter gives it away ~85% of the time:
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 p-5">
            <div className="text-xs font-bold uppercase text-sky-700 dark:text-sky-300">
              Masculine · Ten
            </div>
            <div className="font-bold text-lg text-stone-900 dark:text-stone-50 mt-1">
              Ends in a Consonant
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1.5">
              ten stůl (table), ten čaj (tea), ten vlak (train), ten muž (man)
            </p>
          </div>

          <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 p-5">
            <div className="text-xs font-bold uppercase text-rose-700 dark:text-rose-300">
              Feminine · Ta
            </div>
            <div className="font-bold text-lg text-stone-900 dark:text-stone-50 mt-1">
              Ends in -a (or -e)
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1.5">
              ta káva (coffee), ta voda (water), ta žena (woman), ta ulice (street)
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-5">
            <div className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">
              Neuter · To
            </div>
            <div className="font-bold text-lg text-stone-900 dark:text-stone-50 mt-1">
              Ends in -o (or -í)
            </div>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1.5">
              to pivo (beer), to město (city), to auto (car), to nádraží (station)
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: ACCUSATIVE TRANSFORMER */}
      <section className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-7 shadow-xs">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#C83E37] dark:text-rose-400">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Transformer
        </div>
        <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50 mt-1">
          3. Ordering Food & Drink (Survival Accusative)
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
          Click any item below to see what happens after <strong>Dám si...</strong> (I’ll have...) or <strong>Chci...</strong> (I want...):
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {ACCUSATIVE_TRANSFORMER_ITEMS.map((item, idx) => (
            <button
              key={item.nominative}
              type="button"
              onClick={() => setSelectedAccIdx(idx)}
              className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition cursor-pointer ${
                idx === selectedAccIdx
                  ? 'border-[#C83E37] bg-[#C83E37] text-white'
                  : 'border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 text-stone-800 dark:text-stone-100 hover:border-[#C83E37]'
              }`}
            >
              {item.nominative} ({item.english})
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F5] dark:bg-stone-800/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <GenderBadge gender={activeAcc.gender} />
            <div className="flex flex-wrap items-center gap-3 text-xl sm:text-2xl font-display font-bold">
              <span className="text-stone-500 dark:text-stone-400">
                {activeAcc.nominative}
              </span>
              <ArrowRight className="w-5 h-5 text-[#C83E37]" />
              <span className="text-[#1D4E89] dark:text-sky-300">
                Dám si{' '}
                <span className={activeAcc.changed ? 'text-[#C83E37] dark:text-rose-400 underline' : ''}>
                  {activeAcc.accusative}
                </span>
                .
              </span>
            </div>
            <div className="text-xs font-semibold text-stone-600 dark:text-stone-300">
              Rule: {activeAcc.rule}
            </div>
          </div>

          <AudioButton
            text={`Dám si ${activeAcc.accusative}, prosím.`}
            rate={speechRate}
            showSlowOption
            label="Hear Order"
          />
        </div>
      </section>
    </div>
  );
}
