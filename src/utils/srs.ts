import type { SRSCardState, SRSRating, UserProgress } from '../types';

const STORAGE_KEY = 'cesky-start-progress-v1';
const DAY_MS = 24 * 60 * 60 * 1000;

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getYesterdayKey(): string {
  const d = new Date(Date.now() - DAY_MS);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createInitialSRSCard(vocabId: string): SRSCardState {
  return {
    vocabId,
    interval: 0,
    easeFactor: 2.5,
    repetitions: 0,
    dueDate: Date.now(),
    lapses: 0,
  };
}

/**
 * SM-2 Spaced Repetition scheduler tuned for beginner language cards
 */
export function reviewSRSCard(
  card: SRSCardState,
  rating: SRSRating
): SRSCardState {
  const now = Date.now();
  let { interval, easeFactor, repetitions, lapses } = card;

  if (rating === 'again') {
    repetitions = 0;
    interval = 0;
    lapses += 1;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    return {
      ...card,
      interval,
      easeFactor,
      repetitions,
      lapses,
      lastReviewed: now,
      // Due again in 5 minutes for active re-testing
      dueDate: now + 5 * 60 * 1000,
    };
  }

  if (rating === 'hard') {
    if (repetitions === 0) {
      interval = 1;
    } else {
      interval = Math.max(1, Math.round(interval * 1.2));
    }
    repetitions += 1;
    easeFactor = Math.max(1.3, easeFactor - 0.14);
  } else if (rating === 'good') {
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 4;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  } else if (rating === 'easy') {
    if (repetitions === 0) {
      interval = 3;
    } else if (repetitions === 1) {
      interval = 7;
    } else {
      interval = Math.round(interval * easeFactor * 1.3);
    }
    repetitions += 1;
    easeFactor = Math.min(3.0, easeFactor + 0.15);
  }

  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    lapses,
    lastReviewed: now,
    dueDate: now + interval * DAY_MS,
  };
}

export function previewNextInterval(card: SRSCardState, rating: SRSRating): string {
  const next = reviewSRSCard(card, rating);
  if (rating === 'again') return '5m';
  if (next.interval <= 1) return '1d';
  return `${next.interval}d`;
}

export function getDefaultProgress(): UserProgress {
  return {
    xp: 0,
    streak: 0,
    lastStudyDate: null,
    dailyXp: 0,
    dailyGoalXp: 50,
    completedLessonIds: [],
    srsCards: {},
    customVocab: [],
    speechRate: 1,
    darkMode: false,
    soundEffects: true,
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const defaults = getDefaultProgress();
    const today = getTodayKey();
    const yesterday = getYesterdayKey();

    let streak = parsed.streak ?? 0;
    let dailyXp = parsed.dailyXp ?? 0;

    if (parsed.lastStudyDate !== today) {
      dailyXp = 0;
      if (parsed.lastStudyDate && parsed.lastStudyDate !== yesterday) {
        streak = 0;
      }
    }

    return {
      ...defaults,
      ...parsed,
      streak,
      dailyXp,
      srsCards: parsed.srsCards ?? {},
      customVocab: parsed.customVocab ?? [],
      completedLessonIds: parsed.completedLessonIds ?? [],
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

export function addXpAndTouchStreak(
  progress: UserProgress,
  xpAmount: number
): UserProgress {
  const today = getTodayKey();
  const yesterday = getYesterdayKey();
  let nextStreak = progress.streak;
  let nextDailyXp = progress.dailyXp;

  if (progress.lastStudyDate === today) {
    nextDailyXp += xpAmount;
  } else {
    nextDailyXp = xpAmount;
    if (progress.lastStudyDate === yesterday || progress.streak === 0) {
      nextStreak = progress.streak + 1;
    } else {
      nextStreak = 1;
    }
  }

  return {
    ...progress,
    xp: progress.xp + xpAmount,
    dailyXp: nextDailyXp,
    streak: nextStreak,
    lastStudyDate: today,
  };
}

export function normalizeCzechForComparison(input: string, ignoreDiacritics = false): string {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/[.,!?¿¡"'„“‚‘():;]/g, '')
    .replace(/\s+/g, ' ');
  if (!ignoreDiacritics) return cleaned;
  return cleaned.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Returns the distinct Czech accented characters expected in `target`
 * that were omitted (typed without diacritics) in `input`.
 */
export function findMissingDiacriticChars(input: string, target: string): string[] {
  const cleanTarget = target.trim().toLowerCase().replace(/[.,!?¿¡"'„“‚‘():;]/g, '');
  const cleanInput = input.trim().toLowerCase().replace(/[.,!?¿¡"'„“‚‘():;]/g, '');
  const missing = new Set<string>();
  const len = Math.min(cleanTarget.length, cleanInput.length);
  for (let i = 0; i < len; i++) {
    const tChar = cleanTarget[i];
    const uChar = cleanInput[i];
    const tBase = tChar.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (tChar !== tBase && tChar !== uChar) {
      missing.add(tChar);
    }
  }
  for (let i = len; i < cleanTarget.length; i++) {
    const tChar = cleanTarget[i];
    const tBase = tChar.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (tChar !== tBase) missing.add(tChar);
  }
  return Array.from(missing);
}
