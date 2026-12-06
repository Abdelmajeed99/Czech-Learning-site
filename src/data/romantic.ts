import type { RomanticPhraseEntry } from '../types';

export const ROMANTIC_PHRASES: RomanticPhraseEntry[] = [
  // Pet Names
  {
    id: 'r-lasko',
    vocabId: 'v-lasko',
    category: 'Pet Names',
    czech: 'Lásko',
    english: 'My love / Love',
    phonetic: 'LAAS-ko',
    literal: 'Love (vocative address)',
    culturalNote: 'The classic, tender way to call your partner—used equally for men and women.',
    intensity: 'warm',
  },
  {
    id: 'r-milacku',
    vocabId: 'v-milacku',
    category: 'Pet Names',
    czech: 'Miláčku',
    english: 'Darling / Sweetheart',
    phonetic: 'MI-laach-ku',
    culturalNote: 'Warm and affectionate for any gender.',
    intensity: 'warm',
  },
  {
    id: 'r-slunicko',
    vocabId: 'v-slunicko',
    category: 'Pet Names',
    czech: 'Sluníčko moje',
    english: 'My little sunshine',
    phonetic: 'SLU-nyeech-ko MO-ye',
    culturalNote: 'Playful and super sweet—literally "my little sun".',
    intensity: 'sweet',
  },
  {
    id: 'r-zlaticko',
    category: 'Pet Names',
    czech: 'Zlatíčko',
    english: 'Sweetie / Little gold',
    phonetic: 'ZLA-tyeech-ko',
    culturalNote: 'Derived from "zlato" (gold). Very affectionate!',
    intensity: 'sweet',
  },

  // Compliments
  {
    id: 'r-slusi',
    vocabId: 'v-slusi-ti-to',
    category: 'Compliments',
    czech: 'Moc ti to sluší.',
    english: 'You look great! (It really suits you.)',
    phonetic: 'MOTS tyi to SLU-shee',
    culturalNote: 'Completely gender-neutral—works for anyone on a date!',
    intensity: 'sweet',
  },
  {
    id: 'r-krasna-krasny',
    vocabId: 'v-jsi-krasna',
    category: 'Compliments',
    czech: 'Jsi krásná.',
    variantLabel: 'To a man',
    variantCzech: 'Jsi krásný. / Jsi fešák.',
    english: 'You are beautiful / handsome.',
    phonetic: 'si KRAAS-naa / KRAAS-nee',
    culturalNote: 'Adjective endings match the person you are complimenting (-á for a woman, -ý for a man).',
    intensity: 'warm',
  },
  {
    id: 'r-oci',
    vocabId: 'v-mas-uzasne-oci',
    category: 'Compliments',
    czech: 'Máš úžasné oči.',
    english: 'You have amazing eyes.',
    phonetic: 'MAASH OO-zhas-neh O-chi',
    culturalNote: 'Same for everyone!',
    intensity: 'warm',
  },
  {
    id: 'r-usmev',
    category: 'Compliments',
    czech: 'Máš krásný úsměv.',
    english: 'You have a beautiful smile.',
    phonetic: 'MAASH KRAAS-nee OOS-mnyef',
    culturalNote: 'Notice "úsměv" (smile) starts with long ú and ends with devoiced -f.',
    intensity: 'sweet',
  },

  // Flirting & Dates
  {
    id: 'r-rande',
    vocabId: 'v-rande',
    category: 'Flirting & Dates',
    czech: 'Chceš jít se mnou na rande?',
    english: 'Do you want to go on a date with me?',
    phonetic: 'KHTSESH yeet se mnow na RAN-de',
    culturalNote: '"Rande" comes from French "rendez-vous" and never changes form.',
    intensity: 'sweet',
  },
  {
    id: 'r-vecere',
    vocabId: 'v-vecere',
    category: 'Flirting & Dates',
    czech: 'Pojďme na večeři nebo na víno.',
    english: 'Let’s go for dinner or wine.',
    phonetic: 'POYD-me na VE-che-rzhi ne-bo na VEE-no',
    culturalNote: 'Warm, inviting, and natural ("Pojďme..." = Let’s go...).',
    intensity: 'sweet',
  },
  {
    id: 'r-libi-se-mi-tvoje',
    vocabId: 'v-libi-se-mi',
    category: 'Flirting & Dates',
    czech: 'Moc se mi líbíš.',
    english: 'I’m really into you / I really like you.',
    phonetic: 'MOTS se mi LEE-beesh',
    literal: 'You appeal to me a lot.',
    culturalNote: 'Flirty and genuine without being overly heavy too soon.',
    intensity: 'warm',
  },
  {
    id: 'r-stastny',
    category: 'Flirting & Dates',
    czech: 'Jsem s tebou moc šťastný.',
    variantLabel: 'Woman speaking',
    variantCzech: 'Jsem s tebou moc šťastná.',
    english: 'I am so happy with you.',
    phonetic: 'sem s TE-bow mots SHTYAST-nee / naa',
    culturalNote: 'Match the adjective to your own gender: -ý (man speaking), -á (woman speaking).',
    intensity: 'warm',
  },

  // Deep Affection
  {
    id: 'r-mam-te-rad',
    vocabId: 'v-mam-te-rad',
    category: 'Deep Affection',
    czech: 'Mám tě rád.',
    variantLabel: 'Woman speaking',
    variantCzech: 'Mám tě ráda.',
    english: 'I really like you / I care deeply for you.',
    phonetic: 'MAAM tye raat / RAA-da',
    culturalNote: 'Everyday Czech romance! Used far more often in early/warm relationships than "Miluji tě".',
    intensity: 'warm',
  },
  {
    id: 'r-miluji-te',
    vocabId: 'v-miluji-te',
    category: 'Deep Affection',
    czech: 'Miluji tě.',
    variantLabel: 'Casual spoken',
    variantCzech: 'Miluju tě.',
    english: 'I love you.',
    phonetic: 'MI-lu-yi tye / MI-lu-yu tye',
    culturalNote: 'Reserved for deep, serious love. "Miluju tě" is the warm spoken variant.',
    intensity: 'deep',
  },
  {
    id: 'r-chybis-mi',
    vocabId: 'v-chybis-mi',
    category: 'Deep Affection',
    czech: 'Chybíš mi.',
    english: 'I miss you.',
    phonetic: 'KHI-beesh mi',
    literal: 'You are missing to me.',
    culturalNote: 'Works identically regardless of speaker or listener gender.',
    intensity: 'deep',
  },
  {
    id: 'r-polibek-navzdy',
    vocabId: 'v-navzdy',
    category: 'Deep Affection',
    czech: 'Navždy s tebou.',
    english: 'With you forever.',
    phonetic: 'NA-vzhdi s TE-bow',
    culturalNote: 'Classic heartfelt line for cards or special moments.',
    intensity: 'deep',
  },

  // Texts & Goodnight
  {
    id: 'r-myslim',
    vocabId: 'v-myslim-na-tebe',
    category: 'Texts & Goodnight',
    czech: 'Myslím na tebe.',
    english: 'I’m thinking of you.',
    phonetic: 'MIS-leem na TE-be',
    culturalNote: 'Sweet text message any time of day.',
    intensity: 'warm',
  },
  {
    id: 'r-dobre-rano-lasko',
    category: 'Texts & Goodnight',
    czech: 'Dobré ráno, lásko.',
    english: 'Good morning, love.',
    phonetic: 'DOB-reh RAA-no LAAS-ko',
    culturalNote: 'Warm morning text.',
    intensity: 'sweet',
  },
  {
    id: 'r-dobrou-noc-lasko',
    vocabId: 'v-dobrou-noc',
    category: 'Texts & Goodnight',
    czech: 'Dobrou noc, miláčku. Sladké sny!',
    english: 'Good night, darling. Sweet dreams!',
    phonetic: 'DOB-row nots MI-laach-ku. SLAT-keh sni',
    culturalNote: '"Sladké sny" literally means "sweet dreams".',
    intensity: 'sweet',
  },
];

export interface DateDialogueStep {
  id: number;
  partnerCz: string;
  partnerEn: string;
  prompt: string;
  choices: {
    cz: string;
    en: string;
    feedback: string;
    best?: boolean;
  }[];
}

export const PRAGUE_DATE_DIALOGUE: DateDialogueStep[] = [
  {
    id: 1,
    partnerCz: 'Ahoj! Moc ti to dnes sluší.',
    partnerEn: 'Hi! You look really great today.',
    prompt: 'How do you reply warmly on a Prague date?',
    choices: [
      {
        cz: 'Díky, tobě taky! Máš úžasné oči.',
        en: 'Thanks, you too! You have amazing eyes.',
        feedback: 'Smooth and genuine! "Tobě taky" means "you too".',
        best: true,
      },
      {
        cz: 'Dobrý den, účet prosím.',
        en: 'Good day, the bill please.',
        feedback: 'Too formal—and asking for the bill before sitting down is funny!',
      },
    ],
  },
  {
    id: 2,
    partnerCz: 'Co si dáš k pití?',
    partnerEn: 'What will you have to drink?',
    prompt: 'Order a glass of wine politely:',
    choices: [
      {
        cz: 'Dám si víno, prosím.',
        en: 'I’ll have wine, please.',
        feedback: 'Spot on! "Víno" is neuter so it stays "víno".',
        best: true,
      },
      {
        cz: 'Dám si kávu nebo vodu.',
        en: 'I’ll have coffee or water.',
        feedback: 'Great Czech grammar too ("kávu" / "vodu" with -u)!',
      },
    ],
  },
  {
    id: 3,
    partnerCz: 'Dnešní večer byl skvělý. Uvidíme se zítra?',
    partnerEn: 'Tonight was wonderful. Shall we see each other tomorrow?',
    prompt: 'End the evening warmly:',
    choices: [
      {
        cz: 'Určitě! Dobrou noc, miláčku.',
        en: 'Definitely! Good night, darling.',
        feedback: 'Perfektní! Warm, natural, and confident.',
        best: true,
      },
      {
        cz: 'Nerozumím, nevadí.',
        en: 'I don’t understand, no worries.',
        feedback: 'Oops—you probably want to say "Určitě!" (Definitely!) here.',
      },
    ],
  },
];
