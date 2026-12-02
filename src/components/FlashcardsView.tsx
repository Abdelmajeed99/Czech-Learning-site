import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Layers, RotateCw, Sparkles } from 'lucide-react';
import { VOCAB_BY_ID, VOCAB_LIST } from '../data/curriculum';
import type { SRSRating, UserProgress, VocabItem } from '../types';
import {
  createInitialSRSCard,
  previewNextInterval,
} from '../utils/srs';
import { speakCzech } from '../utils/speech';
import { AudioButton } from './AudioButton';
import { SyllableStress } from './SyllableStress';
import { GenderBadge } from './GenderBadge';

interface FlashcardsViewProps {
  progress: UserProgress;
  nowMs: number;
  onRateCard: (vocabId: string, rating: SRSRating) => void;
  onUnlockAllStarterCards: () => void;
}

type DeckMode = 'due' | 'unlocked' | 'all';

const TOPIC_FILTERS: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All Topics' },
  { id: 'common', label: 'Most Common' },
  { id: 'romance', label: 'Romance ❤️' },
  { id: 'expressions', label: 'Spoken Expressions' },
  { id: 'greetings', label: 'Greetings' },
  { id: 'food', label: 'Café & Food' },
  { id: 'travel', label: 'Travel & City' },
  { id: 'time', label: 'Time & Days' },
  { id: 'verbs', label: 'Verbs' },
  { id: 'numbers', label: 'Numbers' },
];

export function FlashcardsView({
  progress,
  nowMs,
  onRateCard,
  onUnlockAllStarterCards,
}: FlashcardsViewProps) {
  const [mode, setMode] = useState<DeckMode>('due');
  const [topic, setTopic] = useState<string>('all');
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);

  const unlockedCount = Object.keys(progress.srsCards).length;
  const masteredCount = Object.values(progress.srsCards).filter(
    (c) => c.interval >= 4
  ).length;

  const dueIds = useMemo(
    () =>
      Object.values(progress.srsCards)
        .filter((c) => c.dueDate <= nowMs)
        .sort((a, b) => a.dueDate - b.dueDate)
        .map((c) => c.vocabId),
    [progress.srsCards, nowMs]
  );

  const deckItems: VocabItem[] = useMemo(() => {
    let base: VocabItem[];
    if (mode === 'due') {
      base = dueIds.map((id) => VOCAB_BY_ID[id]).filter(Boolean);
    } else if (mode === 'unlocked') {
      base = Object.keys(progress.srsCards)
        .map((id) => VOCAB_BY_ID[id])
        .filter(Boolean);
    } else {
      base = VOCAB_LIST;
    }

    if (topic === 'all') return base;
    return base.filter((v) => v.tags?.includes(topic));
  }, [mode, dueIds, progress.srsCards, topic]);

  const activeItem = deckItems[cursor % Math.max(1, deckItems.length)];
  const activeCardState = activeItem
    ? progress.srsCards[activeItem.id] ?? createInitialSRSCard(activeItem.id)
    : null;

  const handleRate = useCallback(
    (rating: SRSRating) => {
      if (!activeItem) return;
      onRateCard(activeItem.id, rating);
      setFlipped(false);
      if (mode !== 'due') {
        setCursor((c) => (c + 1) % Math.max(1, deckItems.length));
      } else {
        setCursor(0);
      }
    },
    [activeItem, deckItems.length, mode, onRateCard]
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
        void speakCzech(activeItem.czech, progress.speechRate);
      } else if (flipped) {
        if (e.key === '1') handleRate('again');
        if (e.key === '2') handleRate('hard');
        if (e.key === '3') handleRate('good');
        if (e.key === '4') handleRate('easy');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem, flipped, handleRate, progress.speechRate]);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4E89] dark:text-sky-400">
            <Layers className="w-3.5 h-3.5" />
            SM-2 Spaced Repetition · {VOCAB_LIST.length} Total Words
          </span>
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mt-1">
            Kartičky (Flashcards)
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Mastered: <strong>{masteredCount}</strong> · Unlocked:{' '}
            <strong>{unlockedCount}</strong> · Shortcuts:{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-xs">
              Space
            </kbd>{' '}
            flip ·{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-xs">
              A
            </kbd>{' '}
            audio ·{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-stone-200 dark:bg-stone-800 text-xs">
              1–4
            </kbd>{' '}
            rate
          </p>
        </div>

        <div className="flex bg-stone-200/70 dark:bg-stone-800 p-1 rounded-2xl shrink-0">
          {(
            [
              { id: 'due', label: `Due (${dueIds.length})` },
              { id: 'unlocked', label: `Unlocked (${unlockedCount})` },
              { id: 'all', label: `All (${VOCAB_LIST.length})` },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                setCursor(0);
                setFlipped(false);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === m.id
                  ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Filter Bar */}
      <div className="flex flex-wrap gap-1.5">
        {TOPIC_FILTERS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setTopic(t.id);
              setCursor(0);
              setFlipped(false);
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
              topic === t.id
                ? 'border-[#C83E37] bg-[#C83E37] text-white'
                : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:border-[#1D4E89]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Empty State */}
      {deckItems.length === 0 ? (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center shadow-xs">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
            {topic !== 'all'
              ? 'No cards match this filter in the current view'
              : unlockedCount === 0
                ? 'No flashcards unlocked yet'
                : 'All due cards reviewed!'}
          </h2>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-2 max-w-md mx-auto">
            {topic !== 'all'
              ? 'Switch to "All" mode above to study every card in this topic right away, or reset the topic filter.'
              : unlockedCount === 0
                ? 'Complete Lesson 1 on the Learning Path to unlock your first words automatically, or load all 100+ starter cards now.'
                : 'Great consistency! Switch to "All" to drill any topic ahead of schedule or continue your next lesson.'}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMode('all');
                setCursor(0);
                setFlipped(false);
              }}
              className="rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white px-5 py-2.5 text-sm font-semibold transition cursor-pointer"
            >
              Study All {VOCAB_LIST.length} Cards
            </button>
            {unlockedCount < VOCAB_LIST.length && (
              <button
                type="button"
                onClick={onUnlockAllStarterCards}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-stone-300 dark:border-stone-700 px-4 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#D97706]" />
                Unlock All {VOCAB_LIST.length} Cards in SRS
              </button>
            )}
          </div>
        </div>
      ) : (
        activeItem &&
        activeCardState && (
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500 dark:text-stone-400">
              <span>
                Card {(cursor % deckItems.length) + 1} of {deckItems.length}
              </span>
              <span>
                Repetitions: {activeCardState.repetitions} · Interval:{' '}
                {activeCardState.interval === 0 ? 'New' : `${activeCardState.interval}d`}
              </span>
            </div>

            {/* 3D Flip Card */}
            <div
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
                    <AudioButton
                      text={activeItem.czech}
                      rate={progress.speechRate}
                      showSlowOption
                    />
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

                  <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-stone-400">
                    <RotateCw className="w-3.5 h-3.5" />
                    Tap card or press Space to reveal meaning
                  </div>
                </div>

                {/* BACK */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-[#1D4E89]/30 dark:border-sky-800/50 bg-gradient-to-br from-[#FFFDF9] to-[#F3F6FA] dark:from-stone-900 dark:to-slate-900 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#1D4E89] dark:text-sky-400">
                      {activeItem.czech}
                    </span>
                    <AudioButton text={activeItem.czech} rate={progress.speechRate} size="sm" label="Listen" />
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
                    How well did you recall this?
                  </div>
                </div>
              </div>
            </div>

            {/* Rating Buttons */}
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
                  disabled={!flipped}
                  onClick={() => handleRate(btn.rating)}
                  className={`rounded-2xl border py-3 px-2 text-center transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${btn.cls}`}
                >
                  <div className="text-xs sm:text-sm font-bold">
                    {btn.label}
                  </div>
                  <div className="text-[11px] opacity-75 mt-0.5">
                    {previewNextInterval(activeCardState, btn.rating)} · [{btn.key}]
                  </div>
                </button>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
