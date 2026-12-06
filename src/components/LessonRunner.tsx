import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { Lesson, VocabItem } from '../types';
import { VOCAB_BY_ID } from '../data/curriculum';
import {
  findMissingDiacriticChars,
  normalizeCzechForComparison,
} from '../utils/srs';
import { playFeedbackTone, speakCzech } from '../utils/speech';
import { AudioButton } from './AudioButton';
import { SyllableStress } from './SyllableStress';
import { GenderBadge } from './GenderBadge';
import { DiacriticBar } from './DiacriticBar';
import { ShadowControl } from './ShadowControl';

interface LessonRunnerProps {
  lesson: Lesson;
  speechRate: 0.65 | 1;
  soundEffects: boolean;
  isAlreadyCompleted: boolean;
  onComplete: (lesson: Lesson, accuracy: number) => void;
  onExit: () => void;
}

type Stage = 'concept' | 'vocab' | 'quiz' | 'done';

function shuffleWithSeed<T>(arr: T[], seedStr: string): T[] {
  const copy = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function LessonRunner({
  lesson,
  speechRate,
  soundEffects,
  isAlreadyCompleted,
  onComplete,
  onExit,
}: LessonRunnerProps) {
  const [stage, setStage] = useState<Stage>('concept');
  const [exIndex, setExIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [selectedTiles, setSelectedTiles] = useState<number[]>([]);
  const [status, setStatus] = useState<'idle' | 'diacritic-hint' | 'correct' | 'wrong'>('idle');
  const [tolerantNote, setTolerantNote] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const insertDiacriticAtCursor = (ch: string) => {
    if (status === 'correct' || status === 'wrong') return;
    const input = inputRef.current;
    if (!input) {
      setTypedAnswer((prev) => prev + ch);
    } else {
      const start = input.selectionStart ?? typedAnswer.length;
      const end = input.selectionEnd ?? typedAnswer.length;
      const nextValue = typedAnswer.slice(0, start) + ch + typedAnswer.slice(end);
      setTypedAnswer(nextValue);
      requestAnimationFrame(() => {
        input.focus();
        const nextPos = start + ch.length;
        input.setSelectionRange(nextPos, nextPos);
      });
    }
    if (status === 'diacritic-hint') setStatus('idle');
  };

  const vocabItems: VocabItem[] = useMemo(
    () => lesson.vocabIds.map((id) => VOCAB_BY_ID[id]).filter(Boolean),
    [lesson.vocabIds]
  );

  const currentExercise = lesson.exercises[exIndex];

  const tileBank = useMemo(() => {
    if (!currentExercise || currentExercise.type !== 'tile-builder') return [];
    const combined = [
      ...(currentExercise.targetTokens ?? []),
      ...(currentExercise.distractorTokens ?? []),
    ];
    return shuffleWithSeed(combined, currentExercise.id);
  }, [currentExercise]);

  const totalSteps = 2 + lesson.exercises.length;
  const currentProgressStep =
    stage === 'concept'
      ? 1
      : stage === 'vocab'
        ? 2
        : stage === 'quiz'
          ? 2 + exIndex + 1
          : totalSteps;
  const progressPct = Math.round((currentProgressStep / totalSteps) * 100);

  const resetExerciseState = () => {
    setSelectedOption(null);
    setTypedAnswer('');
    setSelectedTiles([]);
    setStatus('idle');
    setTolerantNote(null);
  };

  const handleCheck = () => {
    if (!currentExercise) return;

    let isCorrect = false;
    let isDiacriticOnlyMiss = false;
    let nextTolerantNote: string | null = null;

    if (currentExercise.type === 'tile-builder') {
      const built = selectedTiles.map((idx) => tileBank[idx]).join(' ');
      isCorrect =
        normalizeCzechForComparison(built) ===
        normalizeCzechForComparison(currentExercise.answer);
    } else if (currentExercise.type === 'diacritic-type') {
      const exact =
        normalizeCzechForComparison(typedAnswer, false) ===
        normalizeCzechForComparison(currentExercise.answer, false);
      const loose =
        normalizeCzechForComparison(typedAnswer, true) ===
        normalizeCzechForComparison(currentExercise.answer, true);
      if (exact) {
        isCorrect = true;
      } else if (loose) {
        isDiacriticOnlyMiss = true;
      }
    } else if (
      currentExercise.type === 'en-to-cz-type' ||
      currentExercise.type === 'dictation' ||
      currentExercise.type === 'cloze'
    ) {
      const exact =
        normalizeCzechForComparison(typedAnswer, false) ===
        normalizeCzechForComparison(currentExercise.answer, false);
      const loose =
        normalizeCzechForComparison(typedAnswer, true) ===
        normalizeCzechForComparison(currentExercise.answer, true);
      if (exact) {
        isCorrect = true;
      } else if (loose) {
        isCorrect = true;
        const missing = findMissingDiacriticChars(typedAnswer, currentExercise.answer);
        nextTolerantNote =
          missing.length > 0
            ? `Close, missing ${missing.join(', ')} (exact: ${currentExercise.answer})`
            : `Close! Watch the accent marks (exact: ${currentExercise.answer})`;
      }
    } else {
      isCorrect = selectedOption === currentExercise.answer;
    }

    if (isDiacriticOnlyMiss) {
      setStatus('diacritic-hint');
      playFeedbackTone('wrong', soundEffects);
      return;
    }

    if (isCorrect) {
      setStatus('correct');
      setTolerantNote(nextTolerantNote);
      setCorrectCount((c) => c + 1);
      playFeedbackTone('correct', soundEffects);
      if (
        currentExercise.audioText ||
        currentExercise.type === 'tile-builder' ||
        currentExercise.type === 'en-to-cz-type' ||
        currentExercise.type === 'dictation'
      ) {
        void speakCzech(currentExercise.audioText ?? currentExercise.answer, speechRate);
      }
    } else {
      setStatus('wrong');
      setTolerantNote(null);
      playFeedbackTone('wrong', soundEffects);
    }
  };

  const handleNextExercise = () => {
    if (exIndex + 1 < lesson.exercises.length) {
      setExIndex((i) => i + 1);
      resetExerciseState();
    } else {
      const accuracy = Math.round((correctCount / lesson.exercises.length) * 100);
      setStage('done');
      playFeedbackTone('complete', soundEffects);
      onComplete(lesson, accuracy);
    }
  };

  const isTypingType =
    currentExercise?.type === 'diacritic-type' ||
    currentExercise?.type === 'en-to-cz-type' ||
    currentExercise?.type === 'dictation' ||
    currentExercise?.type === 'cloze';

  const canCheck =
    currentExercise &&
    (currentExercise.type === 'tile-builder'
      ? selectedTiles.length > 0
      : isTypingType
        ? typedAnswer.trim().length > 0
        : selectedOption !== null);

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 sm:py-8">
      {/* Top Runner Bar */}
      <div className="flex items-center gap-4 mb-6">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 px-3 py-2 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="flex-1">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mb-1.5">
            <span className="font-semibold text-stone-700 dark:text-stone-200 truncate">
              {lesson.title}
            </span>
            <span>{progressPct}%</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#C83E37] to-[#D97706] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* STAGE 1: CONCEPT BRIEFING */}
      {stage === 'concept' && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C83E37]/10 text-[#C83E37] dark:text-rose-400 px-3 py-1 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            {lesson.concept.badge}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50 mt-3">
            {lesson.concept.title}
          </h2>
          <p className="text-stone-600 dark:text-stone-300 mt-3 leading-relaxed">
            {lesson.concept.summary}
          </p>

          <div className="mt-6 space-y-3">
            {lesson.concept.bullets.map((b, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-[#FAF8F5] dark:bg-stone-800/60 p-4"
              >
                <div className="font-bold text-stone-900 dark:text-stone-100 text-sm sm:text-base">
                  {b.label}
                </div>
                <div className="text-sm text-stone-600 dark:text-stone-300 mt-1">
                  {b.detail}
                </div>
                {b.exampleCz && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-2.5 pt-2 border-t border-stone-200/70 dark:border-stone-700/70">
                    <AudioButton text={b.exampleCz} rate={speechRate} size="sm" label={b.exampleCz} />
                    <span className="text-xs text-stone-500 dark:text-stone-400">
                      → {b.exampleEn}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              onClick={() => setStage('vocab')}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white px-6 py-3 font-semibold text-sm shadow-sm transition cursor-pointer"
            >
              Meet the {vocabItems.length} New Words
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: VOCABULARY CARDS */}
      {stage === 'vocab' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/30 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex items-center justify-between gap-3">
            <span>
              <strong>Tip:</strong> Underlined red syllables show where your voice puts the stress (almost always Syllable #1, per word group). Tap the speaker to listen.
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {vocabItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 shadow-xs flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xl font-bold text-stone-900 dark:text-stone-50">
                        {item.czech}
                      </div>
                      <div className="text-sm font-medium text-stone-600 dark:text-stone-300 mt-0.5">
                        {item.english}
                      </div>
                    </div>
                    <GenderBadge gender={item.gender} />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <SyllableStress syllables={item.syllables} />
                    <span className="text-stone-400">•</span>
                    <span className="font-mono-ipa text-stone-500 dark:text-stone-400">
                      {item.ipa}
                    </span>
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                    Sounds like: <strong className="text-stone-700 dark:text-stone-200">{item.phonetic}</strong>
                  </div>

                  {item.tip && (
                    <p className="mt-2.5 text-xs text-stone-600 dark:text-stone-400 bg-stone-50 dark:bg-stone-800/70 rounded-xl p-2.5 leading-relaxed">
                      {item.tip}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-stone-100 dark:border-stone-800 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <AudioButton text={item.czech} rate={speechRate} showSlowOption size="sm" label="Listen" />
                    {item.literal && (
                      <span className="text-[11px] italic text-stone-400">
                        Lit: “{item.literal}”
                      </span>
                    )}
                  </div>
                  <ShadowControl text={item.czech} rate={speechRate} compact />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStage('concept')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-stone-700 px-4 py-2.5 text-sm font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Review Concept
            </button>
            <button
              type="button"
              onClick={() => {
                setStage('quiz');
                setExIndex(0);
                setCorrectCount(0);
                resetExerciseState();
              }}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-6 py-3 font-semibold text-sm shadow-sm transition cursor-pointer"
            >
              Start Practice ({lesson.exercises.length} checks)
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: INTERACTIVE EXERCISES */}
      {stage === 'quiz' && currentExercise && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
            <span>
              Check {exIndex + 1} of {lesson.exercises.length}
            </span>
            <span className="rounded-full bg-stone-100 dark:bg-stone-800 px-2.5 py-0.5 text-stone-600 dark:text-stone-300">
              {currentExercise.type.replace('-', ' ')}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-50">
            {currentExercise.prompt}
          </h3>

          {currentExercise.czechTarget && (
            <div className="mt-4 inline-flex items-center gap-3 rounded-2xl bg-[#FAF8F5] dark:bg-stone-800 border border-stone-200 dark:border-stone-700 px-4 py-2.5">
              <span className="text-2xl font-display font-bold text-[#1D4E89] dark:text-sky-300">
                {currentExercise.czechTarget}
              </span>
              <AudioButton text={currentExercise.czechTarget} rate={speechRate} size="sm" />
            </div>
          )}

          {currentExercise.audioText && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => speakCzech(currentExercise.audioText!, speechRate)}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white px-5 py-3 text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                Play Czech Audio
              </button>
              <button
                type="button"
                onClick={() => speakCzech(currentExercise.audioText!, 0.65)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 px-4 py-3 text-xs font-semibold text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-700 transition cursor-pointer"
              >
                Slow (0.65×)
              </button>
            </div>
          )}

          {/* Exercise Input Body */}
          <div className="mt-6">
            {(currentExercise.type === 'choice' ||
              currentExercise.type === 'audio-choice' ||
              currentExercise.type === 'gender-sort') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentExercise.options?.map((opt) => {
                  const isSelected = selectedOption === opt;
                  const isAnswered = status === 'correct' || status === 'wrong';
                  const isAnswer = opt === currentExercise.answer;

                  let btnClass =
                    'border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800/70 hover:border-[#1D4E89] text-stone-800 dark:text-stone-100';
                  if (isAnswered) {
                    if (isAnswer) {
                      btnClass =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                    } else if (isSelected) {
                      btnClass =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                    }
                  } else if (isSelected) {
                    btnClass =
                      'border-[#1D4E89] bg-[#1D4E89]/10 dark:bg-[#1D4E89]/30 text-[#1D4E89] dark:text-sky-200 ring-2 ring-[#1D4E89]/25';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => setSelectedOption(opt)}
                      className={`rounded-2xl border-2 px-4 py-3.5 text-left font-semibold text-sm sm:text-base transition cursor-pointer ${btnClass}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {currentExercise.type === 'tile-builder' && (
              <div className="space-y-4">
                <div className="min-h-16 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800/50 p-3 flex flex-wrap items-center gap-2">
                  {selectedTiles.length === 0 ? (
                    <span className="text-sm text-stone-400 px-2">
                      Tap Czech words below in order...
                    </span>
                  ) : (
                    selectedTiles.map((bankIdx, pos) => (
                      <button
                        key={`${bankIdx}-${pos}`}
                        type="button"
                        disabled={status === 'correct' || status === 'wrong'}
                        onClick={() =>
                          setSelectedTiles((prev) => prev.filter((_, i) => i !== pos))
                        }
                        className="rounded-xl bg-[#1D4E89] text-white px-3.5 py-2 text-sm font-semibold shadow-xs hover:bg-[#163d6b] transition cursor-pointer"
                      >
                        {tileBank[bankIdx]}
                      </button>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {tileBank.map((token, idx) => {
                    const used = selectedTiles.includes(idx);
                    return (
                      <button
                        key={`${token}-${idx}`}
                        type="button"
                        disabled={used || status === 'correct' || status === 'wrong'}
                        onClick={() => setSelectedTiles((prev) => [...prev, idx])}
                        className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition cursor-pointer ${
                          used
                            ? 'border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-800/40 text-transparent select-none'
                            : 'border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-100 hover:border-[#C83E37] shadow-xs'
                        }`}
                      >
                        {token}
                      </button>
                    );
                  })}
                  {selectedTiles.length > 0 && status === 'idle' && (
                    <button
                      type="button"
                      onClick={() => setSelectedTiles([])}
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Clear
                    </button>
                  )}
                </div>
              </div>
            )}

            {currentExercise.clozeTemplate && (
              <div className="mt-4 rounded-2xl border border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800/70 p-4 space-y-1.5">
                <div className="font-display text-xl sm:text-2xl font-bold text-stone-900 dark:text-stone-50">
                  {currentExercise.clozeTemplate.split('_____').map((part, idx, arr) => (
                    <span key={idx}>
                      {part}
                      {idx < arr.length - 1 && (
                        <span className="inline-block min-w-20 mx-1 px-2 py-0.5 rounded-lg border-b-2 border-[#C83E37] bg-[#C83E37]/10 text-[#C83E37] dark:text-rose-300 text-center">
                          {typedAnswer.trim() || '_____'}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
                {currentExercise.hint && (
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    Hint: <strong>{currentExercise.hint}</strong>
                  </div>
                )}
              </div>
            )}

            {isTypingType && (
              <div className="space-y-3 mt-4">
                {currentExercise.type === 'en-to-cz-type' && currentExercise.hint && (
                  <div className="text-xs text-stone-500 dark:text-stone-400">
                    Phonetic hint: <strong>{currentExercise.hint}</strong>
                  </div>
                )}
                <input
                  ref={inputRef}
                  type="text"
                  value={typedAnswer}
                  disabled={status === 'correct' || status === 'wrong'}
                  onChange={(e) => {
                    setTypedAnswer(e.target.value);
                    if (status === 'diacritic-hint') setStatus('idle');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && canCheck && (status === 'idle' || status === 'diacritic-hint')) {
                      handleCheck();
                    }
                  }}
                  placeholder={
                    currentExercise.type === 'dictation'
                      ? 'Listen above and type what you hear...'
                      : currentExercise.type === 'cloze'
                        ? 'Type the missing Czech word...'
                        : 'Type your Czech answer here...'
                  }
                  className="w-full rounded-2xl border-2 border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 px-4 py-3.5 text-lg font-semibold text-stone-900 dark:text-stone-50 focus:outline-none focus:border-[#1D4E89]"
                />
                <DiacriticBar onInsert={insertDiacriticAtCursor} />
              </div>
            )}
          </div>

          {/* Feedback Banner */}
          {status === 'diacritic-hint' && (
            <div className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-800 p-4 flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900 dark:text-amber-200">
                <strong>Almost!</strong> You got the right letters—Czech diacritics change meaning! Use the Czech character bar above to add the missing accent mark and check again.
              </div>
            </div>
          )}

          {status === 'correct' && (
            <div className="mt-5 rounded-2xl border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-800 p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-sm text-emerald-900 dark:text-emerald-200">
                <div className="font-bold">
                  {tolerantNote ? tolerantNote : 'Výborně! (Excellent!)'}
                </div>
                <div className="mt-0.5">{currentExercise.explanation}</div>
              </div>
            </div>
          )}

          {status === 'wrong' && (
            <div className="mt-5 rounded-2xl border border-rose-300 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-800 p-4 flex items-start gap-3">
              <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-sm text-rose-900 dark:text-rose-200">
                <div className="font-bold">
                  Correct answer: <span className="underline">{currentExercise.answer}</span>
                </div>
                <div className="mt-0.5">{currentExercise.explanation}</div>
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="mt-6 flex justify-end">
            {status === 'idle' || status === 'diacritic-hint' ? (
              <button
                type="button"
                disabled={!canCheck}
                onClick={handleCheck}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#1D4E89] disabled:opacity-40 hover:bg-[#163d6b] text-white px-6 py-3 font-semibold text-sm transition cursor-pointer disabled:cursor-not-allowed"
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNextExercise}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-6 py-3 font-semibold text-sm transition cursor-pointer"
              >
                {exIndex + 1 < lesson.exercises.length ? 'Continue' : 'Finish Lesson'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* STAGE 4: COMPLETION */}
      {stage === 'done' && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center shadow-sm">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
            <Award className="w-9 h-9" />
          </div>
          <h2 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50">
            Skvělá práce! (Great job!)
          </h2>
          <p className="text-stone-600 dark:text-stone-300 mt-2">
            You completed <strong>{lesson.title}</strong> and unlocked{' '}
            <strong>{vocabItems.length} words</strong> in your Spaced Repetition Flashcard deck.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-stone-800 p-4 border border-stone-200 dark:border-stone-700">
              <div className="text-2xl font-extrabold text-[#D97706]">
                +{isAlreadyCompleted ? Math.round(lesson.xpReward / 2) : lesson.xpReward} XP
              </div>
              <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                {isAlreadyCompleted ? 'Practice Bonus' : 'Lesson XP'}
              </div>
            </div>
            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-stone-800 p-4 border border-stone-200 dark:border-stone-700">
              <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {Math.round((correctCount / lesson.exercises.length) * 100)}%
              </div>
              <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                Accuracy
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white px-6 py-3 font-semibold text-sm transition cursor-pointer"
            >
              Back to Learning Path
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
