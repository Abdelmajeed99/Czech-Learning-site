import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Ban, CheckCircle2, RotateCw } from 'lucide-react';
import type { SRSCardState, SRSRating, VocabItem } from '../types';
import { createInitialSRSCard, previewNextInterval } from '../utils/srs';
import { speakCzech } from '../utils/speech';
import { AudioButton } from './AudioButton';
import { GenderBadge } from './GenderBadge';
import { ShadowControl } from './ShadowControl';
import { SyllableStress } from './SyllableStress';

interface AnkiStudySessionProps {
  deckTitle: string;
  items: VocabItem[];
  srsCards: Record<string, SRSCardState>;
  speechRate: 0.65 | 1;
  onRateCard: (vocabId: string, rating: SRSRating) => void;
  onToggleSuspend: (vocabId: string) => void;
  onExit: () => void;
}

export function AnkiStudySession({
  deckTitle,
  items,
  srsCards,
  speechRate,
  onRateCard,
  onToggleSuspend,
  onExit,
}: AnkiStudySessionProps) {
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);
  const [reviewedCount, setReviewedCount] = useState(0);

  const activeItem = items[cursor % Math.max(1, items.length)];
  const activeState = activeItem
    ? srsCards[activeItem.id] ?? createInitialSRSCard(activeItem.id)
    : null;

  const newCount = items.filter((v) => (srsCards[v.id]?.repetitions ?? 0) === 0).length;
  const learnCount = items.filter((v) => {
    const c = srsCards[v.id];
    return c && c.repetitions > 0 && c.interval < 4;
  }).length;
  const matureCount = items.filter((v) => (srsCards[v.id]?.interval ?? 0) >= 4).length;

  const handleRate = useCallback(
    (rating: SRSRating) => {
      if (!activeItem) return;
      onRateCard(activeItem.id, rating);
      setReviewedCount((n) => n + 1);
      setFlipped(false);
      setCursor((c) => (items.length > 1 ? (c + 1) % items.length : 0));
    },
    [activeItem, items.length, onRateCard]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (!activeItem) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key.toLowerCase() === 'a') {
        void speakCzech(activeItem.czech, speechRate);
      } else if (flipped) {
        if (e.key === '1') handleRate('again');
        if (e.key === '2') handleRate('hard');
        if (e.key === '3') handleRate('good');
        if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem, flipped, handleRate, speechRate]);

  if (!activeItem || !activeState) {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center shadow-xs space-y-4">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
          Congratulations! You finished “{deckTitle}”
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Cards reviewed this session: <strong>{reviewedCount}</strong>. Return to your Anki decks or collect more cards!
        </p>
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-2 rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Decks & Collection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Anki Study Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Decks & Collection
        </button>

        <div className="text-xs font-bold text-stone-600 dark:text-stone-300">
          {deckTitle}
        </div>

        {/* Classic Anki Remaining Counters */}
        <div className="flex items-center gap-3 text-xs font-extrabold">
          <span className="text-sky-600 dark:text-sky-400 underline underline-offset-4" title="New">
            {newCount}
          </span>
          <span className="text-rose-600 dark:text-rose-400 underline underline-offset-4" title="Learning">
            {learnCount}
          </span>
          <span className="text-emerald-600 dark:text-emerald-400 underline underline-offset-4" title="Mature">
            {matureCount}
          </span>
        </div>
      </div>

      {/* Card Canvas */}
      <div
        key={`${activeItem.id}-${reviewedCount}`}
        className="perspective-1000 cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className={`relative w-full min-h-72 sm:min-h-80 transition-transform duration-500 transform-style-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT */}
          <div className="absolute inset-0 backface-hidden rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <GenderBadge gender={activeItem.gender} />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSuspend(activeItem.id);
                    setFlipped(false);
                  }}
                  title="Suspend card (hide from review)"
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-200 dark:border-stone-700 px-2.5 py-1.5 text-[11px] font-semibold text-stone-500 hover:text-rose-600 transition cursor-pointer"
                >
                  <Ban className="w-3 h-3" />
                  Suspend
                </button>
                <AudioButton
                  text={activeItem.czech}
                  rate={speechRate}
                  showSlowOption
                />
              </div>
            </div>

            <div className="text-center my-auto py-4">
              <div className="font-display text-4xl sm:text-5xl font-bold text-stone-900 dark:text-stone-50">
                {activeItem.czech}
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-sm">
                <SyllableStress syllables={activeItem.syllables} />
              </div>
              <div className="mt-2 text-xs text-stone-500 dark:text-stone-400">
                {activeItem.phonetic}{' '}
                <span className="font-mono-ipa ml-1">{activeItem.ipa}</span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <ShadowControl text={activeItem.czech} rate={speechRate} compact />
              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-stone-400">
                <RotateCw className="w-3.5 h-3.5" />
                Space / Tap to Show Answer · A for Audio
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-[#1D4E89]/30 dark:border-sky-800/50 bg-gradient-to-br from-[#FFFDF9] to-[#F3F6FA] dark:from-stone-900 dark:to-slate-900 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D4E89] dark:text-sky-400">
                {activeItem.czech}
              </span>
              <span className="text-[11px] font-mono-ipa text-stone-400">
                Ease {Math.round(activeState.easeFactor * 100)}% · Int{' '}
                {activeState.interval}d
              </span>
            </div>

            <div className="text-center my-auto py-3 space-y-2">
              <div className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-50">
                {activeItem.english}
              </div>
              {activeItem.literal && (
                <div className="text-xs italic text-stone-500 dark:text-stone-400">
                  Literal: “{activeItem.literal}”
                </div>
              )}
              {activeItem.tip && (
                <p className="mt-3 max-w-md mx-auto text-xs sm:text-sm text-stone-600 dark:text-stone-300 bg-white/80 dark:bg-stone-800/70 rounded-2xl p-3 border border-stone-200/70 dark:border-stone-700/70">
                  {activeItem.tip}
                </p>
              )}
              {activeItem.exampleCz && (
                <div className="pt-2 text-xs text-stone-600 dark:text-stone-300">
                  <strong>Example:</strong> {activeItem.exampleCz} —{' '}
                  <em>{activeItem.exampleEn}</em>
                </div>
              )}
            </div>

            <div className="text-center text-xs text-stone-400">
              Rate recall [1–4]
            </div>
          </div>
        </div>
      </div>

      {/* Anki Bottom Bar */}
      {!flipped ? (
        <button
          type="button"
          onClick={() => setFlipped(true)}
          className="w-full rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white py-3.5 text-sm font-bold shadow-xs transition cursor-pointer"
        >
          Show Answer (Space)
        </button>
      ) : (
        <div className="grid grid-cols-4 gap-2.5">
          {(
            [
              {
                rating: 'again' as const,
                label: 'Again',
                key: '1',
                cls: 'border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 hover:bg-rose-100',
              },
              {
                rating: 'hard' as const,
                label: 'Hard',
                key: '2',
                cls: 'border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 hover:bg-amber-100',
              },
              {
                rating: 'good' as const,
                label: 'Good',
                key: '3',
                cls: 'border-sky-200 dark:border-sky-900 bg-sky-50 dark:bg-sky-950/30 text-[#1D4E89] dark:text-sky-300 hover:bg-sky-100',
              },
              {
                rating: 'easy' as const,
                label: 'Easy',
                key: '4',
                cls: 'border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100',
              },
            ]
          ).map((btn) => (
            <button
              key={btn.rating}
              type="button"
              onClick={() => handleRate(btn.rating)}
              className={`rounded-2xl border py-3 px-2 text-center transition cursor-pointer ${btn.cls}`}
            >
              <div className="text-xs sm:text-sm font-bold">{btn.label}</div>
              <div className="text-[11px] opacity-75 mt-0.5">
                {previewNextInterval(activeState, btn.rating)} · [{btn.key}]
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
