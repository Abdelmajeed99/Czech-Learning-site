import { BookOpen, CheckCircle2, Clock, Compass, Layers, Play, Sparkles } from 'lucide-react';
import { UNITS } from '../data/curriculum';
import type { Lesson, NavTab, UserProgress } from '../types';

interface LearnPathViewProps {
  progress: UserProgress;
  nowMs: number;
  onStartLesson: (lesson: Lesson) => void;
  onNavigate: (tab: NavTab) => void;
}

export function LearnPathView({
  progress,
  nowMs,
  onStartLesson,
  onNavigate,
}: LearnPathViewProps) {
  const totalLessons = UNITS.reduce((acc, u) => acc + u.lessons.length, 0);
  const completedCount = progress.completedLessonIds.length;
  const dueCardsCount = Object.values(progress.srsCards).filter(
    (c) => !c.suspended && c.dueDate <= nowMs
  ).length;

  // Find next recommended uncompleted lesson
  const nextLesson =
    UNITS.flatMap((u) => u.lessons).find(
      (l) => !progress.completedLessonIds.includes(l.id)
    ) ?? UNITS[0].lessons[0];

  return (
    <div className="space-y-6">
      {/* Level 0 Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-stone-200 dark:border-stone-800 bg-gradient-to-br from-[#FFFDF9] via-[#FAF4EC] to-[#F3EBE0] dark:from-stone-900 dark:via-stone-900 dark:to-stone-800/90 p-6 sm:p-8 shadow-sm">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#C83E37]/10 text-[#C83E37] dark:text-rose-400 px-3 py-1 text-xs font-bold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Built for Level 0 → A1
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-stone-50 mt-3 leading-tight">
              Vítejte! Start Czech with confidence.
            </h1>
            <p className="text-stone-600 dark:text-stone-300 mt-2.5 text-sm sm:text-base leading-relaxed">
              No confusing grammar walls on Day 1. Master how Czech sounds work, learn survival phrases you can use immediately, and lock every word into memory with Spaced Repetition.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartLesson(nextLesson)}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-5 py-3 text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                {completedCount === 0
                  ? 'Start Lesson 1: Cracking the Code'
                  : `Continue: ${nextLesson.title}`}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('sounds')}
                className="inline-flex items-center gap-2 rounded-2xl border border-stone-300 dark:border-stone-700 bg-white/80 dark:bg-stone-800 px-4 py-3 text-sm font-semibold text-stone-800 dark:text-stone-100 hover:bg-white dark:hover:bg-stone-700 transition cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#1D4E89] dark:text-sky-400" />
                Explore Czech Sounds First
              </button>
            </div>
          </div>

          {/* Quick Stats Card */}
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 lg:min-w-56">
            <div className="rounded-2xl bg-white/90 dark:bg-stone-800/90 border border-stone-200/80 dark:border-stone-700 p-3.5">
              <div className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                Course Progress
              </div>
              <div className="text-xl font-extrabold text-stone-900 dark:text-stone-50 mt-0.5">
                {completedCount}/{totalLessons}
              </div>
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                Lessons done
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('flashcards')}
              className="text-left rounded-2xl bg-white/90 dark:bg-stone-800/90 border border-stone-200/80 dark:border-stone-700 p-3.5 hover:border-[#1D4E89] transition cursor-pointer"
            >
              <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 flex items-center justify-between">
                <span>SRS Review</span>
                <Layers className="w-3.5 h-3.5 text-[#1D4E89] dark:text-sky-400" />
              </div>
              <div className="text-xl font-extrabold text-[#1D4E89] dark:text-sky-300 mt-0.5">
                {dueCardsCount} due
              </div>
              <div className="text-[11px] text-stone-500 dark:text-stone-400">
                {Object.keys(progress.srsCards).length} unlocked
              </div>
            </button>

            <div className="rounded-2xl bg-white/90 dark:bg-stone-800/90 border border-stone-200/80 dark:border-stone-700 p-3.5">
              <div className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                Daily Goal
              </div>
              <div className="text-xl font-extrabold text-[#D97706] mt-0.5">
                {progress.dailyXp}/{progress.dailyGoalXp}
              </div>
              <div className="h-1.5 w-full rounded-full bg-stone-200 dark:bg-stone-700 mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-[#D97706] rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, Math.round((progress.dailyXp / progress.dailyGoalXp) * 100))}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Units Roadmap */}
      <div className="space-y-5">
        {UNITS.map((unit) => {
          const unitDone = unit.lessons.filter((l) =>
            progress.completedLessonIds.includes(l.id)
          ).length;

          return (
            <section
              key={unit.id}
              className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 sm:p-6 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
                <div className="flex items-start gap-3.5">
                  <div
                    className="w-11 h-11 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs"
                    style={{ backgroundColor: unit.accentColor }}
                  >
                    U{unit.number}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-display text-xl font-bold text-stone-900 dark:text-stone-50">
                        {unit.title}
                      </h2>
                      <span className="rounded-full bg-stone-100 dark:bg-stone-800 px-2.5 py-0.5 text-[11px] font-bold text-stone-600 dark:text-stone-300">
                        {unit.cefr}
                      </span>
                      <span className="text-xs font-medium italic text-stone-400">
                        {unit.czechTitle}
                      </span>
                    </div>
                    <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
                      {unit.description}
                    </p>
                  </div>
                </div>

                <div className="text-xs font-semibold text-stone-500 dark:text-stone-400 shrink-0">
                  {unitDone}/{unit.lessons.length} completed
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {unit.lessons.map((lesson) => {
                  const done = progress.completedLessonIds.includes(lesson.id);
                  const isRecommended = lesson.id === nextLesson.id && !done;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onStartLesson(lesson)}
                      className={`group text-left rounded-2xl border p-4 transition cursor-pointer flex items-start justify-between gap-3 ${
                        done
                          ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 hover:border-emerald-400'
                          : isRecommended
                            ? 'border-[#C83E37] bg-[#C83E37]/[0.03] dark:bg-rose-950/20 ring-1 ring-[#C83E37]/20 hover:bg-[#C83E37]/[0.06]'
                            : 'border-stone-200 dark:border-stone-800 bg-[#FAF8F5]/60 dark:bg-stone-800/40 hover:border-[#1D4E89]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          {done ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <BookOpen className="w-4 h-4 text-[#1D4E89] dark:text-sky-400 shrink-0" />
                          )}
                          <span className="font-bold text-stone-900 dark:text-stone-100 text-sm sm:text-base group-hover:text-[#C83E37] dark:group-hover:text-rose-400 transition">
                            {lesson.title}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 dark:text-stone-400">
                          {lesson.subtitle}
                        </p>
                        <div className="flex items-center gap-3 pt-1 text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {lesson.estimatedMinutes} min
                          </span>
                          <span>•</span>
                          <span>{lesson.vocabIds.length} words</span>
                          <span>•</span>
                          <span className="text-[#D97706]">+{lesson.xpReward} XP</span>
                        </div>
                      </div>

                      <span
                        className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold ${
                          done
                            ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300'
                            : isRecommended
                              ? 'bg-[#C83E37] text-white'
                              : 'bg-stone-200/70 dark:bg-stone-700 text-stone-700 dark:text-stone-200'
                        }`}
                      >
                        {done ? 'Review' : isRecommended ? 'Start' : 'Open'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
