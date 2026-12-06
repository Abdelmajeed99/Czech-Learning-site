export type Gender = 'm' | 'f' | 'n' | 'none';

export type NavTab =
  | 'path'
  | 'sounds'
  | 'flashcards'
  | 'common'
  | 'romantic'
  | 'practice'
  | 'grammar'
  | 'phrasebook';

export interface VocabItem {
  id: string;
  czech: string;
  english: string;
  /** Syllables with first syllable clearly marked, e.g. ["DO", "brý", "den"] */
  syllables: string[];
  /** Friendly English-like phonetic guide, e.g. "DOH-bree den" */
  phonetic: string;
  /** Accurate IPA */
  ipa: string;
  gender: Gender;
  /** Literal translation if helpful for beginners */
  literal?: string;
  /** Beginner tip or cultural nuance */
  tip?: string;
  /** Category / unit reference */
  unitId: string;
  /** Optional example sentence in Czech */
  exampleCz?: string;
  exampleEn?: string;
  /** Optional topic tags for Flashcard deck filtering */
  tags?: string[];
}

export type ExerciseType =
  | 'choice'
  | 'audio-choice'
  | 'tile-builder'
  | 'diacritic-type'
  | 'en-to-cz-type'
  | 'dictation'
  | 'cloze'
  | 'gender-sort';

export interface Exercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  /** Optional Czech text to display or speak */
  czechTarget?: string;
  /** Optional audio text to play automatically or via button */
  audioText?: string;
  /** Optional cloze sentence with _____ blank */
  clozeTemplate?: string;
  /** Optional English/infinitive hint for cloze or typing */
  hint?: string;
  options?: string[];
  /** For tile-builder: target tokens in correct order */
  targetTokens?: string[];
  /** Extra distractor tiles for tile-builder */
  distractorTokens?: string[];
  answer: string;
  explanation: string;
}

export interface ConceptSlide {
  badge: string;
  title: string;
  summary: string;
  bullets: {
    label: string;
    detail: string;
    exampleCz?: string;
    exampleEn?: string;
  }[];
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  xpReward: number;
  concept: ConceptSlide;
  vocabIds: string[];
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  czechTitle: string;
  description: string;
  cefr: 'A0' | 'A0+' | 'A1-' | 'A1' | 'A1+';
  accentColor: string;
  lessons: Lesson[];
}

export interface SRSCardState {
  vocabId: string;
  interval: number; // days
  easeFactor: number;
  repetitions: number;
  dueDate: number; // epoch ms
  lastReviewed?: number;
  lapses: number;
  suspended?: boolean;
}

export type SRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface UserProgress {
  xp: number;
  streak: number;
  lastStudyDate: string | null; // YYYY-MM-DD
  dailyXp: number;
  dailyGoalXp: number;
  completedLessonIds: string[];
  srsCards: Record<string, SRSCardState>;
  customVocab: VocabItem[];
  speechRate: 0.65 | 1;
  darkMode: boolean;
  soundEffects: boolean;
}

export interface AlphabetEntry {
  letter: string;
  name: string;
  ipa: string;
  approx: string;
  category: 'vowel-short' | 'vowel-long' | 'consonant-plain' | 'consonant-soft' | 'digraph';
  diacritic?: 'čárka' | 'háček' | 'kroužek';
  exampleCz: string;
  exampleEn: string;
  note: string;
}

export interface MinimalPair {
  id: string;
  shortWord: string;
  shortMeaning: string;
  shortIpa: string;
  longWord: string;
  longMeaning: string;
  longIpa: string;
  lessonNote: string;
}

export interface CommonWordEntry {
  rank: number;
  vocabId: string;
  czech: string;
  english: string;
  partOfSpeech:
    | 'Expression'
    | 'Verb'
    | 'Pronoun / Connector'
    | 'Adjective / Adverb'
    | 'Time'
    | 'Noun';
  phonetic: string;
  syllables: string[];
  exampleCz: string;
  exampleEn: string;
  note?: string;
}

export interface RomanticPhraseEntry {
  id: string;
  vocabId?: string;
  category:
    | 'Pet Names'
    | 'Compliments'
    | 'Flirting & Dates'
    | 'Deep Affection'
    | 'Texts & Goodnight';
  czech: string;
  /** Optional feminine/masculine variant if speaker or listener gender changes it */
  variantLabel?: string;
  variantCzech?: string;
  english: string;
  phonetic: string;
  literal?: string;
  culturalNote: string;
  intensity: 'sweet' | 'warm' | 'deep';
}
