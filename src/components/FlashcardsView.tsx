import { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Ban,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  FolderOpen,
  Layers,
  Play,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { VOCAB_LIST } from '../data/curriculum';
import type { Gender, SRSRating, UserProgress, VocabItem } from '../types';
import { normalizeCzechForComparison } from '../utils/srs';
import { AnkiStudySession } from './AnkiStudySession';
import { AudioButton } from './AudioButton';
import { DiacriticBar } from './DiacriticBar';
import { GenderBadge } from './GenderBadge';
import { ShadowControl } from './ShadowControl';
import { SyllableStress } from './SyllableStress';

interface FlashcardsViewProps {
  progress: UserProgress;
  nowMs: number;
  onRateCard: (vocabId: string, rating: SRSRating) => void;
  onAddToSrs: (vocabIds: string[]) => void;
  onRemoveFromSrs: (vocabId: string) => void;
  onToggleSuspend: (vocabId: string) => void;
  onAddCustomCard: (card: Omit<VocabItem, 'id' | 'unitId'>) => void;
}

type HubTab = 'collect' | 'decks';
type CollectionStatusFilter =
  | 'all'
  | 'collected'
  | 'uncollected'
  | 'due'
  | 'mature'
  | 'suspended';

interface AnkiDeckDef {
  id: string;
  name: string;
  czechTag: string;
  description: string;
  filter: (v: VocabItem) => boolean;
}

const ANKI_DECKS: AnkiDeckDef[] = [
  {
    id: 'deck-greetings',
    name: '01 · Greetings & Politeness',
    czechTag: 'Pozdravy',
    description: 'Essential hellos, polite/casual you, and rescue phrases.',
    filter: (v) => v.unitId === 'u0' || v.unitId === 'u1' || v.unitId === 'u2',
  },
  {
    id: 'deck-common',
    name: '02 · Most Common & Spoken Czech',
    czechTag: 'Nejčastější',
    description: 'High-frequency words and reactions like v pohodě, jasně, nevadí.',
    filter: (v) => Boolean(v.tags?.includes('common') || v.tags?.includes('expressions')),
  },
  {
    id: 'deck-food',
    name: '03 · Café, Beer & Dining',
    czechTag: 'Kavárna',
    description: 'Ordering food & drinks with gentle accusative forms.',
    filter: (v) => Boolean(v.tags?.includes('food')),
  },
  {
    id: 'deck-travel',
    name: '04 · Prague Travel & Numbers',
    czechTag: 'Město a čísla',
    description: 'Transit, directions, prices, and counting 0–1,000.',
    filter: (v) => Boolean(v.tags?.includes('travel') || v.tags?.includes('numbers')),
  },
  {
    id: 'deck-time-verbs',
    name: '05 · Time, Days & Core Verbs',
    czechTag: 'Čas a slovesa',
    description: 'Days of the week, today/tomorrow, present & past tense.',
    filter: (v) => Boolean(v.tags?.includes('time') || v.tags?.includes('verbs')),
  },
  {
    id: 'deck-romance',
    name: '06 · Romance, Compliments & Dates ❤️',
    czechTag: 'Romantika',
    description: 'Pet names, compliments, flirting, and deep affection.',
    filter: (v) => Boolean(v.tags?.includes('romance')),
  },
  {
    id: 'deck-a2',
    name: '07 · A2 Life: Family, Weather, Shopping, Health & Work',
    czechTag: 'Cesta k A2',
    description: 'Real-world A2 bridge topics & case/conjugation practice.',
    filter: (v) =>
      Boolean(
        v.tags?.some((t) =>
          ['family', 'weather', 'shopping', 'health', 'work', 'cases'].includes(t)
        )
      ),
  },
  {
    id: 'deck-sentences',
    name: '08 · Full Practice Sentences',
    czechTag: 'Celé věty',
    description: '95+ full Czech sentences built from every unit’s vocabulary.',
    filter: (v) => Boolean(v.tags?.includes('sentence')),
  },
  {
    id: 'deck-custom',
    name: '09 · My Custom Collected Cards',
    czechTag: 'Vlastní kartičky',
    description: 'Czech words and phrases you added yourself.',
    filter: (v) => v.unitId === 'custom',
  },
];

const TOPIC_FILTERS = [
  { id: 'all', label: 'All Topics' },
  { id: 'sentence', label: 'Sentences' },
  { id: 'custom', label: 'My Custom' },
  { id: 'common', label: 'Most Common' },
  { id: 'romance', label: 'Romance ❤️' },
  { id: 'expressions', label: 'Spoken Reactions' },
  { id: 'greetings', label: 'Greetings' },
  { id: 'food', label: 'Café & Food' },
  { id: 'travel', label: 'Travel' },
  { id: 'time', label: 'Time & Days' },
  { id: 'verbs', label: 'Verbs' },
  { id: 'cases', label: 'Cases' },
  { id: 'family', label: 'Family' },
  { id: 'weather', label: 'Weather' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'health', label: 'Health' },
  { id: 'work', label: 'Work' },
  { id: 'numbers', label: 'Numbers' },
];

export function FlashcardsView({
  progress,
  nowMs,
  onRateCard,
  onAddToSrs,
  onRemoveFromSrs,
  onToggleSuspend,
  onAddCustomCard,
}: FlashcardsViewProps) {
  const [hubTab, setHubTab] = useState<HubTab>('collect');
  const [statusFilter, setStatusFilter] = useState<CollectionStatusFilter>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hideMeanings, setHideMeanings] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [studyConfig, setStudyConfig] = useState<{
    title: string;
    items: VocabItem[];
  } | null>(null);

  // Custom Card Modal state
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCzech, setNewCzech] = useState('');
  const [newEnglish, setNewEnglish] = useState('');
  const [newPhonetic, setNewPhonetic] = useState('');
  const [newTip, setNewTip] = useState('');
  const [newGender, setNewGender] = useState<Gender>('none');
  const czechInputRef = useRef<HTMLInputElement | null>(null);

  const allCatalog: VocabItem[] = useMemo(
    () => [...(progress.customVocab ?? []), ...VOCAB_LIST],
    [progress.customVocab]
  );

  // Collection metrics (Anki style)
  const collectedIds = Object.keys(progress.srsCards).filter((id) =>
    allCatalog.some((v) => v.id === id)
  );
  const collectedCount = collectedIds.length;
  const newCount = collectedIds.filter((id) => {
    const c = progress.srsCards[id];
    return c && !c.suspended && c.repetitions === 0;
  }).length;
  const dueCount = collectedIds.filter((id) => {
    const c = progress.srsCards[id];
    return c && !c.suspended && c.dueDate <= nowMs;
  }).length;
  const matureCount = collectedIds.filter((id) => {
    const c = progress.srsCards[id];
    return c && !c.suspended && c.interval >= 4;
  }).length;
  const learningCount = Math.max(0, collectedCount - newCount - matureCount);

  // Weak words: most-lapsed SRS cards sorted by lapses descending
  const weakWords = useMemo(() => {
    return allCatalog
      .map((item) => ({ item, card: progress.srsCards[item.id] }))
      .filter(
        (entry): entry is { item: VocabItem; card: NonNullable<typeof entry.card> } =>
          Boolean(entry.card && !entry.card.suspended && entry.card.lapses > 0)
      )
      .sort((a, b) => b.card.lapses - a.card.lapses);
  }, [allCatalog, progress.srsCards]);

  const [showWeakPanel, setShowWeakPanel] = useState(false);

  const filteredCards = useMemo(() => {
    const q = normalizeCzechForComparison(searchQuery, true);
    return allCatalog.filter((item) => {
      const card = progress.srsCards[item.id];
      const isCollected = Boolean(card);
      const isSuspended = Boolean(card?.suspended);
      const isDue = Boolean(card && !isSuspended && card.dueDate <= nowMs);
      const isMature = Boolean(card && !isSuspended && card.interval >= 4);

      if (statusFilter === 'collected' && !isCollected) return false;
      if (statusFilter === 'uncollected' && isCollected) return false;
      if (statusFilter === 'due' && !isDue) return false;
      if (statusFilter === 'mature' && !isMature) return false;
      if (statusFilter === 'suspended' && !isSuspended) return false;

      if (topicFilter === 'custom' && item.unitId !== 'custom') return false;
      if (
        topicFilter !== 'all' &&
        topicFilter !== 'custom' &&
        !item.tags?.includes(topicFilter)
      ) {
        return false;
      }

      if (!q) return true;
      const cz = normalizeCzechForComparison(item.czech, true);
      const en = normalizeCzechForComparison(item.english, true);
      return cz.includes(q) || en.includes(q);
    });
  }, [allCatalog, progress.srsCards, nowMs, statusFilter, topicFilter, searchQuery]);

  const uncollectedInFilter = useMemo(
    () => filteredCards.filter((v) => !progress.srsCards[v.id]).map((v) => v.id),
    [filteredCards, progress.srsCards]
  );

  const insertCzechAtCursor = (ch: string) => {
    const input = czechInputRef.current;
    if (!input) {
      setNewCzech((prev) => prev + ch);
      return;
    }
    const start = input.selectionStart ?? newCzech.length;
    const end = input.selectionEnd ?? newCzech.length;
    const next = newCzech.slice(0, start) + ch + newCzech.slice(end);
    setNewCzech(next);
    requestAnimationFrame(() => {
      input.focus();
      const pos = start + ch.length;
      input.setSelectionRange(pos, pos);
    });
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCzech.trim() || !newEnglish.trim()) return;
    const cleanCz = newCzech.trim();
    onAddCustomCard({
      czech: cleanCz,
      english: newEnglish.trim(),
      syllables: cleanCz.split(/\s+/),
      phonetic: newPhonetic.trim() || cleanCz,
      ipa: '',
      gender: newGender,
      tip: newTip.trim() || undefined,
      tags: ['custom'],
    });
    setNewCzech('');
    setNewEnglish('');
    setNewPhonetic('');
    setNewTip('');
    setNewGender('none');
    setShowCreateModal(false);
  };

  const startStudyQueue = (title: string, candidateItems: VocabItem[]) => {
    const activeItems = candidateItems.filter((v) => {
      const c = progress.srsCards[v.id];
      return c && !c.suspended;
    });
    const dueFirst = [
      ...activeItems.filter((v) => progress.srsCards[v.id].dueDate <= nowMs),
      ...activeItems.filter((v) => progress.srsCards[v.id].dueDate > nowMs),
    ];
    setStudyConfig({
      title,
      items: dueFirst.length > 0 ? dueFirst : candidateItems,
    });
  };

  // Active Anki Review Session view
  if (studyConfig) {
    const refreshedItems = studyConfig.items.filter(
      (v) => !progress.srsCards[v.id]?.suspended
    );
    return (
      <AnkiStudySession
        deckTitle={studyConfig.title}
        items={refreshedItems}
        srsCards={progress.srsCards}
        speechRate={progress.speechRate}
        onRateCard={onRateCard}
        onToggleSuspend={onToggleSuspend}
        onExit={() => setStudyConfig(null)}
      />
    );
  }

  const collectedPct = Math.round((collectedCount / Math.max(1, allCatalog.length)) * 100);

  return (
    <div className="space-y-6">
      {/* Anki Collection Hero Header */}
      <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D4E89] dark:text-sky-400">
              <Layers className="w-3.5 h-3.5" />
              Anki-Inspired Collection & SRS Browser
            </span>
            <h1 className="font-display text-3xl font-bold text-stone-900 dark:text-stone-50">
              Kartičky · Card Collection ({collectedCount}/{allCatalog.length})
            </h1>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Browse all Czech cards, collect the decks or individual words you want to learn, create your own cards, and study on your schedule.
            </p>

            {/* Anki Stacked Collection Bar */}
            <div className="pt-2 space-y-1.5">
              <div className="h-3 w-full max-w-xl rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden flex">
                <div
                  className="bg-emerald-500 h-full transition-all"
                  style={{ width: `${(matureCount / Math.max(1, allCatalog.length)) * 100}%` }}
                  title={`Mature: ${matureCount}`}
                />
                <div
                  className="bg-amber-500 h-full transition-all"
                  style={{ width: `${(learningCount / Math.max(1, allCatalog.length)) * 100}%` }}
                  title={`Learning: ${learningCount}`}
                />
                <div
                  className="bg-sky-500 h-full transition-all"
                  style={{ width: `${(newCount / Math.max(1, allCatalog.length)) * 100}%` }}
                  title={`New: ${newCount}`}
                />
              </div>
              <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold">
                <span className="text-stone-500 dark:text-stone-400">
                  {collectedPct}% collected
                </span>
                <span className="text-sky-600 dark:text-sky-400">● New: {newCount}</span>
                <span className="text-amber-600 dark:text-amber-400">
                  ● Learning: {learningCount}
                </span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  ● Mature (4d+): {matureCount}
                </span>
                <span className="text-rose-600 dark:text-rose-400">● Due now: {dueCount}</span>
                <button
                  type="button"
                  onClick={() => setShowWeakPanel((s) => !s)}
                  className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
                >
                  <AlertTriangle className="w-3 h-3" />
                  Weak words ({weakWords.length})
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-1.5 rounded-2xl border border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 hover:border-[#1D4E89] px-4 py-2.5 text-sm font-bold text-stone-800 dark:text-stone-100 transition cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#C83E37]" />
              Add Custom Card
            </button>

            <button
              type="button"
              disabled={collectedCount === 0}
              onClick={() =>
                startStudyQueue(
                  dueCount > 0 ? 'All Due Cards' : 'Collected Cards Review',
                  allCatalog.filter((v) => Boolean(progress.srsCards[v.id]))
                )
              }
              className="inline-flex items-center gap-2 rounded-2xl bg-[#1D4E89] disabled:opacity-40 hover:bg-[#163d6b] text-white px-5 py-2.5 text-sm font-bold shadow-xs transition cursor-pointer disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4 fill-current" />
              {dueCount > 0 ? `Study Due (${dueCount})` : `Study Collected (${collectedCount})`}
            </button>
          </div>
        </div>

        {/* Weak Words Insights Panel */}
        {showWeakPanel && (
          <div className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-stone-900 dark:text-stone-50 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Weak Words (Most Lapsed SRS Cards)
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  Cards you marked “Again” most often—give them extra listening & shadowing!
                </p>
              </div>
              {weakWords.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    startStudyQueue(
                      'Weak Words Drill',
                      weakWords.map((w) => w.item)
                    )
                  }
                  className="rounded-xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-3.5 py-1.5 text-xs font-bold cursor-pointer"
                >
                  Study Weak Words ({weakWords.length})
                </button>
              )}
            </div>

            {weakWords.length === 0 ? (
              <div className="text-xs text-stone-500 dark:text-stone-400 italic">
                No lapsed cards yet—any card you rate “Again” during Anki study will appear here.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {weakWords.slice(0, 9).map(({ item, card }) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50/40 dark:bg-amber-950/20 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-sm text-stone-900 dark:text-stone-100">
                        {item.czech}
                      </strong>
                      <span className="rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 px-2 py-0.5 text-[10px] font-bold">
                        {card.lapses} lapse{card.lapses === 1 ? '' : 's'}
                      </span>
                    </div>
                    <div className="text-xs text-stone-600 dark:text-stone-300">
                      {item.english}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <AudioButton text={item.czech} rate={progress.speechRate} size="sm" />
                      <ShadowControl text={item.czech} rate={progress.speechRate} compact />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sub-navigation: Collect & Browse vs Anki Decks */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-stone-200/70 dark:bg-stone-800 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => setHubTab('collect')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              hubTab === 'collect'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 shadow-xs'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Collect & Browse ({allCatalog.length})
          </button>
          <button
            type="button"
            onClick={() => setHubTab('decks')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
              hubTab === 'decks'
                ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-50 shadow-xs'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            Anki Decks ({ANKI_DECKS.length})
          </button>
        </div>

        {hubTab === 'collect' && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHideMeanings((h) => !h)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                hideMeanings
                  ? 'border-[#C83E37] bg-[#C83E37]/10 text-[#C83E37] dark:text-rose-300'
                  : 'border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300'
              }`}
            >
              {hideMeanings ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              {hideMeanings ? 'Meanings Hidden (Tap card)' : 'Hide Meanings'}
            </button>

            {uncollectedInFilter.length > 0 && (
              <button
                type="button"
                onClick={() => onAddToSrs(uncollectedInFilter)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-3.5 py-2 text-xs font-bold shadow-xs transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Collect {uncollectedInFilter.length} Shown
              </button>
            )}
          </div>
        )}
      </div>

      {/* TAB 1: ANKI DECKS TABLE */}
      {hubTab === 'decks' && (
        <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden shadow-xs">
          <div className="hidden sm:grid grid-cols-12 gap-2 px-6 py-3 bg-[#FAF8F5] dark:bg-stone-800/70 border-b border-stone-200 dark:border-stone-800 text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
            <div className="col-span-5">Deck</div>
            <div className="col-span-1 text-center text-sky-600 dark:text-sky-400">New</div>
            <div className="col-span-1 text-center text-rose-600 dark:text-rose-400">Due</div>
            <div className="col-span-1 text-center text-emerald-600 dark:text-emerald-400">Mature</div>
            <div className="col-span-4 text-right">Actions</div>
          </div>

          <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {ANKI_DECKS.map((deck) => {
              const items = allCatalog.filter(deck.filter);
              const collected = items.filter((v) => Boolean(progress.srsCards[v.id]));
              const uncollectedIds = items
                .filter((v) => !progress.srsCards[v.id])
                .map((v) => v.id);
              const dNew = collected.filter(
                (v) => !progress.srsCards[v.id].suspended && progress.srsCards[v.id].repetitions === 0
              ).length;
              const dDue = collected.filter(
                (v) => !progress.srsCards[v.id].suspended && progress.srsCards[v.id].dueDate <= nowMs
              ).length;
              const dMature = collected.filter(
                (v) => !progress.srsCards[v.id].suspended && progress.srsCards[v.id].interval >= 4
              ).length;

              return (
                <div
                  key={deck.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-2 items-center px-5 sm:px-6 py-4 hover:bg-[#FAF8F5]/60 dark:hover:bg-stone-800/40 transition"
                >
                  <div className="sm:col-span-5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-900 dark:text-stone-50 text-sm">
                        {deck.name}
                      </span>
                      <span className="text-[11px] text-stone-400">
                        ({collected.length}/{items.length})
                      </span>
                    </div>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                      {deck.description}
                    </p>
                  </div>

                  <div className="flex sm:contents items-center gap-4 text-xs font-extrabold">
                    <div className="sm:col-span-1 sm:text-center text-sky-600 dark:text-sky-400">
                      <span className="sm:hidden font-normal text-stone-400 mr-1">New:</span>
                      {dNew}
                    </div>
                    <div className="sm:col-span-1 sm:text-center text-rose-600 dark:text-rose-400">
                      <span className="sm:hidden font-normal text-stone-400 mr-1">Due:</span>
                      {dDue}
                    </div>
                    <div className="sm:col-span-1 sm:text-center text-emerald-600 dark:text-emerald-400">
                      <span className="sm:hidden font-normal text-stone-400 mr-1">Mature:</span>
                      {dMature}
                    </div>
                  </div>

                  <div className="sm:col-span-4 flex flex-wrap items-center sm:justify-end gap-2">
                    {uncollectedIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onAddToSrs(uncollectedIds)}
                        className="rounded-xl border border-[#C83E37]/40 bg-[#C83E37]/8 hover:bg-[#C83E37] hover:text-white text-[#C83E37] dark:text-rose-300 px-3 py-1.5 text-xs font-bold transition cursor-pointer"
                      >
                        + Collect {uncollectedIds.length}
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={collected.length === 0}
                      onClick={() => startStudyQueue(deck.name, collected)}
                      className="rounded-xl bg-[#1D4E89] disabled:opacity-35 hover:bg-[#163d6b] text-white px-3.5 py-1.5 text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed"
                    >
                      Study
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: CARD COLLECTOR & BROWSER */}
      {hubTab === 'collect' && (
        <div className="space-y-4">
          {/* Search + Status Filters */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Czech or English across your collection..."
                className="w-full rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 pl-10 pr-4 py-2.5 text-sm text-stone-900 dark:text-stone-50 focus:outline-none focus:border-[#1D4E89]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'collected', label: 'Collected' },
                  { id: 'uncollected', label: 'Uncollected' },
                  { id: 'due', label: 'Due' },
                  { id: 'mature', label: 'Mature' },
                  { id: 'suspended', label: 'Suspended' },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStatusFilter(s.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold transition cursor-pointer ${
                    statusFilter === s.id
                      ? 'bg-[#1D4E89] text-white'
                      : 'bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-[#1D4E89]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Topic Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {TOPIC_FILTERS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTopicFilter(t.id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold border transition cursor-pointer ${
                  topicFilter === t.id
                    ? 'border-[#C83E37] bg-[#C83E37] text-white'
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 hover:border-[#1D4E89]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Collection Cards Grid */}
          {filteredCards.length === 0 ? (
            <div className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center text-sm text-stone-500">
              No flashcards match your current filter. Try clearing the search or switching status to <strong>All</strong>.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredCards.map((item) => {
                const card = progress.srsCards[item.id];
                const isCollected = Boolean(card);
                const isSuspended = Boolean(card?.suspended);
                const isRevealed = !hideMeanings || Boolean(revealedIds[item.id]);

                const ankiBadge = !card
                  ? { label: 'Uncollected', cls: 'bg-stone-100 dark:bg-stone-800 text-stone-500' }
                  : isSuspended
                    ? { label: 'Suspended', cls: 'bg-stone-200 dark:bg-stone-800 text-stone-500 line-through' }
                    : card.interval >= 4
                      ? {
                          label: `Mature · ${card.interval}d`,
                          cls: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300',
                        }
                      : card.repetitions === 0
                        ? { label: 'New', cls: 'bg-sky-500/12 text-sky-700 dark:text-sky-300' }
                        : {
                            label: `Learning · ${card.interval}d`,
                            cls: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
                          };

                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (hideMeanings) {
                        setRevealedIds((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }));
                      }
                    }}
                    className={`rounded-2xl border p-4 shadow-xs flex flex-col justify-between gap-3 transition ${
                      hideMeanings ? 'cursor-pointer' : ''
                    } ${
                      isCollected
                        ? 'border-[#1D4E89]/30 dark:border-sky-900/60 bg-white dark:bg-stone-900'
                        : 'border-stone-200 dark:border-stone-800 bg-[#FAF8F5]/70 dark:bg-stone-900/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${ankiBadge.cls}`}
                        >
                          {ankiBadge.label}
                        </span>
                        <GenderBadge gender={item.gender} />
                      </div>

                      <div className="mt-2.5">
                        <div className="font-display text-xl font-bold text-stone-900 dark:text-stone-50">
                          {item.czech}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                          <SyllableStress syllables={item.syllables} />
                          <span className="text-stone-400">·</span>
                          <span className="font-mono-ipa text-stone-500 dark:text-stone-400">
                            {item.phonetic}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 min-h-6">
                        {isRevealed ? (
                          <div className="text-sm font-semibold text-[#1D4E89] dark:text-sky-300">
                            {item.english}
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1 text-xs italic text-stone-400">
                            <Eye className="w-3.5 h-3.5" />
                            Tap card to reveal English
                          </div>
                        )}
                      </div>

                      {isRevealed && item.tip && (
                        <p className="mt-2 text-[11px] text-stone-500 dark:text-stone-400 line-clamp-2">
                          {item.tip}
                        </p>
                      )}
                    </div>

                    <div
                      className="pt-2.5 border-t border-stone-100 dark:border-stone-800 space-y-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <AudioButton text={item.czech} rate={progress.speechRate} size="sm" />

                        <div className="flex items-center gap-1.5">
                          {isCollected ? (
                            <>
                              <button
                                type="button"
                                onClick={() => onToggleSuspend(item.id)}
                                title={isSuspended ? 'Unsuspend card' : 'Suspend card'}
                                className={`rounded-lg border px-2 py-1 text-[11px] font-semibold transition cursor-pointer ${
                                  isSuspended
                                    ? 'border-amber-300 text-amber-700 bg-amber-50 dark:bg-amber-950/30'
                                    : 'border-stone-200 dark:border-stone-700 text-stone-400 hover:text-amber-600'
                                }`}
                              >
                                <Ban className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onRemoveFromSrs(item.id)}
                                title="Remove from collected deck"
                                className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/12 hover:bg-rose-500/15 text-emerald-700 hover:text-rose-700 dark:text-emerald-300 px-2.5 py-1 text-[11px] font-bold transition cursor-pointer"
                              >
                                <Check className="w-3 h-3" />
                                Collected
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onAddToSrs([item.id])}
                              className="inline-flex items-center gap-1 rounded-xl border border-[#1D4E89] text-[#1D4E89] dark:text-sky-300 hover:bg-[#1D4E89] hover:text-white px-2.5 py-1 text-[11px] font-bold transition cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              Collect
                            </button>
                          )}
                          {item.unitId === 'custom' && (
                            <button
                              type="button"
                              onClick={() => onRemoveFromSrs(item.id)}
                              title="Delete custom card"
                              className="rounded-lg p-1 text-stone-400 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                      <ShadowControl text={item.czech} rate={progress.speechRate} compact />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* CREATE CUSTOM ANKI CARD MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-50">
                Create Custom Anki Card
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-xl p-1.5 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustom} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-500 mb-1">
                  Czech Word or Phrase *
                </label>
                <input
                  ref={czechInputRef}
                  type="text"
                  required
                  value={newCzech}
                  onChange={(e) => setNewCzech(e.target.value)}
                  placeholder="e.g. Rád tě poznávám"
                  className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 px-3.5 py-2.5 text-sm font-semibold text-stone-900 dark:text-stone-50 focus:outline-none focus:border-[#1D4E89]"
                />
                <div className="mt-2">
                  <DiacriticBar compact onInsert={insertCzechAtCursor} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-500 mb-1">
                  English Meaning *
                </label>
                <input
                  type="text"
                  required
                  value={newEnglish}
                  onChange={(e) => setNewEnglish(e.target.value)}
                  placeholder="e.g. Nice to meet you"
                  className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 px-3.5 py-2.5 text-sm text-stone-900 dark:text-stone-50 focus:outline-none focus:border-[#1D4E89]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-500 mb-1">
                    Phonetic Hint (optional)
                  </label>
                  <input
                    type="text"
                    value={newPhonetic}
                    onChange={(e) => setNewPhonetic(e.target.value)}
                    placeholder="e.g. RAAT tye POZ-naa-vaam"
                    className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 px-3 py-2 text-xs text-stone-900 dark:text-stone-50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-stone-500 mb-1">
                    Gender
                  </label>
                  <select
                    value={newGender}
                    onChange={(e) => setNewGender(e.target.value as Gender)}
                    className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 px-3 py-2 text-xs text-stone-900 dark:text-stone-50"
                  >
                    <option value="none">None / Phrase</option>
                    <option value="m">ten (Masculine)</option>
                    <option value="f">ta (Feminine)</option>
                    <option value="n">to (Neuter)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-stone-500 mb-1">
                  Memory Note / Example (optional)
                </label>
                <input
                  type="text"
                  value={newTip}
                  onChange={(e) => setNewTip(e.target.value)}
                  placeholder="Where you heard it or how to remember it..."
                  className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-[#FAF8F5] dark:bg-stone-800 px-3 py-2 text-xs text-stone-900 dark:text-stone-50"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-xl border border-stone-200 dark:border-stone-700 px-4 py-2 text-xs font-bold text-stone-600 dark:text-stone-300 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#C83E37] hover:bg-[#ad322c] text-white px-5 py-2 text-xs font-bold cursor-pointer"
                >
                  Save & Collect Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
