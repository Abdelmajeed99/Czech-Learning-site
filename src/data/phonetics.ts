import type { AlphabetEntry, MinimalPair } from '../types';

export const CZECH_DIACRITICS_LOWER = [
  'á',
  'č',
  'ď',
  'é',
  'ě',
  'í',
  'ň',
  'ó',
  'ř',
  'š',
  'ť',
  'ú',
  'ů',
  'ý',
  'ž',
];

export const CZECH_DIACRITICS_UPPER = [
  'Á',
  'Č',
  'Ď',
  'É',
  'Ě',
  'Í',
  'Ň',
  'Ó',
  'Ř',
  'Š',
  'Ť',
  'Ú',
  'Ů',
  'Ý',
  'Ž',
];

export const GOLDEN_RULES = [
  {
    id: 'one-letter-one-sound',
    number: '01',
    title: 'One Letter = One Sound',
    czechTag: 'Čte se jak se píše',
    summary:
      'Czech has no silent letters and no unpredictable English vowel shifts. Once you know the 42 letters, you can read any Czech menu, street sign, or book aloud.',
    tip: 'Watch out for the one digraph: CH counts as a single letter (like "ch" in Scottish "loch").',
    examples: [
      { word: 'Praha', breakdown: 'PRA-ha', meaning: 'Prague (every letter spoken)' },
      { word: 'chléb', breakdown: 'KHLEEP', meaning: 'bread (final -b softens to -p)' },
    ],
  },
  {
    id: 'first-syllable-stress',
    number: '02',
    title: 'Stress Is Almost Always on Syllable #1 (Per Word Group)',
    czechTag: 'Přízvuk na první slabice',
    summary:
      'No matter how long a word is or where long accents (á, í, ú) appear, your voice almost always emphasizes the first syllable of each word group.',
    tip: 'Short prepositions (na, v, do, s, z) steal the stress and fuse onto the next word: "na zdraví" → NA-zdra-vee.',
    examples: [
      { word: 'kamarád', breakdown: 'KA-ma-raat', meaning: 'friend (stress KA, hold rá)' },
      { word: 'republika', breakdown: 'RE-pu-bli-ka', meaning: 'republic' },
    ],
  },
  {
    id: 'length-not-stress',
    number: '03',
    title: 'Long Marks Stretch Time, Not Stress',
    czechTag: 'Délka samohlásek',
    summary:
      'The čárka (´) and kroužek (˚) simply double the time you hold a vowel (~1.5–2× longer). Holding a vowel longer can completely change a word’s meaning!',
    tip: 'Don’t raise your pitch on á or í—just hold the vowel smoothly while keeping stress on syllable 1.',
    examples: [
      { word: 'byt vs. být', breakdown: 'bit vs. beet', meaning: 'apartment vs. to be' },
      { word: 'domu vs. domů', breakdown: 'DO-mu vs. DO-moo', meaning: 'of a house vs. homeward' },
    ],
  },
  {
    id: 'softening-magic',
    number: '04',
    title: 'The D-T-N Softening Secret',
    czechTag: 'Měkčení: di, ti, ni & ě',
    summary:
      'D, T, and N automatically soften into Ď, Ť, Ň whenever they are followed by "i", "í", or "ě". Think of adding a tiny "y" cushion after them (d-y, t-y, n-y).',
    tip: 'With "y" or "ý" (dy, ty, ny), they stay completely hard! That is why "ty" (you) sounds hard while "ticho" (quiet) sounds like "ťicho".',
    examples: [
      { word: 'děkuji', breakdown: 'DYE-ku-yi', meaning: 'thank you (dě = ď + e)' },
      { word: 'ticho', breakdown: 'TYI-kho', meaning: 'silence (ti = ť + i)' },
    ],
  },
];

export const CZECH_ALPHABET: AlphabetEntry[] = [
  { letter: 'A a', name: 'á', ipa: '[a]', approx: 'u in cup / short ah', category: 'vowel-short', exampleCz: 'ano', exampleEn: 'yes', note: 'Crisp, open short "ah".' },
  { letter: 'Á á', name: 'dlouhé á', ipa: '[aː]', approx: 'a in father (held)', category: 'vowel-long', diacritic: 'čárka', exampleCz: 'káva', exampleEn: 'coffee', note: 'Hold the "ah" sound twice as long.' },
  { letter: 'B b', name: 'bé', ipa: '[b]', approx: 'b in bed', category: 'consonant-plain', exampleCz: 'byt', exampleEn: 'apartment', note: 'Sounds like [p] at the very end of a word (chléb → khleep).' },
  { letter: 'C c', name: 'cé', ipa: '[t͡s]', approx: 'ts in cats', category: 'consonant-plain', exampleCz: 'cena', exampleEn: 'price', note: 'ALWAYS "ts" like in "pizza", never "k" or "s"!' },
  { letter: 'Č č', name: 'čé', ipa: '[t͡ʃ]', approx: 'ch in cheese', category: 'consonant-soft', diacritic: 'háček', exampleCz: 'čaj', exampleEn: 'tea', note: 'Háček turns "ts" into "ch".' },
  { letter: 'D d', name: 'dé', ipa: '[d]', approx: 'd in day', category: 'consonant-plain', exampleCz: 'den', exampleEn: 'day', note: 'Softens to [ɟ] before i, í, ě.' },
  { letter: 'Ď ď', name: 'ďé', ipa: '[ɟ]', approx: 'd in British "due"', category: 'consonant-soft', diacritic: 'háček', exampleCz: 'ďábel', exampleEn: 'devil', note: 'Press tongue blade against roof of mouth.' },
  { letter: 'E e', name: 'é', ipa: '[ɛ]', approx: 'e in bed', category: 'vowel-short', exampleCz: 'metro', exampleEn: 'metro', note: 'Short, open "eh".' },
  { letter: 'É é', name: 'dlouhé é', ipa: '[ɛː]', approx: 'ea in bear (held)', category: 'vowel-long', diacritic: 'čárka', exampleCz: 'léto', exampleEn: 'summer', note: 'Long "eh" sound.' },
  { letter: 'Ě ě', name: 'ije', ipa: '[jɛ]', approx: 'ye in yes / softens d,t,n', category: 'vowel-short', diacritic: 'háček', exampleCz: 'město', exampleEn: 'city', note: 'Never starts a word. Softens d/t/n; adds "y" after b/p/v/f; turns m+ě into "mňe".' },
  { letter: 'F f', name: 'ef', ipa: '[f]', approx: 'f in fun', category: 'consonant-plain', exampleCz: 'fajn', exampleEn: 'fine / cool', note: 'Same as English f.' },
  { letter: 'G g', name: 'gé', ipa: '[ɡ]', approx: 'g in go', category: 'consonant-plain', exampleCz: 'gól', exampleEn: 'goal', note: 'Always hard g, never like j.' },
  { letter: 'H h', name: 'há', ipa: '[ɦ]', approx: 'voiced h (ahead)', category: 'consonant-plain', exampleCz: 'hlad', exampleEn: 'hunger', note: 'Warmer/voiced h compared to English.' },
  { letter: 'Ch ch', name: 'chá', ipa: '[x]', approx: 'ch in loch / Bach', category: 'digraph', exampleCz: 'chléb', exampleEn: 'bread', note: 'One dictionary letter sitting right after H! Breath friction in throat.' },
  { letter: 'I i', name: 'měkké i', ipa: '[ɪ]', approx: 'i in sit', category: 'vowel-short', exampleCz: 'pivo', exampleEn: 'beer', note: 'Soft "i": sounds identical to "y", but softens d/t/n before it!' },
  { letter: 'Í í', name: 'dlouhé měkké í', ipa: '[iː]', approx: 'ee in see', category: 'vowel-long', diacritic: 'čárka', exampleCz: 'prosím', exampleEn: 'please', note: 'Long "ee" sound.' },
  { letter: 'J j', name: 'jé', ipa: '[j]', approx: 'y in yes', category: 'consonant-plain', exampleCz: 'já', exampleEn: 'I', note: 'ALWAYS pronounced like English "y", never English "j"!' },
  { letter: 'K k', name: 'ká', ipa: '[k]', approx: 'k in sky (no puff)', category: 'consonant-plain', exampleCz: 'káva', exampleEn: 'coffee', note: 'Unaspirated: less breath puff than English "k" in "key".' },
  { letter: 'L l', name: 'el', ipa: '[l]', approx: 'l in light', category: 'consonant-plain', exampleCz: 'léto', exampleEn: 'summer', note: 'Can even act as a syllable (vlk = wolf)!' },
  { letter: 'M m', name: 'em', ipa: '[m]', approx: 'm in map', category: 'consonant-plain', exampleCz: 'mapa', exampleEn: 'map', note: 'Same as English m.' },
  { letter: 'N n', name: 'en', ipa: '[n]', approx: 'n in no', category: 'consonant-plain', exampleCz: 'noc', exampleEn: 'night', note: 'Softens to ň before i, í, ě.' },
  { letter: 'Ň ň', name: 'eň', ipa: '[ɲ]', approx: 'ny in canyon / ñ', category: 'consonant-soft', diacritic: 'háček', exampleCz: 'kůň', exampleEn: 'horse', note: 'Like Spanish ñ or "ny" in canyon.' },
  { letter: 'O o', name: 'ó', ipa: '[o]', approx: 'o in port (short)', category: 'vowel-short', exampleCz: 'okno', exampleEn: 'window', note: 'Pure short "oh", never glides into "ow".' },
  { letter: 'Ó ó', name: 'dlouhé ó', ipa: '[oː]', approx: 'aw in law (held)', category: 'vowel-long', diacritic: 'čárka', exampleCz: 'tón', exampleEn: 'tone', note: 'Mostly in loanwords and exclamations (Ó!).' },
  { letter: 'P p', name: 'pé', ipa: '[p]', approx: 'p in spin (no puff)', category: 'consonant-plain', exampleCz: 'pivo', exampleEn: 'beer', note: 'Clean, unaspirated p.' },
  { letter: 'Q q', name: 'kvé', ipa: '[kv]', approx: 'kv', category: 'consonant-plain', exampleCz: 'quido', exampleEn: 'loanwords only', note: 'Only appears in foreign words.' },
  { letter: 'R r', name: 'er', ipa: '[r]', approx: 'rolled/tapped r', category: 'consonant-plain', exampleCz: 'ráno', exampleEn: 'morning', note: 'Light tongue-tip tap against the upper gum ridge.' },
  { letter: 'Ř ř', name: 'eř', ipa: '[r̝]', approx: 'rolled r + zh at once', category: 'consonant-soft', diacritic: 'háček', exampleCz: 'tři', exampleEn: 'three', note: 'Czech’s signature sound! Vibrate tongue tip while letting "zh/sh" friction buzz.' },
  { letter: 'S s', name: 'es', ipa: '[s]', approx: 's in sun', category: 'consonant-plain', exampleCz: 'sýr', exampleEn: 'cheese', note: 'Always crisp "s", never "z".' },
  { letter: 'Š š', name: 'eš', ipa: '[ʃ]', approx: 'sh in shoe', category: 'consonant-soft', diacritic: 'háček', exampleCz: 'škola', exampleEn: 'school', note: 'Clean "sh" sound.' },
  { letter: 'T t', name: 'té', ipa: '[t]', approx: 't in stop (no puff)', category: 'consonant-plain', exampleCz: 'tady', exampleEn: 'here', note: 'Softens to ť before i, í, ě.' },
  { letter: 'Ť ť', name: 'ťé', ipa: '[c]', approx: 't in British "tune"', category: 'consonant-soft', diacritic: 'háček', exampleCz: 'ať', exampleEn: 'let / may', note: 'Soft palatalized t.' },
  { letter: 'U u', name: 'u', ipa: '[u]', approx: 'oo in book', category: 'vowel-short', exampleCz: 'ulice', exampleEn: 'street', note: 'Short, rounded "oo".' },
  { letter: 'Ú ú', name: 'dlouhé ú', ipa: '[uː]', approx: 'oo in moon', category: 'vowel-long', diacritic: 'čárka', exampleCz: 'účet', exampleEn: 'bill / check', note: 'Used at the START of a word/root.' },
  { letter: 'Ů ů', name: 'u s kroužkem', ipa: '[uː]', approx: 'oo in moon', category: 'vowel-long', diacritic: 'kroužek', exampleCz: 'stůl', exampleEn: 'table', note: 'Sounds 100% identical to Ú, used in the MIDDLE or END of words!' },
  { letter: 'V v', name: 'vé', ipa: '[v]', approx: 'v in vine', category: 'consonant-plain', exampleCz: 'voda', exampleEn: 'water', note: 'Same as English v.' },
  { letter: 'W w', name: 'dvojité vé', ipa: '[v]', approx: 'v in vine', category: 'consonant-plain', exampleCz: 'web', exampleEn: 'web', note: 'Only in loanwords; pronounced like Czech v.' },
  { letter: 'X x', name: 'iks', ipa: '[ks]', approx: 'x in box', category: 'consonant-plain', exampleCz: 'taxi', exampleEn: 'taxi', note: 'Only in loanwords.' },
  { letter: 'Y y', name: 'tvrdé y', ipa: '[ɪ]', approx: 'i in sit', category: 'vowel-short', exampleCz: 'ty', exampleEn: 'you (informal)', note: 'Sounds identical to "i", but keeps d/t/n hard!' },
  { letter: 'Ý ý', name: 'dlouhé tvrdé ý', ipa: '[iː]', approx: 'ee in see', category: 'vowel-long', diacritic: 'čárka', exampleCz: 'dobrý', exampleEn: 'good', note: 'Sounds identical to "í"; common masculine adjective ending.' },
  { letter: 'Z z', name: 'zet', ipa: '[z]', approx: 'z in zoo', category: 'consonant-plain', exampleCz: 'zima', exampleEn: 'winter', note: 'Voiced z.' },
  { letter: 'Ž ž', name: 'žet', ipa: '[ʒ]', approx: 's in measure / zh', category: 'consonant-soft', diacritic: 'háček', exampleCz: 'žena', exampleEn: 'woman', note: 'Like the "s" in "treasure" or French "j".' },
];

export const MINIMAL_PAIRS: MinimalPair[] = [
  {
    id: 'byt-byyt',
    shortWord: 'byt',
    shortMeaning: 'apartment',
    shortIpa: '[bɪt]',
    longWord: 'být',
    longMeaning: 'to be',
    longIpa: '[biːt]',
    lessonNote: 'One of the most common pairs! Short y = apartment; long ý = to be.',
  },
  {
    id: 'pas-paas',
    shortWord: 'pas',
    shortMeaning: 'passport',
    shortIpa: '[pas]',
    longWord: 'pás',
    longMeaning: 'belt / zone',
    longIpa: '[paːs]',
    lessonNote: 'At the airport, you show your short "pas" (passport), not your "pás" (belt)!',
  },
  {
    id: 'dal-daal',
    shortWord: 'dal',
    shortMeaning: 'he gave',
    shortIpa: '[dal]',
    longWord: 'dál',
    longMeaning: 'further / onward',
    longIpa: '[daːl]',
    lessonNote: 'In "dál", hold the "a" twice as long.',
  },
  {
    id: 'rada-raada',
    shortWord: 'rada',
    shortMeaning: 'advice / council',
    shortIpa: '[ˈrada]',
    longWord: 'ráda',
    longMeaning: 'happy / glad (fem.)',
    longIpa: '[ˈraːda]',
    lessonNote: 'Both stress the first syllable RA, only vowel duration changes.',
  },
  {
    id: 'domu-domuu',
    shortWord: 'domu',
    shortMeaning: 'of the house',
    shortIpa: '[ˈdomu]',
    longWord: 'domů',
    longMeaning: 'homeward (going home)',
    longIpa: '[ˈdomuː]',
    lessonNote: '"Jdu domů" (I am going home) uses the long kroužek ů at the end.',
  },
  {
    id: 'pece-peece',
    shortWord: 'peče',
    shortMeaning: 'bakes',
    shortIpa: '[ˈpɛt͡ʃɛ]',
    longWord: 'péče',
    longMeaning: 'care',
    longIpa: '[ˈpɛːt͡ʃɛ]',
    lessonNote: 'Short e vs long é changes a verb into a noun.',
  },
];

export interface PronunciationContrastRound {
  id: string;
  category: 'Minimal Pair' | 'Ř vs R' | 'Č / Š / Ž' | 'CH vs H' | 'Long vs Short';
  prompt: string;
  options: { word: string; meaning: string; ipa: string }[];
  note: string;
}

export const PRONUNCIATION_GAME_POOL: PronunciationContrastRound[] = [
  {
    id: 'pg-pet-pit',
    category: 'Minimal Pair',
    prompt: 'Which word did you hear?',
    options: [
      { word: 'pět', meaning: 'five', ipa: '[pjɛt]' },
      { word: 'pít', meaning: 'to drink', ipa: '[piːt]' },
    ],
    note: '"pět" has a palatal y-glide (pyet), while "pít" has a long clean ee sound.',
  },
  {
    id: 'pg-kosa-koza',
    category: 'Minimal Pair',
    prompt: 'Voiceless [s] vs voiced [z] — which word did you hear?',
    options: [
      { word: 'kosa', meaning: 'scythe / blackbird (slang cold)', ipa: '[ˈkosa]' },
      { word: 'koza', meaning: 'goat', ipa: '[ˈkoza]' },
    ],
    note: 'Clean [s] in "kosa" vs buzzing voiced [z] in "koza".',
  },
  {
    id: 'pg-rad-rzad',
    category: 'Ř vs R',
    prompt: 'Plain rolled R vs Czech Ř — which word did you hear?',
    options: [
      { word: 'rád', meaning: 'glad / fond of', ipa: '[raːt]' },
      { word: 'řád', meaning: 'order / rule', ipa: '[r̝aːt]' },
    ],
    note: '"řád" adds simultaneous "zh" friction onto the rolled r.',
  },
  {
    id: 'pg-hory-hori',
    category: 'Ř vs R',
    prompt: 'R vs Ř — which word did you hear?',
    options: [
      { word: 'hory', meaning: 'mountains', ipa: '[ˈɦorɪ]' },
      { word: 'hoří', meaning: 'it is burning!', ipa: '[ˈɦor̝iː]' },
    ],
    note: '"hory" has plain r + short y; "hoří" has buzzing ř + long í.',
  },
  {
    id: 'pg-sit-zit',
    category: 'Č / Š / Ž',
    prompt: 'Voiceless Š [ʃ] vs voiced Ž [ʒ] — which word did you hear?',
    options: [
      { word: 'šít', meaning: 'to sew', ipa: '[ʃiːt]' },
      { word: 'žít', meaning: 'to live', ipa: '[ʒiːt]' },
    ],
    note: 'Whispered "sh" in "šít" vs voiced "zh" in "žít".',
  },
  {
    id: 'pg-cas-sal-zar',
    category: 'Č / Š / Ž',
    prompt: 'Which soft consonant did you hear?',
    options: [
      { word: 'čáp', meaning: 'stork', ipa: '[t͡ʃaːp]' },
      { word: 'šál', meaning: 'scarf', ipa: '[ʃaːl]' },
      { word: 'žár', meaning: 'intense heat', ipa: '[ʒaːr]' },
    ],
    note: 'Č = ch, Š = sh, Ž = zh (measure).',
  },
  {
    id: 'pg-hlad-chlad',
    category: 'CH vs H',
    prompt: 'Soft voiced H vs throaty CH — which word did you hear?',
    options: [
      { word: 'hlad', meaning: 'hunger', ipa: '[ɦlat]' },
      { word: 'chlad', meaning: 'cold / chill', ipa: '[xlat]' },
    ],
    note: '"hlad" uses a soft breathy h; "chlad" scrapes lightly in the throat like Scottish "loch".',
  },
  {
    id: 'pg-hod-chod',
    category: 'CH vs H',
    prompt: 'H vs CH — which word did you hear?',
    options: [
      { word: 'hod', meaning: 'throw', ipa: '[ɦot]' },
      { word: 'chod', meaning: 'gait / operation', ipa: '[xot]' },
    ],
    note: 'Feel the throat friction in "chod" vs smooth voiced breath in "hod".',
  },
  {
    id: 'pg-byt-byyt',
    category: 'Long vs Short',
    prompt: 'Short vs Long vowel — which word did you hear?',
    options: [
      { word: 'byt', meaning: 'apartment', ipa: '[bɪt]' },
      { word: 'být', meaning: 'to be', ipa: '[biːt]' },
    ],
    note: 'Short "byt" is quick; "být" holds the vowel twice as long.',
  },
  {
    id: 'pg-pas-paas',
    category: 'Long vs Short',
    prompt: 'Short vs Long vowel — which word did you hear?',
    options: [
      { word: 'pas', meaning: 'passport', ipa: '[pas]' },
      { word: 'pás', meaning: 'belt / zone', ipa: '[paːs]' },
    ],
    note: 'Hold the "a" in "pás" ~2× longer than in "pas".',
  },
  {
    id: 'pg-domu-domuu',
    category: 'Long vs Short',
    prompt: 'Short vs Long ending — which word did you hear?',
    options: [
      { word: 'domu', meaning: 'of the house', ipa: '[ˈdomu]' },
      { word: 'domů', meaning: 'homeward', ipa: '[ˈdomuː]' },
    ],
    note: 'Kroužek ů stretches the final "oo" sound in "domů".',
  },
  {
    id: 'pg-rada-raada',
    category: 'Long vs Short',
    prompt: 'Short vs Long A — which word did you hear?',
    options: [
      { word: 'rada', meaning: 'advice / council', ipa: '[ˈrada]' },
      { word: 'ráda', meaning: 'happy (fem.)', ipa: '[ˈraːda]' },
    ],
    note: 'First syllable stays stressed in both; only vowel length changes!',
  },
];

export const R_HACEK_STEPS = [
  {
    step: 1,
    title: 'Whisper "tř" or "při" first',
    detail:
      'Unvoiced ř (next to p, t, k like in "tři" = three) sounds like a crisp "t" followed immediately by a rolled "rsh" whisper. It is easier to feel the tongue position without vocal cord buzz!',
    practiceWord: 'tři',
    phonetic: 'trsh-i (3)',
  },
  {
    step: 2,
    title: 'Tap the ridge + hold "ž" (zh)',
    detail:
      'Put your tongue tip just behind your top front teeth (the alveolar ridge). Say a continuous "zh" (like the "s" in measure) while letting your tongue tip bounce/buzz against the ridge.',
    practiceWord: 'řeka',
    phonetic: 'rzh-e-ka (river)',
  },
  {
    step: 3,
    title: 'Avoid the "rzh" trap of two separate sounds',
    detail:
      'Native speakers pronounce the tap and the "zh" buzz at the exact same millisecond—not "r" then "zh". Try saying "dž-dž-dž" super fast until the tongue floats and buzzes!',
    practiceWord: 'dobře',
    phonetic: 'DOB-rzhe (well / okay)',
  },
  {
    step: 4,
    title: 'Don’t sweat perfection on Day 1',
    detail:
      'Even Czech children take until age 5–6 to master Ř! Locals understand you immediately even if your Ř sounds close to "rzh" or "rsh".',
    practiceWord: 'Dvořák',
    phonetic: 'DVO-rzhaak',
  },
];
