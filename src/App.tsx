import { useEffect, useRef, useState } from 'react';
import {
  BookMarked,
  Compass,
  Download,
  Flame,
  GraduationCap,
  Heart,
  Layers,
  MessageCircle,
  Moon,
  RotateCcw,
  Snail,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { UNITS } from './data/curriculum';
import type { Lesson, NavTab, SRSRating, UserProgress, VocabItem } from './types';
import {
  addXpAndTouchStreak,
  createInitialSRSCard,
  getDefaultProgress,
  loadProgress,
  reviewSRSCard,
  saveProgress,
} from './utils/srs';
import {
  ensureCzechPiperReady,
  getVoiceStatus,
  initCzechVoiceEngine,
  loadCzechVoices,
  subscribeVoiceStatus,
  type VoiceStatus,
} from './utils/speech';
import { LearnPathView } from './components/LearnPathView';
import { LessonRunner } from './components/LessonRunner';
import { SoundLabView } from './components/SoundLabView';
import { FlashcardsView } from './components/FlashcardsView';
import { PracticeArenaView } from './components/PracticeArenaView';
import { GrammarGuideView } from './components/GrammarGuideView';
import { PhrasebookView } from './components/PhrasebookView';
import { CommonWordsView } from './components/CommonWordsView';
import { RomanticView } from './components/RomanticView';

const NAV_ITEMS: Array<{
  id: NavTab;
  label: string;
  mobileLabel: string;
  czech: string;
  icon: typeof GraduationCap;
}> = [
  { id: 'path', label: 'Learn Path', mobileLabel: 'Path', czech: 'Kurz', icon: GraduationCap },
  { id: 'sounds', label: 'Sound Lab', mobileLabel: 'Sounds', czech: 'Zvuky', icon: Compass },
  { id: 'flashcards', label: 'Flashcards', mobileLabel: 'Cards', czech: 'Kartičky', icon: Layers },
  { id: 'common', label: 'Common Words', mobileLabel: 'Common', czech: 'Nejčastější', icon: TrendingUp },
  { id: 'romantic', label: 'Romance', mobileLabel: 'Romance', czech: 'Romantika', icon: Heart },
  { id: 'practice', label: 'Practice', mobileLabel: 'Practice', czech: 'Cvičení', icon: Target },
  { id: 'grammar', label: 'Grammar', mobileLabel: 'Grammar', czech: 'Gramatika', icon: BookMarked },
  { id: 'phrasebook', label: 'Phrasebook', mobileLabel: 'Phrases', czech: 'Fráze', icon: MessageCircle },
];

export function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<NavTab>('path');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>(() => getVoiceStatus());
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [backupNotice, setBackupNotice] = useState<string | null>(null);
  const importFileRef = useRef<HTMLInputElement | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.darkMode]);

  // Persist progress changes
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Initialize Czech Neural Voice (Piper) + subscribe to status
  useEffect(() => {
    const unsub = subscribeVoiceStatus(setVoiceStatus);
    void initCzechVoiceEngine();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        loadCzechVoices();
      };
    }
    return unsub;
  }, []);

  // Scroll to top when switching tabs or entering/exiting a lesson
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab, activeLesson]);

  // Refresh due-card clock every 30s or when switching tabs
  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const dueCount = Object.values(progress.srsCards).filter(
    (c) => !c.suspended && c.dueDate <= nowMs
  ).length;

  const handleCompleteLesson = (lesson: Lesson) => {
    setNowMs(Date.now());
    setProgress((prev) => {
      const already = prev.completedLessonIds.includes(lesson.id);
      const earned = already ? Math.round(lesson.xpReward / 2) : lesson.xpReward;
      let next = addXpAndTouchStreak(prev, earned);

      const completedLessonIds = already
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lesson.id];

      const srsCards = { ...prev.srsCards };
      for (const vocabId of lesson.vocabIds) {
        if (!srsCards[vocabId]) {
          srsCards[vocabId] = createInitialSRSCard(vocabId);
        }
      }

      next = {
        ...next,
        completedLessonIds,
        srsCards,
      };
      return next;
    });
  };

  const handleRateCard = (vocabId: string, rating: SRSRating) => {
    setNowMs(Date.now());
    setProgress((prev) => {
      const current = prev.srsCards[vocabId] ?? createInitialSRSCard(vocabId);
      const updated = reviewSRSCard(current, rating);
      const withXp = addXpAndTouchStreak(prev, rating === 'again' ? 2 : 5);
      return {
        ...withXp,
        srsCards: {
          ...withXp.srsCards,
          [vocabId]: updated,
        },
      };
    });
  };

  const handleAddToSrs = (vocabIds: string[]) => {
    setNowMs(Date.now());
    setProgress((prev) => {
      const srsCards = { ...prev.srsCards };
      for (const id of vocabIds) {
        if (!srsCards[id]) {
          srsCards[id] = createInitialSRSCard(id);
        }
      }
      return { ...prev, srsCards };
    });
  };

  const handleRemoveFromSrs = (vocabId: string) => {
    setNowMs(Date.now());
    setProgress((prev) => {
      const srsCards = { ...prev.srsCards };
      delete srsCards[vocabId];
      const customVocab = (prev.customVocab ?? []).filter((v) => v.id !== vocabId);
      return { ...prev, srsCards, customVocab };
    });
  };

  const handleToggleSuspend = (vocabId: string) => {
    setNowMs(Date.now());
    setProgress((prev) => {
      const existing = prev.srsCards[vocabId];
      if (!existing) return prev;
      return {
        ...prev,
        srsCards: {
          ...prev.srsCards,
          [vocabId]: { ...existing, suspended: !existing.suspended },
        },
      };
    });
  };

  const handleAddCustomCard = (card: Omit<VocabItem, 'id' | 'unitId'>) => {
    setNowMs(Date.now());
    const id = `custom-${Date.now()}`;
    const item: VocabItem = { ...card, id, unitId: 'custom' };
    setProgress((prev) => ({
      ...prev,
      customVocab: [item, ...(prev.customVocab ?? [])],
      srsCards: {
        ...prev.srsCards,
        [id]: createInitialSRSCard(id),
      },
    }));
  };

  const handleAwardXp = (amount: number) => {
    setProgress((prev) => addXpAndTouchStreak(prev, amount));
  };

  const handleResetProgress = () => {
    if (
      window.confirm(
        'Reset all lessons, XP, streak, and SRS flashcard progress?'
      )
    ) {
      setProgress((prev) => ({
        ...getDefaultProgress(),
        darkMode: prev.darkMode,
      }));
      setActiveLesson(null);
      setActiveTab('path');
    }
  };

  const handleExportProgress = () => {
    const json = JSON.stringify(progress, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `cesky-start-progress-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice('Exported progress backup JSON.');
  };

  const handleImportProgress = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<UserProgress>;
      if (typeof parsed !== 'object' || parsed === null || !('srsCards' in parsed)) {
        setBackupNotice('Invalid backup file format.');
        return;
      }
      const defaults = getDefaultProgress();
      setProgress({
        ...defaults,
        ...parsed,
        srsCards: parsed.srsCards ?? {},
        customVocab: parsed.customVocab ?? [],
        completedLessonIds: parsed.completedLessonIds ?? [],
      });
      setNowMs(Date.now());
      setBackupNotice('Imported progress backup successfully!');
    } catch {
      setBackupNotice('Could not read backup JSON file.');
    }
  };

  const handleApplyPlacement = (unlockThroughUnitNumber: number) => {
    setNowMs(Date.now());
    setProgress((prev) => {
      const completedSet = new Set(prev.completedLessonIds);
      const srsCards = { ...prev.srsCards };
      for (const unit of UNITS) {
        if (unit.number <= unlockThroughUnitNumber) {
          for (const lesson of unit.lessons) {
            completedSet.add(lesson.id);
            for (const vid of lesson.vocabIds) {
              if (!srsCards[vid]) {
                srsCards[vid] = createInitialSRSCard(vid);
              }
            }
          }
        }
      }
      return {
        ...prev,
        completedLessonIds: Array.from(completedSet),
        srsCards,
      };
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-[#111318] text-stone-900 dark:text-stone-100">
      {/* TOP HEADER */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 dark:border-stone-800 bg-[#FAF8F5]/90 dark:bg-[#111318]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setActiveLesson(null);
              setActiveTab('path');
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            {/* Czech Flag Inspired Geometric Mark */}
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700 shadow-xs shrink-0 relative bg-white">
              <div className="h-1/2 w-full bg-white" />
              <div className="h-1/2 w-full bg-[#C83E37]" />
              <div
                className="absolute inset-y-0 left-0 w-1/2 bg-[#1D4E89]"
                style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}
              />
            </div>
            <div>
              <div className="font-display font-bold text-lg leading-none text-stone-900 dark:text-stone-50">
                ČeskyStart
              </div>
              <div className="text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                Czech from Level 0
              </div>
            </div>
          </button>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Streak & XP */}
            <div className="hidden sm:flex items-center gap-3 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-3.5 py-1.5 text-xs font-bold">
              <span className="inline-flex items-center gap-1 text-[#C83E37] dark:text-rose-400">
                <Flame className="w-3.5 h-3.5" />
                {progress.streak}d
              </span>
              <span className="text-stone-300 dark:text-stone-700">|</span>
              <span className="inline-flex items-center gap-1 text-[#D97706]">
                <Sparkles className="w-3.5 h-3.5" />
                {progress.xp} XP
              </span>
            </div>

            {/* Czech Voice Status Pill */}
            <button
              type="button"
              onClick={() => void ensureCzechPiperReady()}
              title={voiceStatus.label}
              className={`hidden md:inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                voiceStatus.state === 'ready'
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                  : voiceStatus.state === 'downloading'
                    ? 'border-sky-300 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 text-[#1D4E89] dark:text-sky-300'
                    : voiceStatus.state === 'error'
                      ? 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                      : 'border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 hover:bg-amber-100'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  voiceStatus.state === 'ready'
                    ? 'bg-emerald-500'
                    : voiceStatus.state === 'downloading'
                      ? 'bg-sky-500 animate-pulse'
                      : voiceStatus.state === 'error'
                        ? 'bg-rose-500'
                        : 'bg-amber-500'
                }`}
              />
              <span className="max-w-44 truncate">
                {voiceStatus.state === 'ready'
                  ? 'Czech Voice: Jirka'
                  : voiceStatus.state === 'downloading'
                    ? voiceStatus.label
                    : voiceStatus.state === 'error'
                      ? voiceStatus.label
                      : 'Load Czech Voice'}
              </span>
            </button>

            {/* Speed Toggle */}
            <button
              type="button"
              onClick={() =>
                setProgress((p) => ({
                  ...p,
                  speechRate: p.speechRate === 1 ? 0.65 : 1,
                }))
              }
              title="Toggle default Czech audio speed"
              className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                progress.speechRate === 0.65
                  ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                  : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300'
              }`}
            >
              <Snail className="w-3.5 h-3.5" />
              <span>{progress.speechRate === 0.65 ? '0.65×' : '1.0×'}</span>
            </button>

            {/* Sound Effects Toggle */}
            <button
              type="button"
              onClick={() =>
                setProgress((p) => ({ ...p, soundEffects: !p.soundEffects }))
              }
              title={progress.soundEffects ? 'Mute UI chimes' : 'Enable UI chimes'}
              className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-2 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition cursor-pointer"
            >
              {progress.soundEffects ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4 text-stone-400" />
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={() =>
                setProgress((p) => ({ ...p, darkMode: !p.darkMode }))
              }
              title="Toggle theme"
              className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-2 text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition cursor-pointer"
            >
              {progress.darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Live Voice Download / Error Toast */}
      {(voiceStatus.state === 'downloading' || voiceStatus.state === 'error') && (
        <div
          className={`border-b px-4 py-2 text-xs font-semibold text-center ${
            voiceStatus.state === 'error'
              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              : 'bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800 text-[#1D4E89] dark:text-sky-200'
          }`}
        >
          {voiceStatus.label}
        </div>
      )}

      {/* BODY LAYOUT */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* Desktop Sidebar */}
        {!activeLesson && (
          <aside className="hidden lg:flex flex-col justify-between w-68 shrink-0 border-r border-stone-200/80 dark:border-stone-800/80 px-4 py-6">
            <nav className="space-y-1.5 sticky top-22">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-[#1D4E89] text-white shadow-xs'
                        : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/60 dark:hover:bg-stone-800/70'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </span>
                    {item.id === 'flashcards' && dueCount > 0 ? (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-[#C83E37] text-white'
                        }`}
                      >
                        {dueCount}
                      </span>
                    ) : (
                      <span
                        className={`text-[11px] ${
                          active ? 'text-sky-200' : 'text-stone-400'
                        }`}
                      >
                        {item.czech}
                      </span>
                    )}
                  </button>
                );
              })}

              <div className="pt-6 mt-6 border-t border-stone-200/80 dark:border-stone-800 space-y-3 px-1">
                <div className="text-[11px] leading-relaxed text-stone-500 dark:text-stone-400 space-y-1.5">
                  <div>
                    <span
                      className={`inline-block w-2 h-2 rounded-full mr-1.5 ${
                        voiceStatus.state === 'ready'
                          ? 'bg-emerald-500'
                          : voiceStatus.state === 'downloading'
                            ? 'bg-sky-500 animate-pulse'
                            : 'bg-amber-500'
                      }`}
                    />
                    {voiceStatus.label}
                  </div>
                  {voiceStatus.state === 'needs-download' && (
                    <button
                      type="button"
                      onClick={() => void ensureCzechPiperReady()}
                      className="text-[#1D4E89] dark:text-sky-400 font-bold hover:underline cursor-pointer"
                    >
                      Pre-download native Czech voice →
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleExportProgress}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-200 dark:border-stone-700 px-2.5 py-1 text-[11px] font-semibold text-stone-600 dark:text-stone-300 hover:border-[#1D4E89] cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    Export JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => importFileRef.current?.click()}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-200 dark:border-stone-700 px-2.5 py-1 text-[11px] font-semibold text-stone-600 dark:text-stone-300 hover:border-[#1D4E89] cursor-pointer"
                  >
                    <Upload className="w-3 h-3" />
                    Import JSON
                  </button>
                  <input
                    ref={importFileRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportProgress}
                    className="hidden"
                  />
                </div>
                {backupNotice && (
                  <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {backupNotice}
                  </div>
                )}

                {progress.xp > 0 && (
                  <button
                    type="button"
                    onClick={handleResetProgress}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-stone-400 hover:text-rose-600 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset Progress
                  </button>
                )}
              </div>
            </nav>
          </aside>
        )}

        {/* Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10 min-w-0">
          {activeLesson ? (
            <LessonRunner
              lesson={activeLesson}
              speechRate={progress.speechRate}
              soundEffects={progress.soundEffects}
              isAlreadyCompleted={progress.completedLessonIds.includes(
                activeLesson.id
              )}
              onComplete={(lesson) => handleCompleteLesson(lesson)}
              onExit={() => setActiveLesson(null)}
            />
          ) : (
            <>
              {activeTab === 'path' && (
                <LearnPathView
                  progress={progress}
                  nowMs={nowMs}
                  onStartLesson={(lesson) => setActiveLesson(lesson)}
                  onNavigate={(tab) => {
                    setNowMs(Date.now());
                    setActiveTab(tab);
                  }}
                  onAddToSrs={handleAddToSrs}
                  onApplyPlacement={handleApplyPlacement}
                />
              )}
              {activeTab === 'sounds' && (
                <SoundLabView
                  speechRate={progress.speechRate}
                  soundEffects={progress.soundEffects}
                />
              )}
              {activeTab === 'flashcards' && (
                <FlashcardsView
                  progress={progress}
                  nowMs={nowMs}
                  onRateCard={handleRateCard}
                  onAddToSrs={handleAddToSrs}
                  onRemoveFromSrs={handleRemoveFromSrs}
                  onToggleSuspend={handleToggleSuspend}
                  onAddCustomCard={handleAddCustomCard}
                />
              )}
              {activeTab === 'common' && (
                <CommonWordsView
                  speechRate={progress.speechRate}
                  srsCards={progress.srsCards}
                  onAddToSrs={handleAddToSrs}
                />
              )}
              {activeTab === 'romantic' && (
                <RomanticView
                  speechRate={progress.speechRate}
                  soundEffects={progress.soundEffects}
                  srsCards={progress.srsCards}
                  onAddToSrs={handleAddToSrs}
                  onStartLesson={(lesson) => setActiveLesson(lesson)}
                />
              )}
              {activeTab === 'practice' && (
                <PracticeArenaView
                  speechRate={progress.speechRate}
                  soundEffects={progress.soundEffects}
                  completedLessonIds={progress.completedLessonIds}
                  onAwardXp={handleAwardXp}
                />
              )}
              {activeTab === 'grammar' && (
                <GrammarGuideView speechRate={progress.speechRate} />
              )}
              {activeTab === 'phrasebook' && (
                <PhrasebookView speechRate={progress.speechRate} />
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      {!activeLesson && (
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-stone-200 dark:border-stone-800 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md px-1.5 py-1.5 flex items-center gap-0.5 overflow-x-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`relative min-w-[58px] shrink-0 flex flex-col items-center gap-0.5 rounded-xl px-1.5 py-1.5 text-[10px] font-bold transition cursor-pointer ${
                  active
                    ? 'text-[#C83E37] dark:text-rose-400 bg-[#C83E37]/8 dark:bg-rose-950/30'
                    : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap">{item.mobileLabel}</span>
                {item.id === 'flashcards' && dueCount > 0 && (
                  <span className="absolute -top-0.5 right-1.5 w-4 h-4 rounded-full bg-[#C83E37] text-white text-[9px] flex items-center justify-center">
                    {dueCount > 9 ? '9+' : dueCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}

export default App;
