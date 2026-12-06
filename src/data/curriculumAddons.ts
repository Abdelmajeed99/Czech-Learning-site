import type { Exercise, Unit, VocabItem } from '../types';

export interface UnitStory {
  unitId: string;
  title: string;
  czechTitle: string;
  sentences: { cz: string; en: string }[];
}

export const EXTRA_VOCAB_LIST: VocabItem[] = [
  // Unit 12: Case Track Vocab
  { id: 'v-skola', czech: 'škola', english: 'school', syllables: ['ŠKO', 'la'], phonetic: 'SHKO-la', ipa: '[ˈʃkola]', gender: 'f', tip: 'Locative: ve škole (at school).', unitId: 'u12', tags: ['cases', 'common'] },
  { id: 'v-kavarna', czech: 'kavárna', english: 'café', syllables: ['KA', 'vár', 'na'], phonetic: 'KA-vaar-na', ipa: '[ˈkavaːrna]', gender: 'f', tip: 'Locative: v kavárně (in the café).', unitId: 'u12', tags: ['cases', 'food'] },
  { id: 'v-restaurace', czech: 'restaurace', english: 'restaurant', syllables: ['RES', 'tau', 'ra', 'ce'], phonetic: 'RES-tow-ra-tse', ipa: '[ˈrɛstau̯rat͡sɛ]', gender: 'f', tip: 'Locative: v restauraci (in the restaurant).', unitId: 'u12', tags: ['cases', 'food'] },
  { id: 'v-praha', czech: 'Praha', english: 'Prague', syllables: ['PRA', 'ha'], phonetic: 'PRA-ha', ipa: '[ˈpraɦa]', gender: 'f', tip: 'Locative: v Praze (h shifts to z before -e!).', unitId: 'u12', tags: ['cases', 'travel'] },

  // Unit 13: Conjugation Vocab
  { id: 'v-jit', czech: 'jít (jdu)', english: 'to go on foot (I go)', syllables: ['JÍT'], phonetic: 'yeet (du)', ipa: '[ˈjiːt]', gender: 'none', tip: 'jdu, jdeš, jde, jdeme, jdete, jdou.', unitId: 'u13', tags: ['verbs', 'common'] },
  { id: 'v-jdeme', czech: 'jdeme', english: 'we are going', syllables: ['JDE', 'me'], phonetic: 'de-me', ipa: '[ˈ(j)dɛmɛ]', gender: 'none', unitId: 'u13', tags: ['verbs'] },
  { id: 'v-chteji', czech: 'chtějí', english: 'they want', syllables: ['CHTĚ', 'jí'], phonetic: 'KHTYE-yee', ipa: '[ˈxcɛjiː]', gender: 'none', unitId: 'u13', tags: ['verbs'] },
  { id: 'v-maji', czech: 'mají', english: 'they have', syllables: ['MA', 'jí'], phonetic: 'MA-yee', ipa: '[ˈmajiː]', gender: 'none', unitId: 'u13', tags: ['verbs'] },

  // Unit 14: Family (Rodina) - A2
  { id: 'v-rodina', czech: 'rodina', english: 'family', syllables: ['RO', 'di', 'na'], phonetic: 'RO-dyi-na', ipa: '[ˈroɟɪna]', gender: 'f', unitId: 'u14', tags: ['family', 'common'] },
  { id: 'v-matka', czech: 'maminka / matka', english: 'mom / mother', syllables: ['MA', 'min', 'ka'], phonetic: 'MA-min-ka', ipa: '[ˈmamɪŋka]', gender: 'f', unitId: 'u14', tags: ['family'] },
  { id: 'v-tatinek', czech: 'tatínek / otec', english: 'dad / father', syllables: ['TA', 'tí', 'nek'], phonetic: 'TA-tyee-nek', ipa: '[ˈtaciːnɛk]', gender: 'm', unitId: 'u14', tags: ['family'] },
  { id: 'v-bratr', czech: 'bratr', english: 'brother', syllables: ['BRATR'], phonetic: 'bra-tr', ipa: '[ˈbratr̩]', gender: 'm', tip: 'Accusative (animate): Mám bratra.', unitId: 'u14', tags: ['family'] },
  { id: 'v-sestra', czech: 'sestra', english: 'sister', syllables: ['SES', 'tra'], phonetic: 'SES-tra', ipa: '[ˈsɛstra]', gender: 'f', tip: 'Accusative: Mám sestru.', unitId: 'u14', tags: ['family'] },
  { id: 'v-deti', czech: 'děti', english: 'children', syllables: ['DĚ', 'ti'], phonetic: 'DYE-tyi', ipa: '[ˈɟɛcɪ]', gender: 'none', tip: 'Both d and t soften before ě and i!', unitId: 'u14', tags: ['family'] },
  { id: 'v-manzel', czech: 'manžel / manželka', english: 'husband / wife', syllables: ['MAN', 'žel'], phonetic: 'MAN-zhel', ipa: '[ˈmanʒɛl]', gender: 'm', unitId: 'u14', tags: ['family'] },

  // Unit 15: Weather (Počasí) - A2
  { id: 'v-pocasi', czech: 'počasí', english: 'weather', syllables: ['PO', 'ča', 'sí'], phonetic: 'PO-cha-see', ipa: '[ˈpot͡ʃasiː]', gender: 'n', unitId: 'u15', tags: ['weather'] },
  { id: 'v-slunce', czech: 'slunce', english: 'sun', syllables: ['SLUN', 'ce'], phonetic: 'SLUN-tse', ipa: '[ˈslunt͡sɛ]', gender: 'n', unitId: 'u15', tags: ['weather'] },
  { id: 'v-prsi', czech: 'prší', english: 'it is raining', syllables: ['PR', 'ší'], phonetic: 'PR-shee', ipa: '[ˈpr̩ʃiː]', gender: 'none', unitId: 'u15', tags: ['weather'] },
  { id: 'v-snezi', czech: 'sněží', english: 'it is snowing', syllables: ['SNĚ', 'ží'], phonetic: 'SNYE-zhee', ipa: '[ˈsɲɛʒiː]', gender: 'none', unitId: 'u15', tags: ['weather'] },
  { id: 'v-teplo', czech: 'teplo', english: 'warm', syllables: ['TEP', 'lo'], phonetic: 'TEP-lo', ipa: '[ˈtɛplo]', gender: 'none', unitId: 'u15', tags: ['weather'] },
  { id: 'v-zima-weather', czech: 'zima / chladno', english: 'cold / winter / chilly', syllables: ['ZI', 'ma'], phonetic: 'ZI-ma', ipa: '[ˈzɪma]', gender: 'f', unitId: 'u15', tags: ['weather'] },
  { id: 'v-vitr', czech: 'vítr', english: 'wind', syllables: ['VÍ', 'tr'], phonetic: 'VEE-tr', ipa: '[ˈviːtr̩]', gender: 'm', unitId: 'u15', tags: ['weather'] },

  // Unit 16: Shopping (Nakupování) - A2
  { id: 'v-obchod', czech: 'obchod', english: 'shop / store', syllables: ['OB', 'chod'], phonetic: 'OP-khot', ipa: '[ˈopxot]', gender: 'm', unitId: 'u16', tags: ['shopping', 'travel'] },
  { id: 'v-sleva', czech: 'sleva', english: 'discount / sale', syllables: ['SLE', 'va'], phonetic: 'SLE-va', ipa: '[ˈslɛva]', gender: 'f', unitId: 'u16', tags: ['shopping'] },
  { id: 'v-drahy', czech: 'drahý', english: 'expensive', syllables: ['DRA', 'hý'], phonetic: 'DRA-hee', ipa: '[ˈdraɦiː]', gender: 'none', unitId: 'u16', tags: ['shopping'] },
  { id: 'v-levny', czech: 'levný', english: 'cheap / inexpensive', syllables: ['LEV', 'ný'], phonetic: 'LEV-nee', ipa: '[ˈlɛvniː]', gender: 'none', unitId: 'u16', tags: ['shopping'] },
  { id: 'v-velikost', czech: 'velikost', english: 'size', syllables: ['VE', 'li', 'kost'], phonetic: 'VE-li-kost', ipa: '[ˈvɛlɪkost]', gender: 'f', unitId: 'u16', tags: ['shopping'] },
  { id: 'v-taska', czech: 'taška', english: 'bag', syllables: ['TAŠ', 'ka'], phonetic: 'TASH-ka', ipa: '[ˈtaʃka]', gender: 'f', tip: 'Cashiers ask: "Chcete tašku?" (Do you want a bag?)', unitId: 'u16', tags: ['shopping'] },
  { id: 'v-uctenka', czech: 'účtenka', english: 'receipt', syllables: ['ÚČ', 'ten', 'ka'], phonetic: 'OOCH-ten-ka', ipa: '[ˈuːt͡ʃtɛŋka]', gender: 'f', unitId: 'u16', tags: ['shopping'] },

  // Unit 17: Health (Zdraví) - A2
  { id: 'v-zdravi', czech: 'zdraví', english: 'health', syllables: ['ZDRA', 'ví'], phonetic: 'ZDRA-vee', ipa: '[ˈzdraviː]', gender: 'n', unitId: 'u17', tags: ['health'] },
  { id: 'v-lekar', czech: 'lékař / doktor', english: 'doctor', syllables: ['LÉ', 'kař'], phonetic: 'LEH-karzh', ipa: '[ˈlɛːkar̝]', gender: 'm', unitId: 'u17', tags: ['health'] },
  { id: 'v-lekarna', czech: 'lékárna', english: 'pharmacy', syllables: ['LÉ', 'kár', 'na'], phonetic: 'LEH-kaar-na', ipa: '[ˈlɛːkaːrna]', gender: 'f', unitId: 'u17', tags: ['health'] },
  { id: 'v-boli-me', czech: 'bolí mě hlava', english: 'my head hurts', syllables: ['BO', 'lí', 'mě', 'HLA', 'va'], phonetic: 'BO-lee mnye HLA-va', ipa: '[ˈboliː mɲɛ ˈɦlava]', gender: 'none', unitId: 'u17', tags: ['health'] },
  { id: 'v-nemocny', czech: 'nemocný', english: 'sick / ill', syllables: ['NE', 'moc', 'ný'], phonetic: 'NE-mots-nee', ipa: '[ˈnɛmot͡sniː]', gender: 'none', unitId: 'u17', tags: ['health'] },
  { id: 'v-lek', czech: 'lék', english: 'medicine', syllables: ['LÉK'], phonetic: 'lehk', ipa: '[ˈlɛːk]', gender: 'm', unitId: 'u17', tags: ['health'] },

  // Unit 18: Work (Práce) - A2
  { id: 'v-kancelar', czech: 'kancelář', english: 'office', syllables: ['KAN', 'ce', 'lář'], phonetic: 'KAN-tse-laarzh', ipa: '[ˈkant͡sɛlaːr̝]', gender: 'f', unitId: 'u18', tags: ['work'] },
  { id: 'v-kolega', czech: 'kolega / kolegyně', english: 'colleague (m/f)', syllables: ['KO', 'le', 'ga'], phonetic: 'KO-le-ga', ipa: '[ˈkolɛɡa]', gender: 'm', unitId: 'u18', tags: ['work'] },
  { id: 'v-schuzka', czech: 'schůzka', english: 'meeting / appointment', syllables: ['SCHŮZ', 'ka'], phonetic: 'SKHOOZ-ka', ipa: '[ˈsxuːska]', gender: 'f', unitId: 'u18', tags: ['work'] },
  { id: 'v-pocitac', czech: 'počítač', english: 'computer', syllables: ['PO', 'čí', 'tač'], phonetic: 'PO-chee-tach', ipa: '[ˈpot͡ʃiːtat͡ʃ]', gender: 'm', unitId: 'u18', tags: ['work'] },
  { id: 'v-ukol', czech: 'úkol', english: 'task / assignment', syllables: ['Ú', 'kol'], phonetic: 'OO-kol', ipa: '[ˈuːkol]', gender: 'm', unitId: 'u18', tags: ['work'] },
  { id: 'v-dovolena', czech: 'dovolená', english: 'vacation / holiday', syllables: ['DO', 'vo', 'le', 'ná'], phonetic: 'DO-vo-le-naa', ipa: '[ˈdovolɛnaː]', gender: 'f', unitId: 'u18', tags: ['work', 'travel'] },
];

export const EXTRA_UNITS: Unit[] = [
  {
    id: 'u12',
    number: 12,
    title: 'Case Track: Accusative & Locative',
    czechTitle: 'Pády: Akuzativ a Lokál',
    description:
      'Practice fill-in-the-blank Czech case endings! Start with Accusative (direct objects) and move to Locative (locations with v, na, o).',
    cefr: 'A1',
    accentColor: '#9333EA',
    lessons: [
      {
        id: 'u12-l1',
        unitId: 'u12',
        title: 'Accusative Cloze Drills (4. pád)',
        subtitle: '9 fill-in-the-blank drills for direct objects',
        estimatedMinutes: 7,
        xpReward: 55,
        concept: {
          badge: 'Case Track · Step 1',
          title: 'Accusative: Direct Object Case',
          summary:
            'Use Accusative after action verbs like mít (to have), chtít (to want), dát si (to order), vidět (to see), and hledat (to look for).',
          bullets: [
            { label: 'Feminine -a → -u', detail: 'káva → kávu, voda → vodu, polévka → polévku, mapa → mapu, jízdenka → jízdenku' },
            { label: 'Masculine Animate → -a', detail: 'bratr → bratra, kamarád → kamaráda' },
            { label: 'Neuter & Masculine Objects → Unchanged', detail: 'pivo → pivo, město → město, chléb → chléb' },
          ],
        },
        vocabIds: ['v-kavu', 'v-vodu', 'v-polevku', 'v-pivo', 'v-chleb', 'v-jizdenka'],
        exercises: [
          { id: 'u12-l1-c1', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Dám si _____, prosím.', hint: 'káva (coffee)', answer: 'kávu', explanation: 'Feminine -a changes to -u in Accusative: kávu.' },
          { id: 'u12-l1-c2', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Chci jednu _____, prosím.', hint: 'voda (water)', answer: 'vodu', explanation: 'voda → vodu.' },
          { id: 'u12-l1-c3', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Dám si teplou _____.', hint: 'polévka (soup)', answer: 'polévku', explanation: 'polévka → polévku.' },
          { id: 'u12-l1-c4', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Hledám _____ Prahy.', hint: 'mapa (map)', answer: 'mapu', explanation: 'mapa → mapu.' },
          { id: 'u12-l1-c5', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Kupuji si _____ na tramvaj.', hint: 'jízdenka (ticket)', answer: 'jízdenku', explanation: 'jízdenka → jízdenku.' },
          { id: 'u12-l1-c6', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Dám si jedno české _____.', hint: 'pivo (beer)', answer: 'pivo', explanation: 'Neuter -o nouns stay unchanged: pivo.' },
          { id: 'u12-l1-c7', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Mám dobrého _____.', hint: 'kamarád (friend, masc. animate)', answer: 'kamaráda', explanation: 'Masculine living beings take -a: kamaráda.' },
          { id: 'u12-l1-c8', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Vidím svého _____ v kavárně.', hint: 'bratr (brother, masc. animate)', answer: 'bratra', explanation: 'bratr (animate) → bratra.' },
          { id: 'u12-l1-c9', type: 'cloze', prompt: 'Fill in the Accusative form:', clozeTemplate: 'Chci čerstvý _____ a sýr.', hint: 'chléb (bread, masc. inanimate)', answer: 'chléb', explanation: 'Masculine inanimate objects stay unchanged: chléb.' },
        ],
      },
      {
        id: 'u12-l2',
        unitId: 'u12',
        title: 'Locative Cloze Drills (6. pád)',
        subtitle: '9 fill-in-the-blank drills for locations (v, na, o)',
        estimatedMinutes: 7,
        xpReward: 60,
        concept: {
          badge: 'Case Track · Step 2',
          title: 'Locative: Where Something Is (v / na / o)',
          summary:
            'Locative NEVER appears without a preposition (v/ve = in, na = on/at, o = about/during). Most nouns take -e/-ě, -i, or -u.',
          bullets: [
            { label: '-e / -ě endings', detail: 'Praha → v Praze, kavárna → v kavárně, škola → ve škole, stůl → na stole, město → ve městě' },
            { label: '-i endings (soft nouns)', detail: 'restaurace → v restauraci, práce → v práci' },
            { label: '-u endings', detail: 'víkend → o víkendu' },
          ],
        },
        vocabIds: ['v-skola', 'v-kavarna', 'v-restaurace', 'v-praha'],
        exercises: [
          { id: 'u12-l2-c1', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'Bydlím v _____.', hint: 'Praha (Prague)', answer: 'Praze', explanation: 'h softens to z before -e: v Praze!' },
          { id: 'u12-l2-c2', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'Jsme v _____ a pijeme kávu.', hint: 'kavárna (café)', answer: 'kavárně', explanation: 'kavárna → v kavárně.' },
          { id: 'u12-l2-c3', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'Děti jsou ve _____.', hint: 'škola (school)', answer: 'škole', explanation: 'škola → ve škole.' },
          { id: 'u12-l2-c4', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'Káva je na _____.', hint: 'stůl (table)', answer: 'stole', explanation: 'stůl → na stole (ů shifts to o).' },
          { id: 'u12-l2-c5', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'Večeříme v _____.', hint: 'restaurace (restaurant)', answer: 'restauraci', explanation: 'Soft feminine -e changes to -i: v restauraci.' },
          { id: 'u12-l2-c6', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'Teď jsem v _____.', hint: 'práce (work)', answer: 'práci', explanation: 'práce → v práci.' },
          { id: 'u12-l2-c7', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'O _____ jedeme do Brna.', hint: 'víkend (weekend)', answer: 'víkendu', explanation: 'víkend → o víkendu.' },
          { id: 'u12-l2-c8', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'V _____ je hodně aut.', hint: 'město (city)', answer: 'městě', explanation: 'město → v městě / ve městě.' },
          { id: 'u12-l2-c9', type: 'cloze', prompt: 'Fill in the Locative form:', clozeTemplate: 'Sedím v _____ a čekám.', hint: 'auto (car)', answer: 'autě', explanation: 'auto → v autě.' },
        ],
      },
    ],
  },
  {
    id: 'u13',
    number: 13,
    title: 'Present-Tense Conjugation Drills',
    czechTitle: 'Časování sloves',
    description:
      'Master all present-tense forms of Czech’s top 5 verbs: být, mít, chtít, jít, and dělat.',
    cefr: 'A1',
    accentColor: '#0369A1',
    lessons: [
      {
        id: 'u13-l1',
        unitId: 'u13',
        title: 'Type the Right Form: být, mít, chtít, jít, dělat',
        subtitle: '10 conjugation cloze drills stored directly in SRS',
        estimatedMinutes: 7,
        xpReward: 60,
        concept: {
          badge: 'Verb Mastery',
          title: '5 Essential Verbs at a Glance',
          summary:
            'Match the verb ending to the subject (já, ty, on/ona, my, vy, oni). Notice "my" always ends in -me and "vy" always ends in -te!',
          bullets: [
            { label: 'být', detail: 'jsem, jsi, je, jsme, jste, jsou' },
            { label: 'mít / dělat', detail: 'mám, máš, má, máme, máte, mají • dělám, děláš, dělá, děláme, děláte, dělají' },
            { label: 'chtít / jít', detail: 'chci, chceš, chce, chceme, chcete, chtějí • jdu, jdeš, jde, jdeme, jdete, jdou' },
          ],
        },
        vocabIds: ['v-jit', 'v-jdeme', 'v-chteji', 'v-maji', 'v-jsem', 'v-chci', 'v-delat'],
        exercises: [
          { id: 'u13-l1-c1', type: 'cloze', prompt: 'Type the right form of být:', clozeTemplate: 'My _____ z Prahy.', hint: 'být (we)', answer: 'jsme', explanation: '(my) jsme = we are.' },
          { id: 'u13-l1-c2', type: 'cloze', prompt: 'Type the right form of být:', clozeTemplate: 'Oni _____ doma.', hint: 'být (they)', answer: 'jsou', explanation: '(oni) jsou = they are.' },
          { id: 'u13-l1-c3', type: 'cloze', prompt: 'Type the right form of mít:', clozeTemplate: 'Vy _____ hezký byt.', hint: 'mít (you, polite)', answer: 'máte', explanation: '(vy) máte = you have.' },
          { id: 'u13-l1-c4', type: 'cloze', prompt: 'Type the right form of mít:', clozeTemplate: 'Oni _____ dvě děti.', hint: 'mít (they)', answer: 'mají', explanation: '(oni) mají = they have.' },
          { id: 'u13-l1-c5', type: 'cloze', prompt: 'Type the right form of chtít:', clozeTemplate: 'Co _____ k pití?', hint: 'chtít (ty / you informal)', answer: 'chceš', explanation: '(ty) chceš = you want.' },
          { id: 'u13-l1-c6', type: 'cloze', prompt: 'Type the right form of chtít:', clozeTemplate: 'Oni _____ jít na večeři.', hint: 'chtít (they)', answer: 'chtějí', explanation: '(oni) chtějí = they want.' },
          { id: 'u13-l1-c7', type: 'cloze', prompt: 'Type the right form of jít:', clozeTemplate: 'My _____ teď domů.', hint: 'jít (we)', answer: 'jdeme', explanation: '(my) jdeme = we are going.' },
          { id: 'u13-l1-c8', type: 'cloze', prompt: 'Type the right form of jít:', clozeTemplate: 'Kam _____ dnes večer?', hint: 'jít (ty / you informal)', answer: 'jdeš', explanation: '(ty) jdeš = you are going.' },
          { id: 'u13-l1-c9', type: 'cloze', prompt: 'Type the right form of dělat:', clozeTemplate: 'Co _____ o víkendu?', hint: 'dělat (vy / you polite)', answer: 'děláte', explanation: '(vy) děláte = you do / are doing.' },
          { id: 'u13-l1-c10', type: 'cloze', prompt: 'Type the right form of dělat:', clozeTemplate: 'Já _____ úkol do práce.', hint: 'dělat (I)', answer: 'dělám', explanation: '(já) dělám = I do / am doing.' },
        ],
      },
    ],
  },
  {
    id: 'u14',
    number: 14,
    title: 'Family & Relationships (A2)',
    czechTitle: 'Rodina',
    description: 'Talk about parents, siblings, children, and partners—ending with a short Czech family story with audio.',
    cefr: 'A1+',
    accentColor: '#DB2777',
    lessons: [
      {
        id: 'u14-l1',
        unitId: 'u14',
        title: 'My Family (Moje rodina)',
        subtitle: 'Parents, siblings, children & spouse',
        estimatedMinutes: 6,
        xpReward: 55,
        concept: {
          badge: 'Toward A2 · Unit 14',
          title: 'Talking about family members',
          summary:
            'Use "Mám..." (I have) with family words. Remember feminine -a changes to -u (mám sestru) and living masculine nouns take -a (mám bratra).',
          bullets: [
            { label: 'Maminka a tatínek', detail: 'Warm everyday words for mom and dad.' },
            { label: 'Bratr a sestra', detail: 'Mám jednoho bratra a jednu sestru.' },
          ],
        },
        vocabIds: ['v-rodina', 'v-matka', 'v-tatinek', 'v-bratr', 'v-sestra', 'v-deti', 'v-manzel'],
        exercises: [
          { id: 'u14-l1-e1', type: 'choice', prompt: 'How do you say "I have a sister"?', options: ['Mám sestra.', 'Mám sestru.', 'Mám sestře.', 'Mám sestro.'], answer: 'Mám sestru.', explanation: 'sestra → sestru in Accusative!' },
          { id: 'u14-l1-e2', type: 'audio-choice', prompt: 'Listen and match the family member:', audioText: 'maminka', options: ['dad', 'mom', 'sister', 'children'], answer: 'mom', explanation: '"Maminka" = mom.' },
          { id: 'u14-l1-e3', type: 'tile-builder', prompt: 'Say: "My family lives in Prague."', targetTokens: ['Moje', 'rodina', 'bydlí', 'v', 'Praze.'], distractorTokens: ['bratr', 'na', 'Praha'], answer: 'Moje rodina bydlí v Praze.', explanation: '"Moje rodina" (my family) + "bydlí v Praze".' },
        ],
      },
    ],
  },
  {
    id: 'u15',
    number: 15,
    title: 'Weather & Seasons (A2)',
    czechTitle: 'Počasí',
    description: 'Chat naturally about sun, rain, snow, wind, and temperature—ending with a Czech weather story.',
    cefr: 'A1+',
    accentColor: '#0EA5E9',
    lessons: [
      {
        id: 'u15-l1',
        unitId: 'u15',
        title: 'How Is the Weather? (Jaké je počasí?)',
        subtitle: 'Sun, rain, snow, wind & warm/cold',
        estimatedMinutes: 5,
        xpReward: 50,
        concept: {
          badge: 'Toward A2 · Unit 15',
          title: 'Talking about weather without "it"',
          summary:
            'In Czech you don’t need "it is": just say "Prší" (It’s raining), "Sněží" (It’s snowing), "Je teplo" (It’s warm), or "Je zima" (It’s cold).',
          bullets: [
            { label: 'Prší / Sněží', detail: 'Notice syllabic r in "prší" (PR-shee).' },
            { label: 'Je teplo / Je zima', detail: 'Use "Je..." + weather word.' },
          ],
        },
        vocabIds: ['v-pocasi', 'v-slunce', 'v-prsi', 'v-snezi', 'v-teplo', 'v-zima-weather', 'v-vitr'],
        exercises: [
          { id: 'u15-l1-e1', type: 'choice', prompt: 'You look outside and see raindrops. What do you say?', options: ['Sněží.', 'Prší.', 'Svítí slunce.', 'Je teplo.'], answer: 'Prší.', explanation: '"Prší" = It is raining.' },
          { id: 'u15-l1-e2', type: 'audio-choice', prompt: 'Listen and match the weather:', audioText: 'sněží', options: ['it is raining', 'it is snowing', 'wind', 'sun'], answer: 'it is snowing', explanation: '"Sněží" = It is snowing.' },
        ],
      },
    ],
  },
  {
    id: 'u16',
    number: 16,
    title: 'Shopping & Discounts (A2)',
    czechTitle: 'Nakupování',
    description: 'Compare expensive vs. cheap, ask for sizes, get a bag & receipt—ending with a Prague shopping story.',
    cefr: 'A1+',
    accentColor: '#E11D48',
    lessons: [
      {
        id: 'u16-l1',
        unitId: 'u16',
        title: 'In the Shop (V obchodě)',
        subtitle: 'Prices, discounts, size, bag & receipt',
        estimatedMinutes: 6,
        xpReward: 55,
        concept: {
          badge: 'Toward A2 · Unit 16',
          title: 'Shopping essentials in Czechia',
          summary:
            'Look for signs saying "SLEVA" (Sale/Discount). At checkout, cashiers routinely ask: "Chcete tašku?" (Want a bag?) and "Účtenku?" (Receipt?).',
          bullets: [
            { label: 'Drahý vs. Levný', detail: 'Expensive vs. Cheap.' },
            { label: 'Taška & Účtenka', detail: 'Both end in -a, so after "Chcete..." they become "tašku" and "účtenku".' },
          ],
        },
        vocabIds: ['v-obchod', 'v-sleva', 'v-drahy', 'v-levny', 'v-velikost', 'v-taska', 'v-uctenka'],
        exercises: [
          { id: 'u16-l1-e1', type: 'choice', prompt: 'The cashier holds up a plastic/paper bag and asks "Chcete ___?"', options: ['taška', 'tašku', 'tašce', 'tašky'], answer: 'tašku', explanation: 'taška → tašku in Accusative!' },
          { id: 'u16-l1-e2', type: 'audio-choice', prompt: 'Listen and pick the word:', audioText: 'sleva', options: ['size', 'receipt', 'discount / sale', 'shop'], answer: 'discount / sale', explanation: '"Sleva" = discount / sale.' },
        ],
      },
    ],
  },
  {
    id: 'u17',
    number: 17,
    title: 'Health & Pharmacy (A2)',
    czechTitle: 'Zdraví a lékárna',
    description: 'Explain symptoms, find a doctor or pharmacy, and buy medicine—ending with a short health story.',
    cefr: 'A1+',
    accentColor: '#16A34A',
    lessons: [
      {
        id: 'u17-l1',
        unitId: 'u17',
        title: 'At the Doctor & Pharmacy',
        subtitle: 'Saying what hurts & asking for medicine',
        estimatedMinutes: 6,
        xpReward: 55,
        concept: {
          badge: 'Toward A2 · Unit 17',
          title: 'Saying "It hurts" (Bolí mě...)',
          summary:
            'To say any body part hurts, use "Bolí mě [part]": "Bolí mě hlava" (My head hurts), "Bolí mě v krku" (My throat hurts).',
          bullets: [
            { label: 'Lékárna & Lékař', detail: 'Pharmacy & Doctor—both share the root "lék" (medicine)!' },
            { label: 'Jsem nemocný / nemocná', detail: 'I am sick (male / female).' },
          ],
        },
        vocabIds: ['v-zdravi', 'v-lekar', 'v-lekarna', 'v-boli-me', 'v-nemocny', 'v-lek'],
        exercises: [
          { id: 'u17-l1-e1', type: 'choice', prompt: 'Where do you go to buy medicine (lék)?', options: ['kavárna', 'lékárna', 'kancelář', 'nádraží'], answer: 'lékárna', explanation: '"Lékárna" = pharmacy.' },
          { id: 'u17-l1-e2', type: 'audio-choice', prompt: 'Listen and match the phrase:', audioText: 'bolí mě hlava', options: ['I am at the doctor', 'I need a pharmacy', 'My head hurts', 'I am healthy'], answer: 'My head hurts', explanation: '"Bolí mě hlava" = My head hurts.' },
        ],
      },
    ],
  },
  {
    id: 'u18',
    number: 18,
    title: 'Work, Office & Meetings (A2)',
    czechTitle: 'Práce a kancelář',
    description: 'Talk about colleagues, meetings, computers, tasks, and vacation—ending with a workday short story.',
    cefr: 'A1+',
    accentColor: '#475569',
    lessons: [
      {
        id: 'u18-l1',
        unitId: 'u18',
        title: 'In the Office (V kanceláři)',
        subtitle: 'Colleagues, meetings, tasks & vacation',
        estimatedMinutes: 6,
        xpReward: 60,
        concept: {
          badge: 'Toward A2 · Unit 18',
          title: 'Workplace Czech basics',
          summary:
            'Many office words are familiar or intuitive: kolega (colleague), kancelář (office), počítač (computer, from "počítat" = to count!).',
          bullets: [
            { label: 'Mám schůzku', detail: 'I have a meeting (schůzka → schůzku in Accusative).' },
            { label: 'Dovolená', detail: 'Vacation / paid time off!' },
          ],
        },
        vocabIds: ['v-kancelar', 'v-kolega', 'v-schuzka', 'v-pocitac', 'v-ukol', 'v-dovolena'],
        exercises: [
          { id: 'u18-l1-e1', type: 'choice', prompt: 'How do you say "I have a meeting"?', options: ['Mám schůzka.', 'Mám schůzku.', 'Mám kancelář.', 'Jsem počítač.'], answer: 'Mám schůzku.', explanation: 'schůzka → schůzku in Accusative.' },
          { id: 'u18-l1-e2', type: 'audio-choice', prompt: 'Listen and pick the word:', audioText: 'počítač', options: ['office', 'meeting', 'computer', 'vacation'], answer: 'computer', explanation: '"Počítač" = computer.' },
        ],
      },
    ],
  },
];

export const UNIT_STORIES: Record<string, UnitStory> = {
  u14: {
    unitId: 'u14',
    title: 'Story: A Weekend with My Family',
    czechTitle: 'Víkend s rodinou',
    sentences: [
      { cz: 'Moje rodina bydlí v malém domě blízko Prahy.', en: 'My family lives in a small house near Prague.' },
      { cz: 'Moje maminka pracuje ve škole a tatínek pracuje v kanceláři.', en: 'My mom works at a school and my dad works in an office.' },
      { cz: 'Mám jednoho bratra a jednu sestru.', en: 'I have one brother and one sister.' },
      { cz: 'V sobotu jsme všichni spolu doma.', en: 'On Saturday we are all together at home.' },
      { cz: 'Tatínek dělá dobrou kávu a maminka vaří oběd.', en: 'Dad makes good coffee and mom cooks lunch.' },
      { cz: 'Večer se díváme na film a je to v pohodě.', en: 'In the evening we watch a movie and it is chill.' },
    ],
  },
  u15: {
    unitId: 'u15',
    title: 'Story: Four Seasons in Prague',
    czechTitle: 'Počasí v Praze',
    sentences: [
      { cz: 'Dnes je v Praze krásné počasí.', en: 'Today the weather in Prague is beautiful.' },
      { cz: 'Svítí slunce a je příjemně teplo.', en: 'The sun is shining and it is pleasantly warm.' },
      { cz: 'Včera ale bohužel pršelo a foukal vítr.', en: 'Yesterday, however, it unfortunately rained and the wind blew.' },
      { cz: 'V zimě tady často sněží a je velká zima.', en: 'In winter it often snows here and it is very cold.' },
      { cz: 'Když prší, rád sedím v teplé kavárně.', en: 'When it rains, I like sitting in a warm café.' },
      { cz: 'Zítra má být zase hezky, takže půjdeme ven.', en: 'Tomorrow it should be nice again, so we’ll go outside.' },
    ],
  },
  u16: {
    unitId: 'u16',
    title: 'Story: Finding a Bargain Downtown',
    czechTitle: 'Nákup v centru',
    sentences: [
      { cz: 'V pátek odpoledne jdu do nového obchodu.', en: 'On Friday afternoon I go to a new shop.' },
      { cz: 'Hledám zimní bundu, ale první bunda je moc drahá.', en: 'I’m looking for a winter jacket, but the first jacket is too expensive.' },
      { cz: 'Naštěstí vedle vidím velkou slevu.', en: 'Luckily next to it I see a big discount.' },
      { cz: 'Zkouším svou velikost a sluší mi to!', en: 'I try my size and it looks great on me!' },
      { cz: 'U pokladny platím kartou a nepotřebuji tašku.', en: 'At checkout I pay by card and don’t need a bag.' },
      { cz: 'Beru si jen účtenku a odcházím spokojený.', en: 'I just take the receipt and leave happy.' },
    ],
  },
  u17: {
    unitId: 'u17',
    title: 'Story: A Quick Trip to the Pharmacy',
    czechTitle: 'Návštěva lékárny',
    sentences: [
      { cz: 'Ráno jsem se probudil a cítil jsem se nemocný.', en: 'In the morning I woke up and felt sick.' },
      { cz: 'Moc mě bolela hlava a měl jsem teplotu.', en: 'My head hurt a lot and I had a fever.' },
      { cz: 'Zavolal jsem svému lékaři a popsal jsem mu problém.', en: 'I called my doctor and described the problem to him.' },
      { cz: 'Potom jsem šel pěšky do lékárny za rohem.', en: 'Then I walked to the pharmacy around the corner.' },
      { cz: 'Koupil jsem si lék a teplý bylinkový čaj.', en: 'I bought medicine and warm herbal tea.' },
      { cz: 'Odpočíval jsem doma a večer už mi bylo mnohem lépe.', en: 'I rested at home and by evening I already felt much better.' },
    ],
  },
  u18: {
    unitId: 'u18',
    title: 'Story: A Busy Day at the Office',
    czechTitle: 'Den v kanceláři',
    sentences: [
      { cz: 'V pondělí ráno přicházím do kanceláře v osm hodin.', en: 'On Monday morning I arrive at the office at eight o’clock.' },
      { cz: 'Zapínám počítač a piju první ranní kávu.', en: 'I turn on my computer and drink my first morning coffee.' },
      { cz: 'V deset hodin mám důležitou schůzku s kolegou.', en: 'At ten o’clock I have an important meeting with a colleague.' },
      { cz: 'Společně plánujeme nový úkol pro náš tým.', en: 'Together we plan a new task for our team.' },
      { cz: 'Odpoledne v práci všechno rychle dokončujeme.', en: 'In the afternoon at work we quickly finish everything.' },
      { cz: 'Už se moc těším na letní dovolenou!', en: 'I am already really looking forward to summer vacation!' },
    ],
  },
};

/**
 * Additively guarantees every lesson has >= 4 en-to-cz-type and >= 4 dictation
 * exercises (raising every lesson to >= 8 exercises total) while preserving all
 * existing lesson exercises unchanged.
 */
export function enrichUnitsWithTypingAndDictation(
  units: Unit[],
  vocabById: Record<string, VocabItem>
): Unit[] {
  return units.map((unit) => ({
    ...unit,
    lessons: unit.lessons.map((lesson) => {
      const existing = lesson.exercises;
      const enToCzCount = existing.filter((e) => e.type === 'en-to-cz-type').length;
      const dictationCount = existing.filter((e) => e.type === 'dictation').length;

      const pool = lesson.vocabIds
        .map((id) => vocabById[id])
        .filter((v): v is VocabItem => Boolean(v));

      if (pool.length === 0) return lesson;

      const additions: Exercise[] = [];

      const needEnToCz = Math.max(0, 4 - enToCzCount);
      for (let i = 0; i < needEnToCz; i++) {
        const v = pool[i % pool.length];
        const cleanAnswer = v.czech.split(' / ')[0].replace(/\.\.\./g, '').replace(/[?!.]/g, '').trim();
        additions.push({
          id: `${lesson.id}-en2cz-${i + 1}`,
          type: 'en-to-cz-type',
          prompt: `Type in Czech: "${v.english}"`,
          hint: v.phonetic,
          audioText: cleanAnswer,
          answer: cleanAnswer,
          explanation: `"${v.english}" in Czech is "${cleanAnswer}" (${v.phonetic}).`,
        });
      }

      const needDictation = Math.max(0, 4 - dictationCount);
      for (let i = 0; i < needDictation; i++) {
        const v = pool[(i + 1) % pool.length];
        const cleanAnswer = v.czech.split(' / ')[0].replace(/\.\.\./g, '').replace(/[?!.]/g, '').trim();
        additions.push({
          id: `${lesson.id}-dict-${i + 1}`,
          type: 'dictation',
          prompt: 'Listen carefully and type the exact Czech word/phrase you hear:',
          audioText: cleanAnswer,
          answer: cleanAnswer,
          explanation: `Audio said: "${cleanAnswer}" — meaning "${v.english}".`,
        });
      }

      return {
        ...lesson,
        exercises: [...existing, ...additions],
      };
    }),
  }));
}
