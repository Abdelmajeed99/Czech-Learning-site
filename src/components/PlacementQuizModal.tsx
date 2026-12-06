import { useState } from 'react';
import { Award, CheckCircle2, Compass, X } from 'lucide-react';
import { playFeedbackTone } from '../utils/speech';

interface PlacementQuizModalProps {
  soundEffects: boolean;
  onApplyPlacement: (unlockThroughUnitNumber: number) => void;
  onClose: () => void;
}

interface PlacementQuestion {
  id: string;
  unitTag: string;
  prompt: string;
  options: string[];
  answer: string;
}

const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 'pq1',
    unitTag: 'Unit 0 · Politeness',
    prompt: 'Which greeting is best when entering a shop in Prague?',
    options: ['Ahoj', 'Dobrý den', 'Na shledanou', 'Dobrou noc'],
    answer: 'Dobrý den',
  },
  {
    id: 'pq2',
    unitTag: 'Unit 1 · Rescue Phrases',
    prompt: 'How do you say "I don’t understand"?',
    options: ['Promiňte', 'Nerozumím', 'Není zač', 'Díky'],
    answer: 'Nerozumím',
  },
  {
    id: 'pq3',
    unitTag: 'Unit 2 · Verb být',
    prompt: 'Complete: "___ z Prahy." (I am from Prague.)',
    options: ['Jste', 'Jsou', 'Jsem', 'Jsi'],
    answer: 'Jsem',
  },
  {
    id: 'pq4',
    unitTag: 'Unit 3 · Numbers & Money',
    prompt: 'What does "Kolik to stojí?" mean?',
    options: ['Where is it?', 'How much does it cost?', 'By card or cash?', 'What time is it?'],
    answer: 'How much does it cost?',
  },
  {
    id: 'pq5',
    unitTag: 'Unit 4 · Gender (ten/ta/to)',
    prompt: 'Which marker matches "město" (city)?',
    options: ['ten', 'ta', 'to'],
    answer: 'to',
  },
  {
    id: 'pq6',
    unitTag: 'Unit 5 · Café Accusative',
    prompt: 'Complete the order: "Dám si jednu ___, prosím." (káva)',
    options: ['káva', 'kávu', 'kávě', 'kávy'],
    answer: 'kávu',
  },
  {
    id: 'pq7',
    unitTag: 'Unit 6 · Directions',
    prompt: 'What does "rovně" mean?',
    options: ['To the left', 'To the right', 'Straight ahead', 'Far away'],
    answer: 'Straight ahead',
  },
  {
    id: 'pq8',
    unitTag: 'Unit 7 · Needs',
    prompt: 'How do you say "I am thirsty" in Czech?',
    options: ['Jsem žízeň', 'Mám žízeň', 'Mám hlad', 'Chci domů'],
    answer: 'Mám žízeň',
  },
];

export function PlacementQuizModal({
  soundEffects,
  onApplyPlacement,
  onClose,
}: PlacementQuizModalProps) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = PLACEMENT_QUESTIONS[idx];

  const handleSelect = (opt: string) => {
    if (picked !== null) return;
    setPicked(opt);
    const ok = opt === q.answer;
    if (ok) setScore((s) => s + 1);
    playFeedbackTone(ok ? 'correct' : 'wrong', soundEffects);
  };

  const handleNext = () => {
    if (idx + 1 < PLACEMENT_QUESTIONS.length) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      setFinished(true);
      playFeedbackTone('complete', soundEffects);
    }
  };

  const unlockUnit = score >= 7 ? 5 : score >= 4 ? 2 : -1;

  return (
    <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-7 shadow-xl space-y-5">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4E89] dark:text-sky-400">
            <Compass className="w-4 h-4" />
            Placement Quiz
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {finished ? (
          <div className="text-center space-y-4">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
              You scored {score} / {PLACEMENT_QUESTIONS.length}
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-300">
              {unlockUnit === 5
                ? 'Strong Czech foundations! You can test out of Units 0–5 and start right at Unit 6 (Directions & beyond).'
                : unlockUnit === 2
                  ? 'Nice start! You can test out of Units 0–2 and jump straight to Unit 3 (Numbers & Money).'
                  : 'Level 0 is the perfect starting point—start with Unit 0: Cracking the Czech Code!'}
            </p>
            <div className="flex justify-center gap-3 pt-2">
              {unlockUnit >= 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    onApplyPlacement(unlockUnit);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Unlock Units 0–{unlockUnit} & Continue
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-2xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
                >
                  Start at Unit 0
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-stone-400">
              <span>{q.unitTag}</span>
              <span>
                {idx + 1} / {PLACEMENT_QUESTIONS.length}
              </span>
            </div>

            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-50">
              {q.prompt}
            </h2>

            <div className="grid grid-cols-1 gap-2.5">
              {q.options.map((opt) => {
                const isRight = opt === q.answer;
                const isPicked = picked === opt;
                let cls =
                  'border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 hover:border-[#1D4E89]';
                if (picked !== null) {
                  if (isRight) {
                    cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
                  } else if (isPicked) {
                    cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => handleSelect(opt)}
                    className={`rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold cursor-pointer ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
                >
                  {idx + 1 < PLACEMENT_QUESTIONS.length ? 'Next Question →' : 'See Placement Result'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
