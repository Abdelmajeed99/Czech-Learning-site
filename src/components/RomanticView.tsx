import { useMemo, useState } from 'react';
import {
  Check,
  Heart,
  Layers,
  MessageSquareHeart,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { PRAGUE_DATE_DIALOGUE, ROMANTIC_PHRASES } from '../data/romantic';
import { UNITS } from '../data/curriculum';
import type { Lesson, RomanticPhraseEntry, SRSCardState } from '../types';
import { AudioButton } from './AudioButton';
import { ShadowControl } from './ShadowControl';
import { playFeedbackTone, speakCzech } from '../utils/speech';

interface RomanticViewProps {
  speechRate: 0.65 | 1;
  soundEffects: boolean;
  srsCards: Record<string, SRSCardState>;
  onAddToSrs: (vocabIds: string[]) => void;
  onStartLesson: (lesson: Lesson) => void;
}

const CATEGORIES: Array<'All' | RomanticPhraseEntry['category']> = [
  'All',
  'Pet Names',
  'Compliments',
  'Flirting & Dates',
  'Deep Affection',
  'Texts & Goodnight',
];

export function RomanticView({
  speechRate,
  soundEffects,
  srsCards,
  onAddToSrs,
  onStartLesson,
}: RomanticViewProps) {
  const [category, setCategory] =
    useState<'All' | RomanticPhraseEntry['category']>('All');
  const [dialogueStep, setDialogueStep] = useState(0);
  const [pickedReplyIdx, setPickedReplyIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return ROMANTIC_PHRASES;
    return ROMANTIC_PHRASES.filter((p) => p.category === category);
  }, [category]);

  const romanticVocabIds = useMemo(
    () =>
      ROMANTIC_PHRASES.map((p) => p.vocabId).filter((id): id is string =>
        Boolean(id)
      ),
    []
  );

  const missingRomanticIds = useMemo(
    () => romanticVocabIds.filter((id) => !srsCards[id]),
    [romanticVocabIds, srsCards]
  );

  const romanticUnit = UNITS.find((u) => u.id === 'u10');
  const firstRomanticLesson = romanticUnit?.lessons[0];

  const currentDialogue = PRAGUE_DATE_DIALOGUE[dialogueStep];

  const handleDialogueReply = (idx: number) => {
    const choice = currentDialogue.choices[idx];
    setPickedReplyIdx(idx);
    void speakCzech(choice.cz, speechRate);
    playFeedbackTone(choice.best ? 'correct' : 'wrong', soundEffects);
  };

  return (
    <div className="space-y-7">
      {/* Romantic Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-rose-200 dark:border-rose-900/60 bg-gradient-to-br from-[#FFF7F8] via-[#FDF0F3] to-[#F8E5EC] dark:from-[#221319] dark:via-[#1B1218] dark:to-[#17131B] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600/12 text-rose-700 dark:text-rose-300 px-3 py-1 text-xs font-bold uppercase tracking-wide">
              <Heart className="w-3.5 h-3.5 fill-current" />
              Romantika · Love & Dating in Czech
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-50 mt-3">
              Romantic Czech & Sweet Expressions
            </h1>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">
              From cute nicknames (<strong>Lásko</strong>, <strong>Miláčku</strong>) and genuine compliments (<strong>Sluší ti to</strong>) to knowing when Czechs say <strong>Mám tě rád/ráda</strong> vs. <strong>Miluji tě</strong>.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {firstRomanticLesson && (
                <button
                  type="button"
                  onClick={() => onStartLesson(firstRomanticLesson)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#BE185D] hover:bg-[#9d174d] text-white px-5 py-3 text-sm font-semibold shadow-sm transition cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Start Romantic Unit Lessons
                </button>
              )}

              <button
                type="button"
                disabled={missingRomanticIds.length === 0}
                onClick={() => onAddToSrs(missingRomanticIds)}
                className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold transition ${
                  missingRomanticIds.length === 0
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                    : 'border-rose-300 dark:border-rose-800 bg-white/80 dark:bg-stone-900 text-rose-700 dark:text-rose-300 hover:bg-white cursor-pointer'
                }`}
              >
                {missingRomanticIds.length === 0 ? (
                  <>
                    <Check className="w-4 h-4" />
                    Romantic Cards in SRS
                  </>
                ) : (
                  <>
                    <Layers className="w-4 h-4" />
                    Add {missingRomanticIds.length} Romantic Words to Flashcards
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Cultural Insight Box */}
          <div className="lg:max-w-sm rounded-2xl border border-rose-200/80 dark:border-rose-900/50 bg-white/85 dark:bg-stone-900/85 p-5 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-rose-700 dark:text-rose-300">
              <Sparkles className="w-3.5 h-3.5" />
              Czech Romance Secret
            </div>
            <div className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed space-y-1.5">
              <p>
                <strong>Mám tě rád</strong> (man speaking) /{' '}
                <strong>Mám tě ráda</strong> (woman speaking) is the natural everyday way to say “I care for you / I’m crazy about you.”
              </p>
              <p>
                <strong>Miluji tě</strong> (or casual <em>Miluju tě</em>) is deep and serious—saved for true love!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Prague Evening Date Mini-Dialogue */}
      <section className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-xs">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#BE185D] dark:text-rose-400">
              <MessageSquareHeart className="w-4 h-4" />
              Interactive Date Practice
            </span>
            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-50 mt-0.5">
              Evening Date in Prague (Step {dialogueStep + 1} of {PRAGUE_DATE_DIALOGUE.length})
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setDialogueStep(0);
              setPickedReplyIdx(null);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart
          </button>
        </div>

        <div className="rounded-2xl bg-[#FAF8F5] dark:bg-stone-800/70 border border-stone-200 dark:border-stone-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase text-stone-400">Your date says:</div>
            <div className="font-display text-xl font-bold text-stone-900 dark:text-stone-50 mt-0.5">
              “{currentDialogue.partnerCz}”
            </div>
            <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
              {currentDialogue.partnerEn}
            </div>
          </div>
          <AudioButton
            text={currentDialogue.partnerCz}
            rate={speechRate}
            showSlowOption
            label="Hear Line"
          />
        </div>

        <div className="mt-4">
          <div className="text-xs font-bold text-stone-600 dark:text-stone-300 mb-2">
            {currentDialogue.prompt}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentDialogue.choices.map((c, idx) => {
              const picked = pickedReplyIdx === idx;
              let cls =
                'border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-[#BE185D]';
              if (picked) {
                cls = c.best
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                  : 'border-amber-500 bg-amber-50 dark:bg-amber-950/40';
              }
              return (
                <button
                  key={c.cz}
                  type="button"
                  onClick={() => handleDialogueReply(idx)}
                  className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${cls}`}
                >
                  <div className="font-bold text-stone-900 dark:text-stone-100">
                    {c.cz}
                  </div>
                  <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {c.en}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {pickedReplyIdx !== null && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 p-3.5 text-xs sm:text-sm">
            <span className="font-medium text-stone-800 dark:text-stone-200">
              {currentDialogue.choices[pickedReplyIdx].feedback}
            </span>
            {dialogueStep + 1 < PRAGUE_DATE_DIALOGUE.length && (
              <button
                type="button"
                onClick={() => {
                  setDialogueStep((s) => s + 1);
                  setPickedReplyIdx(null);
                }}
                className="rounded-xl bg-[#BE185D] text-white px-4 py-2 text-xs font-bold cursor-pointer"
              >
                Next Line →
              </button>
            )}
          </div>
        )}
      </section>

      {/* Category Pills & Phrase Cards */}
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                category === cat
                  ? 'bg-[#BE185D] text-white'
                  : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-[#BE185D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 shadow-xs flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
                    {item.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                      item.intensity === 'deep'
                        ? 'bg-rose-600/15 text-rose-700 dark:text-rose-300'
                        : item.intensity === 'warm'
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                          : 'bg-pink-500/12 text-pink-700 dark:text-pink-300'
                    }`}
                  >
                    {item.intensity}
                  </span>
                </div>

                <div className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50 mt-2">
                  {item.czech}
                </div>

                {item.variantCzech && (
                  <div className="mt-1.5 inline-flex flex-wrap items-center gap-2 text-xs rounded-lg bg-rose-50 dark:bg-rose-950/30 px-2.5 py-1 text-rose-800 dark:text-rose-200">
                    <strong>{item.variantLabel}:</strong> {item.variantCzech}
                    <AudioButton
                      text={item.variantCzech.split(' / ')[0]}
                      rate={speechRate}
                      size="sm"
                    />
                  </div>
                )}

                <div className="text-sm font-semibold text-[#1D4E89] dark:text-sky-300 mt-2">
                  {item.english}
                </div>
                <div className="text-xs font-mono-ipa text-stone-500 dark:text-stone-400 mt-0.5">
                  {item.phonetic}
                </div>

                <p className="mt-2.5 text-xs text-stone-600 dark:text-stone-400 bg-[#FAF8F5] dark:bg-stone-800/70 rounded-xl p-2.5 leading-relaxed">
                  {item.literal && (
                    <span className="block italic mb-1">
                      Lit: “{item.literal}”
                    </span>
                  )}
                  {item.culturalNote}
                </p>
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
    </div>
  );
}
