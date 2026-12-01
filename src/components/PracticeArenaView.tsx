import { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Coffee,
  Ear,
  Flame,
  Keyboard,
  Shapes,
  Volume2,
  XCircle,
} from 'lucide-react';
import { VOCAB_LIST } from '../data/curriculum';
import { ACCUSATIVE_TRANSFORMER_ITEMS } from '../data/grammar';
import type { Gender, VocabItem } from '../types';
import { normalizeCzechForComparison } from '../utils/srs';
import { playFeedbackTone, speakCzech } from '../utils/speech';
import { DiacriticBar } from './DiacriticBar';

interface PracticeArenaViewProps {
  speechRate: 0.65 | 1;
  soundEffects: boolean;
  onAwardXp: (amount: number) => void;
}

type DrillMode = 'listening' | 'typing' | 'gender' | 'cafe';

function pickRandom<T>(arr: T[], exclude?: T): T {
  const pool = exclude ? arr.filter((x) => x !== exclude) : arr;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function PracticeArenaView({
  speechRate,
  soundEffects,
  onAwardXp,
}: PracticeArenaViewProps) {
  const [mode, setMode] = useState<DrillMode>('listening');
  const [combo, setCombo] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);

  // Listening state
  const [listenTarget, setListenTarget] = useState<VocabItem>(() => VOCAB_LIST[0]);
  const [listenOptions, setListenOptions] = useState<VocabItem[]>(() =>
    VOCAB_LIST.slice(0, 4)
  );
  const [listenResult, setListenResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [listenPickedId, setListenPickedId] = useState<string | null>(null);

  // Typing state
  const simpleTypingPool = useMemo(
    () => VOCAB_LIST.filter((v) => v.czech.split(' ').length <= 2 && !v.czech.includes('...')),
    []
  );
  const [typeTarget, setTypeTarget] = useState<VocabItem>(
    () => simpleTypingPool[0] ?? VOCAB_LIST[0]
  );
  const [typed, setTyped] = useState('');
  const [typeStatus, setTypeStatus] = useState<
    'idle' | 'diacritic-hint' | 'correct' | 'wrong'
  >('idle');
  const practiceInputRef = useRef<HTMLInputElement | null>(null);

  const insertPracticeChar = (ch: string) => {
    if (typeStatus === 'correct' || typeStatus === 'wrong') return;
    const input = practiceInputRef.current;
    if (!input) {
      setTyped((t) => t + ch);
    } else {
      const start = input.selectionStart ?? typed.length;
      const end = input.selectionEnd ?? typed.length;
      const next = typed.slice(0, start) + ch + typed.slice(end);
      setTyped(next);
      requestAnimationFrame(() => {
        input.focus();
        const nextPos = start + ch.length;
        input.setSelectionRange(nextPos, nextPos);
      });
    }
    if (typeStatus === 'diacritic-hint') setTypeStatus('idle');
  };

  // Gender state
  const genderedPool = useMemo(
    () => VOCAB_LIST.filter((v) => v.gender !== 'none'),
    []
  );
  const [genderTarget, setGenderTarget] = useState<VocabItem>(
    () => genderedPool[0] ?? VOCAB_LIST[0]
  );
  const [genderResult, setGenderResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // Cafe accusative state
  const [cafeIdx, setCafeIdx] = useState(0);
  const [cafePicked, setCafePicked] = useState<string | null>(null);
  const [cafeResult, setCafeResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const nextListening = () => {
    const next = pickRandom(VOCAB_LIST, listenTarget);
    const distractors: VocabItem[] = [];
    while (distractors.length < 3) {
      const candidate = pickRandom(VOCAB_LIST);
      if (candidate.id !== next.id && !distractors.some((d) => d.id === candidate.id)) {
        distractors.push(candidate);
      }
    }
    const opts = [next, ...distractors].sort(() => Math.random() - 0.5);
    setListenTarget(next);
    setListenOptions(opts);
    setListenResult('idle');
    setListenPickedId(null);
    speakCzech(next.czech, speechRate);
  };

  const checkListening = (picked: VocabItem) => {
    if (listenResult !== 'idle') return;
    setListenPickedId(picked.id);
    if (picked.id === listenTarget.id) {
      setListenResult('correct');
      setCombo((c) => c + 1);
      setSessionXp((x) => x + 10);
      onAwardXp(10);
      playFeedbackTone('correct', soundEffects);
    } else {
      setListenResult('wrong');
      setCombo(0);
      playFeedbackTone('wrong', soundEffects);
    }
  };

  const nextTyping = () => {
    const next = pickRandom(simpleTypingPool, typeTarget);
    setTypeTarget(next);
    setTyped('');
    setTypeStatus('idle');
  };

  const checkTyping = () => {
    const cleanTarget = typeTarget.czech.replace(/[?!.]/g, '');
    const exact =
      normalizeCzechForComparison(typed, false) ===
      normalizeCzechForComparison(cleanTarget, false);
    const loose =
      normalizeCzechForComparison(typed, true) ===
      normalizeCzechForComparison(cleanTarget, true);

    if (exact) {
      setTypeStatus('correct');
      setCombo((c) => c + 1);
      setSessionXp((x) => x + 15);
      onAwardXp(15);
      playFeedbackTone('correct', soundEffects);
      speakCzech(typeTarget.czech, speechRate);
    } else if (loose) {
      setTypeStatus('diacritic-hint');
      playFeedbackTone('wrong', soundEffects);
    } else {
      setTypeStatus('wrong');
      setCombo(0);
      playFeedbackTone('wrong', soundEffects);
    }
  };

  const nextGender = () => {
    const next = pickRandom(genderedPool, genderTarget);
    setGenderTarget(next);
    setGenderResult('idle');
  };

  const checkGender = (picked: Exclude<Gender, 'none'>) => {
    if (genderResult !== 'idle') return;
    if (picked === genderTarget.gender) {
      setGenderResult('correct');
      setCombo((c) => c + 1);
      setSessionXp((x) => x + 10);
      onAwardXp(10);
      playFeedbackTone('correct', soundEffects);
    } else {
      setGenderResult('wrong');
      setCombo(0);
      playFeedbackTone('wrong', soundEffects);
    }
  };

  const activeCafe = ACCUSATIVE_TRANSFORMER_ITEMS[cafeIdx];
  const cafeOptions = useMemo(() => {
    const nom = activeCafe.nominative;
    const acc = activeCafe.accusative;
    const fakeU = nom.endsWith('o') ? `${nom.slice(0, -1)}u` : `${nom}u`;
    const fakeA = nom.endsWith('a') ? `${nom.slice(0, -1)}e` : `${nom}a`;
    return Array.from(new Set([nom, acc, fakeU, fakeA])).slice(0, 4).sort();
  }, [activeCafe]);

  const checkCafe = (choice: string) => {
    if (cafeResult !== 'idle') return;
    setCafePicked(choice);
    if (choice === activeCafe.accusative) {
      setCafeResult('correct');
      setCombo((c) => c + 1);
      setSessionXp((x) => x + 10);
      onAwardXp(10);
      playFeedbackTone('correct', soundEffects);
      speakCzech(`Dám si ${activeCafe.accusative}`, speechRate);
    } else {
      setCafeResult('wrong');
      setCombo(0);
      playFeedbackTone('wrong', soundEffects);
    }
  };

  const nextCafe = () => {
    setCafeIdx((i) => (i + 1) % ACCUSATIVE_TRANSFORMER_ITEMS.length);
    setCafePicked(null);
    setCafeResult('idle');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C83E37] dark:text-rose-400">
            Cvičení · Active Recall
          </span>
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mt-1">
            Practice Arena
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Quick, focused drills to train your Czech ear, keyboard diacritics, and noun endings.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="whitespace-nowrap rounded-2xl bg-amber-500/12 border border-amber-500/25 px-3.5 py-2 text-xs font-bold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
            <Flame className="w-4 h-4 shrink-0" />
            <span>Combo: {combo}</span>
          </div>
          <div className="whitespace-nowrap rounded-2xl bg-emerald-500/12 border border-emerald-500/25 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            +{sessionXp} XP
          </div>
        </div>
      </div>

      {/* Mode Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {(
          [
            { id: 'listening', label: 'Listening Ear', icon: Ear },
            { id: 'typing', label: 'Diacritic Typing', icon: Keyboard },
            { id: 'gender', label: 'Ten / Ta / To', icon: Shapes },
            { id: 'cafe', label: 'Café Ordering', icon: Coffee },
          ] as const
        ).map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`rounded-2xl border p-3.5 text-left transition cursor-pointer flex items-center gap-2.5 ${
                active
                  ? 'border-[#1D4E89] bg-[#1D4E89] text-white shadow-sm'
                  : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-200 hover:border-[#1D4E89]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="text-xs sm:text-sm font-bold">{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* DRILL 1: LISTENING */}
      {mode === 'listening' && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-50">
              Tap Play, then pick the English meaning
            </h2>
            <button
              type="button"
              onClick={() => speakCzech(listenTarget.czech, 0.65)}
              className="text-xs font-semibold text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
            >
              Play Slow (0.65×)
            </button>
          </div>

          <button
            type="button"
            onClick={() => speakCzech(listenTarget.czech, speechRate)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white px-6 py-3.5 font-semibold text-sm transition cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
            Play Czech Word
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {listenOptions.map((opt) => {
              const isPicked = listenPickedId === opt.id;
              const isRight = opt.id === listenTarget.id;
              let cls =
                'border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 hover:border-[#1D4E89]';
              if (listenResult !== 'idle') {
                if (isRight) {
                  cls =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                } else if (isPicked) {
                  cls =
                    'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                }
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => checkListening(opt)}
                  className={`rounded-2xl border-2 p-4 text-left font-semibold transition cursor-pointer ${cls}`}
                >
                  <div>{opt.english}</div>
                  {listenResult !== 'idle' && (
                    <div className="text-xs opacity-75 mt-1">{opt.czech}</div>
                  )}
                </button>
              );
            })}
          </div>

          {listenResult !== 'idle' && (
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-sm font-bold">
                {listenResult === 'correct' ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span className="text-emerald-700 dark:text-emerald-300">
                      Správně! “{listenTarget.czech}” = {listenTarget.english}
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span className="text-rose-700 dark:text-rose-300">
                      That was “{listenTarget.czech}” ({listenTarget.english})
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={nextListening}
                className="rounded-xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}

      {/* DRILL 2: DIACRITIC TYPING */}
      {mode === 'typing' && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase text-stone-400">
                Translate into Czech
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50 mt-1">
                {typeTarget.english}
              </h2>
              <div className="text-xs text-stone-500 mt-1">
                Hint: {typeTarget.phonetic}
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakCzech(typeTarget.czech, speechRate)}
              className="rounded-xl bg-[#1D4E89]/10 text-[#1D4E89] dark:text-sky-300 px-3 py-2 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Hear Hint
            </button>
          </div>

          <input
            ref={practiceInputRef}
            type="text"
            value={typed}
            onChange={(e) => {
              setTyped(e.target.value);
              if (typeStatus === 'diacritic-hint') setTypeStatus('idle');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && typed.trim() && (typeStatus === 'idle' || typeStatus === 'diacritic-hint')) {
                checkTyping();
              }
            }}
            placeholder="Type Czech here..."
            className="w-full rounded-2xl border-2 border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 px-4 py-3.5 text-lg font-semibold text-stone-900 dark:text-stone-50 focus:outline-none focus:border-[#1D4E89]"
          />

          <DiacriticBar onInsert={insertPracticeChar} />

          {typeStatus === 'diacritic-hint' && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 p-3 text-xs font-semibold text-amber-900 dark:text-amber-200">
              Almost! You got the base letters—add the exact Czech diacritics (á, č, ě, í, ř, š, ů, ž...) and check again!
            </div>
          )}

          {typeStatus === 'correct' && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 p-3 text-sm font-bold text-emerald-800 dark:text-emerald-200">
              Výborně! Exact match: {typeTarget.czech}
            </div>
          )}

          {typeStatus === 'wrong' && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-300 dark:border-rose-800 p-3 text-sm font-bold text-rose-800 dark:text-rose-200">
              Answer: {typeTarget.czech}
            </div>
          )}

          <div className="flex justify-between items-center pt-1">
            <button
              type="button"
              onClick={nextTyping}
              className="text-xs font-semibold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 cursor-pointer"
            >
              Skip word
            </button>
            {typeStatus === 'idle' || typeStatus === 'diacritic-hint' ? (
              <button
                type="button"
                disabled={!typed.trim()}
                onClick={checkTyping}
                className="rounded-xl bg-[#1D4E89] disabled:opacity-40 hover:bg-[#163d6b] text-white px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Check
              </button>
            ) : (
              <button
                type="button"
                onClick={nextTyping}
                className="rounded-xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Next Word →
              </button>
            )}
          </div>
        </div>
      )}

      {/* DRILL 3: GENDER SORTER */}
      {mode === 'gender' && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-xs space-y-5 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-stone-400">
            Look at the noun ending! Which marker fits?
          </p>
          <div>
            <div className="font-display text-4xl font-bold text-stone-900 dark:text-stone-50">
              {genderTarget.czech}
            </div>
            <div className="text-sm text-stone-500 mt-1">({genderTarget.english})</div>
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            {(
              [
                { g: 'm' as const, word: 'ten', sub: 'Masculine (cons.)', color: 'hover:border-sky-500' },
                { g: 'f' as const, word: 'ta', sub: 'Feminine (-a)', color: 'hover:border-rose-500' },
                { g: 'n' as const, word: 'to', sub: 'Neuter (-o / -í)', color: 'hover:border-emerald-500' },
              ]
            ).map((btn) => (
              <button
                key={btn.g}
                type="button"
                onClick={() => checkGender(btn.g)}
                className={`rounded-2xl border-2 border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 p-4 transition cursor-pointer ${btn.color}`}
              >
                <div className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
                  {btn.word}
                </div>
                <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-1">
                  {btn.sub}
                </div>
              </button>
            ))}
          </div>

          {genderResult !== 'idle' && (
            <div className="space-y-3">
              <div
                className={`inline-block rounded-xl px-4 py-2 text-sm font-bold ${
                  genderResult === 'correct'
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                }`}
              >
                {genderResult === 'correct' ? 'Correct! ' : 'Not quite — '}
                {genderTarget.gender === 'm'
                  ? `ten ${genderTarget.czech}`
                  : genderTarget.gender === 'f'
                    ? `ta ${genderTarget.czech}`
                    : `to ${genderTarget.czech}`}
              </div>
              <div>
                <button
                  type="button"
                  onClick={nextGender}
                  className="rounded-xl bg-[#C83E37] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  Next Noun →
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* DRILL 4: CAFÉ ORDERING */}
      {mode === 'cafe' && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-xs space-y-5">
          <div>
            <span className="text-xs font-bold uppercase text-stone-400">
              Survival Accusative Drill
            </span>
            <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50 mt-1">
              Order “{activeCafe.english}” ({activeCafe.nominative})
            </h2>
            <p className="text-lg font-semibold text-[#1D4E89] dark:text-sky-300 mt-2">
              Dám si <span className="underline decoration-dashed">_______</span>, prosím.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {cafeOptions.map((opt) => {
              const isRight = opt === activeCafe.accusative;
              const isPicked = cafePicked === opt;
              let cls =
                'border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 hover:border-[#1D4E89]';
              if (cafeResult !== 'idle') {
                if (isRight) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40';
                else if (isPicked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => checkCafe(opt)}
                  className={`rounded-2xl border-2 py-3.5 px-3 font-bold text-base transition cursor-pointer ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {cafeResult !== 'idle' && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="text-sm font-semibold text-stone-700 dark:text-stone-200">
                <strong>Rule:</strong> {activeCafe.rule} →{' '}
                <span className="text-[#C83E37] dark:text-rose-400">
                  Dám si {activeCafe.accusative}
                </span>
              </div>
              <button
                type="button"
                onClick={nextCafe}
                className="rounded-xl bg-[#C83E37] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Next Item →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
