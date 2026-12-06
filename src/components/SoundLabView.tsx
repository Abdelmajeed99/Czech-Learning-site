import { useState } from 'react';
import { Award, Ear, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import {
  CZECH_ALPHABET,
  GOLDEN_RULES,
  MINIMAL_PAIRS,
  PRONUNCIATION_GAME_POOL,
  R_HACEK_STEPS,
  type PronunciationContrastRound,
} from '../data/phonetics';
import type { AlphabetEntry } from '../types';
import { AudioButton } from './AudioButton';
import { playFeedbackTone, speakCzech } from '../utils/speech';

interface SoundLabViewProps {
  speechRate: 0.65 | 1;
  soundEffects: boolean;
}

type SoundTab = 'rules' | 'alphabet' | 'pairs' | 'r-hacek' | 'game';
type AlphaFilter = 'all' | 'diacritics' | 'vowels' | 'soft';

interface GameRoundInstance {
  roundData: PronunciationContrastRound;
  targetIdx: number;
}

function generate10Rounds(): GameRoundInstance[] {
  const shuffled = [...PRONUNCIATION_GAME_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10).map((roundData) => ({
    roundData,
    targetIdx: Math.floor(Math.random() * roundData.options.length),
  }));
}

export function SoundLabView({ speechRate, soundEffects }: SoundLabViewProps) {
  const [tab, setTab] = useState<SoundTab>('rules');
  const [alphaFilter, setAlphaFilter] = useState<AlphaFilter>('all');
  const [tileAudioMode, setTileAudioMode] = useState<'example' | 'letter'>('example');
  const [selectedLetter, setSelectedLetter] = useState<AlphabetEntry>(
    CZECH_ALPHABET.find((l) => l.letter.startsWith('Ř')) ?? CZECH_ALPHABET[0]
  );

  // Ear test state for Minimal Pairs
  const [earPairIdx, setEarPairIdx] = useState(0);
  const [earTargetLong, setEarTargetLong] = useState(false);
  const [earFeedback, setEarFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');

  // 10-round Pronunciation Game state
  const [gameRounds, setGameRounds] = useState<GameRoundInstance[]>(() =>
    generate10Rounds()
  );
  const [gameIdx, setGameIdx] = useState(0);
  const [gamePickedIdx, setGamePickedIdx] = useState<number | null>(null);
  const [gameScore, setGameScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const activeGameRound = gameRounds[gameIdx];

  const startNewGameSession = () => {
    const next = generate10Rounds();
    setGameRounds(next);
    setGameIdx(0);
    setGamePickedIdx(null);
    setGameScore(0);
    setGameFinished(false);
    const first = next[0];
    if (first) {
      void speakCzech(first.roundData.options[first.targetIdx].word, speechRate);
    }
  };

  const handleGamePick = (idx: number) => {
    if (gamePickedIdx !== null || !activeGameRound) return;
    setGamePickedIdx(idx);
    const correct = idx === activeGameRound.targetIdx;
    if (correct) setGameScore((s) => s + 1);
    playFeedbackTone(correct ? 'correct' : 'wrong', soundEffects);
  };

  const handleNextGameRound = () => {
    if (gameIdx + 1 >= gameRounds.length) {
      setGameFinished(true);
      playFeedbackTone('complete', soundEffects);
    } else {
      const nextIdx = gameIdx + 1;
      setGameIdx(nextIdx);
      setGamePickedIdx(null);
      const nextRound = gameRounds[nextIdx];
      if (nextRound) {
        void speakCzech(nextRound.roundData.options[nextRound.targetIdx].word, speechRate);
      }
    }
  };

  const filteredAlphabet = CZECH_ALPHABET.filter((entry) => {
    if (alphaFilter === 'diacritics') return Boolean(entry.diacritic);
    if (alphaFilter === 'vowels')
      return entry.category === 'vowel-short' || entry.category === 'vowel-long';
    if (alphaFilter === 'soft')
      return entry.category === 'consonant-soft' || entry.category === 'digraph';
    return true;
  });

  const activePair = MINIMAL_PAIRS[earPairIdx];

  const playEarChallenge = (nextPairIdx = earPairIdx) => {
    const pair = MINIMAL_PAIRS[nextPairIdx];
    const isLong = Math.random() >= 0.5;
    setEarPairIdx(nextPairIdx);
    setEarTargetLong(isLong);
    setEarFeedback('idle');
    speakCzech(isLong ? pair.longWord : pair.shortWord, speechRate);
  };

  const answerEarChallenge = (pickedLong: boolean) => {
    const ok = pickedLong === earTargetLong;
    setEarFeedback(ok ? 'correct' : 'wrong');
    playFeedbackTone(ok ? 'correct' : 'wrong', soundEffects);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C83E37] dark:text-rose-400">
            <Sparkles className="w-3.5 h-3.5" />
            Zvuky a abeceda
          </span>
          <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50 mt-1">
            Czech Sound Lab
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Conquer Czech spelling, diacritics, vowel length, and the famous <strong>ř</strong> before memorizing long lists.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-stone-200/70 dark:bg-stone-800 p-1 rounded-2xl">
          {(
            [
              { id: 'rules', label: '4 Golden Rules' },
              { id: 'alphabet', label: '42-Letter Chart' },
              { id: 'pairs', label: 'Short vs. Long' },
              { id: 'r-hacek', label: 'Ř Trainer' },
              { id: 'game', label: 'Pronunciation Game' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                tab === item.id
                  ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: GOLDEN RULES */}
      {tab === 'rules' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GOLDEN_RULES.map((rule) => (
            <div
              key={rule.id}
              className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-ipa text-xs font-bold text-[#C83E37] dark:text-rose-400">
                    RULE {rule.number}
                  </span>
                  <span className="text-xs italic text-stone-400">{rule.czechTag}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-50 mt-2">
                  {rule.title}
                </h2>
                <p className="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">
                  {rule.summary}
                </p>
                <p className="mt-3 text-xs text-amber-800 dark:text-amber-200 bg-amber-50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 rounded-xl p-3">
                  <strong>Pro tip:</strong> {rule.tip}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-stone-100 dark:border-stone-800 space-y-2">
                {rule.examples.map((ex) => (
                  <div
                    key={ex.word}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <AudioButton text={ex.word} rate={speechRate} size="sm" label={ex.word} />
                      <span className="font-mono-ipa font-semibold text-stone-700 dark:text-stone-200">
                        {ex.breakdown}
                      </span>
                    </div>
                    <span className="text-stone-500 dark:text-stone-400 text-right">
                      {ex.meaning}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: 42-LETTER ALPHABET */}
      {tab === 'alphabet' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'all', label: 'All 42 Letters' },
                    { id: 'diacritics', label: 'Diacritics Only (15)' },
                    { id: 'vowels', label: 'Vowels (Short & Long)' },
                    { id: 'soft', label: 'Soft & CH' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setAlphaFilter(f.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                      alphaFilter === f.id
                        ? 'border-[#1D4E89] bg-[#1D4E89] text-white'
                        : 'border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:border-stone-400'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 rounded-full border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setTileAudioMode('example')}
                  className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                    tileAudioMode === 'example'
                      ? 'bg-[#C83E37] text-white'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  Speak Word
                </button>
                <button
                  type="button"
                  onClick={() => setTileAudioMode('letter')}
                  className={`rounded-full px-2.5 py-1 transition cursor-pointer ${
                    tileAudioMode === 'letter'
                      ? 'bg-[#C83E37] text-white'
                      : 'text-stone-500 dark:text-stone-400'
                  }`}
                >
                  Letter Name
                </button>
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 gap-2">
              {filteredAlphabet.map((entry) => {
                const isSelected = selectedLetter.letter === entry.letter;
                const hasMark = Boolean(entry.diacritic);
                return (
                  <button
                    key={entry.letter}
                    type="button"
                    onClick={() => {
                      setSelectedLetter(entry);
                      void speakCzech(
                        tileAudioMode === 'letter' ? entry.name : entry.exampleCz,
                        speechRate
                      );
                    }}
                    className={`rounded-2xl border p-2.5 text-center transition cursor-pointer ${
                      isSelected
                        ? 'border-[#C83E37] bg-[#C83E37]/10 dark:bg-rose-950/40 ring-2 ring-[#C83E37]/25'
                        : hasMark
                          ? 'border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 hover:border-[#1D4E89]'
                          : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 hover:border-[#1D4E89]'
                    }`}
                  >
                    <div className="font-display text-lg font-bold text-stone-900 dark:text-stone-50">
                      {entry.letter.split(' ')[0]}
                    </div>
                    <div className="font-mono-ipa text-[10px] text-stone-500 dark:text-stone-400 mt-0.5 truncate">
                      {entry.ipa}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Inspector */}
          <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-xs h-fit sticky top-20">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-stone-400">
                  {selectedLetter.diacritic
                    ? `Diacritic: ${selectedLetter.diacritic}`
                    : selectedLetter.category.replace('-', ' ')}
                </div>
                <div className="font-display text-4xl font-bold text-[#C83E37] dark:text-rose-400 mt-1">
                  {selectedLetter.letter}
                </div>
                <div className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                  Czech letter name: <strong>{selectedLetter.name}</strong>
                </div>
              </div>
              <AudioButton text={selectedLetter.exampleCz} rate={speechRate} showSlowOption />
            </div>

            <div className="mt-5 space-y-3 text-sm">
              <div className="rounded-2xl bg-[#FAF8F5] dark:bg-stone-800/70 p-3.5">
                <div className="text-xs text-stone-400 uppercase font-bold">How it sounds</div>
                <div className="font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                  {selectedLetter.approx}{' '}
                  <span className="font-mono-ipa font-normal text-stone-500">
                    {selectedLetter.ipa}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FAF8F5] dark:bg-stone-800/70 p-3.5">
                <div className="text-xs text-stone-400 uppercase font-bold">Example word</div>
                <div className="flex items-center justify-between mt-1">
                  <span className="font-bold text-base text-[#1D4E89] dark:text-sky-300">
                    {selectedLetter.exampleCz}
                  </span>
                  <span className="text-stone-600 dark:text-stone-300">
                    “{selectedLetter.exampleEn}”
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <AudioButton
                  text={selectedLetter.name}
                  rate={speechRate}
                  size="sm"
                  label={`Letter (${selectedLetter.name})`}
                />
                <AudioButton
                  text={selectedLetter.exampleCz}
                  rate={speechRate}
                  size="sm"
                  label={`Word (${selectedLetter.exampleCz})`}
                />
              </div>

              <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed pt-1">
                {selectedLetter.note}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MINIMAL PAIRS (SHORT VS LONG) */}
      {tab === 'pairs' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {MINIMAL_PAIRS.map((pair, idx) => (
              <div
                key={pair.id}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 shadow-xs space-y-3"
              >
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => speakCzech(pair.shortWord, speechRate)}
                    className="rounded-xl bg-[#FAF8F5] dark:bg-stone-800 p-3 text-left hover:ring-2 hover:ring-[#1D4E89]/40 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg text-stone-900 dark:text-stone-50">
                        {pair.shortWord}
                      </span>
                      <Volume2 className="w-4 h-4 text-[#1D4E89] dark:text-sky-400" />
                    </div>
                    <div className="font-mono-ipa text-[11px] text-stone-400">
                      {pair.shortIpa}
                    </div>
                    <div className="text-xs font-medium text-stone-600 dark:text-stone-300 mt-1">
                      {pair.shortMeaning}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => speakCzech(pair.longWord, speechRate)}
                    className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 p-3 text-left hover:ring-2 hover:ring-[#C83E37]/40 transition cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-lg text-[#C83E37] dark:text-rose-400">
                        {pair.longWord}
                      </span>
                      <Volume2 className="w-4 h-4 text-[#C83E37] dark:text-rose-400" />
                    </div>
                    <div className="font-mono-ipa text-[11px] text-stone-400">
                      {pair.longIpa}
                    </div>
                    <div className="text-xs font-medium text-stone-600 dark:text-stone-300 mt-1">
                      {pair.longMeaning}
                    </div>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span>{pair.lessonNote}</span>
                  <button
                    type="button"
                    onClick={() => playEarChallenge(idx)}
                    className="shrink-0 font-bold text-[#1D4E89] dark:text-sky-400 hover:underline cursor-pointer"
                  >
                    Test me
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Ear Check */}
          <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-xs h-fit">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4E89] dark:text-sky-400">
              <Ear className="w-4 h-4" />
              Vowel Length Ear Test
            </div>
            <h3 className="font-display text-xl font-bold text-stone-900 dark:text-stone-50 mt-2">
              Short or Long?
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
              Click play, then decide whether you heard the short vowel or the held long vowel.
            </p>

            <button
              type="button"
              onClick={() =>
                speakCzech(
                  earTargetLong ? activePair.longWord : activePair.shortWord,
                  speechRate
                )
              }
              className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white py-3 text-sm font-semibold transition cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              Play Mystery Word
            </button>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => answerEarChallenge(false)}
                className="rounded-2xl border border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 py-3 font-bold text-stone-900 dark:text-stone-50 hover:border-[#1D4E89] transition cursor-pointer"
              >
                {activePair.shortWord}
                <span className="block text-[11px] font-normal text-stone-500">
                  {activePair.shortMeaning}
                </span>
              </button>
              <button
                type="button"
                onClick={() => answerEarChallenge(true)}
                className="rounded-2xl border border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 py-3 font-bold text-[#C83E37] dark:text-rose-400 hover:border-[#C83E37] transition cursor-pointer"
              >
                {activePair.longWord}
                <span className="block text-[11px] font-normal text-stone-500">
                  {activePair.longMeaning}
                </span>
              </button>
            </div>

            {earFeedback !== 'idle' && (
              <div
                className={`mt-4 rounded-xl p-3 text-xs font-semibold ${
                  earFeedback === 'correct'
                    ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                }`}
              >
                {earFeedback === 'correct'
                  ? `Spot on! That was "${earTargetLong ? activePair.longWord : activePair.shortWord}".`
                  : `Close! That was "${earTargetLong ? activePair.longWord : activePair.shortWord}" (${earTargetLong ? activePair.longMeaning : activePair.shortMeaning}).`}
                <button
                  type="button"
                  onClick={() =>
                    playEarChallenge((earPairIdx + 1) % MINIMAL_PAIRS.length)
                  }
                  className="block mt-2 underline font-bold cursor-pointer"
                >
                  Next pair →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: Ř TRAINER */}
      {tab === 'r-hacek' && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-xs">
          <div className="max-w-2xl">
            <span className="rounded-full bg-[#C83E37]/10 text-[#C83E37] dark:text-rose-400 px-3 py-1 text-xs font-bold">
              Signature Czech Sound
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50 mt-3">
              Demystifying the Czech Ř [r̝]
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">
              Ř is a single simultaneous sound: your tongue tip vibrates like a rolled <strong>r</strong> while air hisses past like <strong>zh</strong> (as in “measure”). Follow these 4 steps with slow audio:
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {R_HACEK_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#FAF8F5] dark:bg-stone-800/60 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-bold text-[#1D4E89] dark:text-sky-400 uppercase">
                    Step {item.step}
                  </div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 mt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-1.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-stone-200/70 dark:border-stone-700/70">
                  <div>
                    <span className="font-bold text-base text-[#C83E37] dark:text-rose-400">
                      {item.practiceWord}
                    </span>
                    <span className="block text-[11px] text-stone-500">
                      {item.phonetic}
                    </span>
                  </div>
                  <AudioButton
                    text={item.practiceWord}
                    rate={speechRate}
                    showSlowOption
                    size="sm"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* TAB 5: 10-ROUND PRONUNCIATION GAME */}
      {tab === 'game' && (
        <div className="max-w-2xl mx-auto rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 sm:p-8 shadow-xs">
          {gameFinished ? (
            <div className="text-center space-y-4">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-50">
                Pronunciation Game Complete!
              </h2>
              <p className="text-base text-stone-600 dark:text-stone-300">
                You scored <strong>{gameScore} / {gameRounds.length}</strong> across minimal pairs, ř vs. r, č/š/ž, ch vs. h, and vowel length!
              </p>
              <button
                type="button"
                onClick={startNewGameSession}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-6 py-3 text-sm font-bold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Play Another 10 Rounds
              </button>
            </div>
          ) : (
            activeGameRound && (
              <div className="space-y-5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="rounded-full bg-[#1D4E89]/10 text-[#1D4E89] dark:text-sky-300 px-3 py-1">
                    {activeGameRound.roundData.category}
                  </span>
                  <span className="text-stone-500 dark:text-stone-400">
                    Round {gameIdx + 1} of {gameRounds.length} · Score: {gameScore}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
                  {activeGameRound.roundData.prompt}
                </h2>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      void speakCzech(
                        activeGameRound.roundData.options[activeGameRound.targetIdx].word,
                        speechRate
                      )
                    }
                    className="inline-flex items-center gap-2.5 rounded-2xl bg-[#1D4E89] hover:bg-[#163d6b] text-white px-5 py-3 text-sm font-bold shadow-xs cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5" />
                    Play Czech Audio
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      void speakCzech(
                        activeGameRound.roundData.options[activeGameRound.targetIdx].word,
                        0.65
                      )
                    }
                    className="rounded-2xl border border-stone-200 dark:border-stone-700 px-4 py-3 text-xs font-bold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
                  >
                    Slow (0.65×)
                  </button>
                </div>

                <div
                  className={`grid gap-3 ${
                    activeGameRound.roundData.options.length === 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {activeGameRound.roundData.options.map((opt, idx) => {
                    const isPicked = gamePickedIdx === idx;
                    const isCorrect = idx === activeGameRound.targetIdx;
                    let cls =
                      'border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 hover:border-[#1D4E89]';
                    if (gamePickedIdx !== null) {
                      if (isCorrect) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                      } else if (isPicked) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                      }
                    }
                    return (
                      <button
                        key={opt.word}
                        type="button"
                        disabled={gamePickedIdx !== null}
                        onClick={() => handleGamePick(idx)}
                        className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer ${cls}`}
                      >
                        <div className="font-display text-2xl font-bold">{opt.word}</div>
                        <div className="font-mono-ipa text-xs opacity-75 mt-0.5">
                          {opt.ipa}
                        </div>
                        <div className="text-xs font-medium mt-1 opacity-85">
                          {opt.meaning}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {gamePickedIdx !== null && (
                  <div className="rounded-2xl border border-stone-200 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="text-xs sm:text-sm text-stone-700 dark:text-stone-200">
                      <strong
                        className={
                          gamePickedIdx === activeGameRound.targetIdx
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }
                      >
                        {gamePickedIdx === activeGameRound.targetIdx
                          ? 'Správně! '
                          : `That was "${activeGameRound.roundData.options[activeGameRound.targetIdx].word}". `}
                      </strong>
                      {activeGameRound.roundData.note}
                    </div>
                    <button
                      type="button"
                      onClick={handleNextGameRound}
                      className="shrink-0 rounded-xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-5 py-2.5 text-xs font-bold cursor-pointer"
                    >
                      {gameIdx + 1 >= gameRounds.length ? 'Finish Session' : 'Next Round →'}
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
