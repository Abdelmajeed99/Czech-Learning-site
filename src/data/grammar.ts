export interface VerbConjugation {
  id: string;
  infinitive: string;
  english: string;
  note: string;
  forms: {
    pronoun: string;
    czech: string;
    negative: string;
    exampleCz: string;
    exampleEn: string;
  }[];
}

export const VERB_CONJUGATIONS: VerbConjugation[] = [
  {
    id: 'byt',
    infinitive: 'být',
    english: 'to be',
    note: 'The #1 Czech verb. Drop pronouns in normal speech! Watch out: 3rd person negative is "není" (not "neje").',
    forms: [
      { pronoun: 'já (I)', czech: 'jsem', negative: 'nejsem', exampleCz: 'Jsem tady.', exampleEn: 'I am here.' },
      { pronoun: 'ty (you, sg. inf.)', czech: 'jsi', negative: 'nejsi', exampleCz: 'Jsi doma?', exampleEn: 'Are you at home?' },
      { pronoun: 'on / ona / ono (he/she/it)', czech: 'je', negative: 'není', exampleCz: 'Káva je dobrá.', exampleEn: 'The coffee is good.' },
      { pronoun: 'my (we)', czech: 'jsme', negative: 'nejsme', exampleCz: 'Jsme z Prahy.', exampleEn: 'We are from Prague.' },
      { pronoun: 'vy (you, formal / pl.)', czech: 'jste', negative: 'nejste', exampleCz: 'Odkud jste?', exampleEn: 'Where are you from?' },
      { pronoun: 'oni (they)', czech: 'jsou', negative: 'nejsou', exampleCz: 'Jsou tam.', exampleEn: 'They are there.' },
    ],
  },
  {
    id: 'mit',
    infinitive: 'mít',
    english: 'to have',
    note: 'Used for possession AND physical states like hunger (mám hlad) and thirst (mám žízeň).',
    forms: [
      { pronoun: 'já', czech: 'mám', negative: 'nemám', exampleCz: 'Mám se dobře.', exampleEn: 'I am doing well.' },
      { pronoun: 'ty', czech: 'máš', negative: 'nemáš', exampleCz: 'Jak se máš?', exampleEn: 'How are you?' },
      { pronoun: 'on / ona / ono', czech: 'má', negative: 'nemá', exampleCz: 'Má čas.', exampleEn: 'He/she has time.' },
      { pronoun: 'my', czech: 'máme', negative: 'nemáme', exampleCz: 'Máme pivo.', exampleEn: 'We have beer.' },
      { pronoun: 'vy', czech: 'máte', negative: 'nemáte', exampleCz: 'Máte kávu?', exampleEn: 'Do you have coffee?' },
      { pronoun: 'oni', czech: 'mají', negative: 'nemají', exampleCz: 'Mají otevřeno.', exampleEn: 'They are open.' },
    ],
  },
  {
    id: 'chtit',
    infinitive: 'chtít',
    english: 'to want',
    note: 'Direct and practical—pair it with "prosím" to stay polite, or use "chtěl bych / chtěla bych" (I would like).',
    forms: [
      { pronoun: 'já', czech: 'chci', negative: 'nechci', exampleCz: 'Chci vodu, prosím.', exampleEn: 'I want water, please.' },
      { pronoun: 'ty', czech: 'chceš', negative: 'nechceš', exampleCz: 'Chceš čaj?', exampleEn: 'Do you want tea?' },
      { pronoun: 'on / ona / ono', czech: 'chce', negative: 'nechce', exampleCz: 'Chce jít domů.', exampleEn: 'He/she wants to go home.' },
      { pronoun: 'my', czech: 'chceme', negative: 'nechceme', exampleCz: 'Chceme účet.', exampleEn: 'We want the bill.' },
      { pronoun: 'vy', czech: 'chcete', negative: 'nechcete', exampleCz: 'Co chcete?', exampleEn: 'What do you want?' },
      { pronoun: 'oni', czech: 'chtějí', negative: 'nechtějí', exampleCz: 'Chtějí pivo.', exampleEn: 'They want beer.' },
    ],
  },
  {
    id: 'mluvit',
    infinitive: 'mluvit',
    english: 'to speak',
    note: 'Follows the regular "-ím / -íš / -í / -íme / -íte / -í" verb pattern!',
    forms: [
      { pronoun: 'já', czech: 'mluvím', negative: 'nemluvím', exampleCz: 'Mluvím trochu česky.', exampleEn: 'I speak a little Czech.' },
      { pronoun: 'ty', czech: 'mluvíš', negative: 'nemluvíš', exampleCz: 'Mluvíš anglicky?', exampleEn: 'Do you speak English?' },
      { pronoun: 'on / ona / ono', czech: 'mluví', negative: 'nemluví', exampleCz: 'Mluví pomalu.', exampleEn: 'He/she speaks slowly.' },
      { pronoun: 'my', czech: 'mluvíme', negative: 'nemluvíme', exampleCz: 'Mluvíme česky.', exampleEn: 'We speak Czech.' },
      { pronoun: 'vy', czech: 'mluvíte', negative: 'nemluvíte', exampleCz: 'Mluvíte anglicky?', exampleEn: 'Do you speak English?' },
      { pronoun: 'oni', czech: 'mluví', negative: 'nemluví', exampleCz: 'Nemluví anglicky.', exampleEn: 'They don’t speak English.' },
    ],
  },
  {
    id: 'rozumet',
    infinitive: 'rozumět',
    english: 'to understand',
    note: 'Look at that soft "-ět" ending. "Nerozumím" will be your best friend in Week 1.',
    forms: [
      { pronoun: 'já', czech: 'rozumím', negative: 'nerozumím', exampleCz: 'Nerozumím.', exampleEn: 'I don’t understand.' },
      { pronoun: 'ty', czech: 'rozumíš', negative: 'nerozumíš', exampleCz: 'Rozumíš mi?', exampleEn: 'Do you understand me?' },
      { pronoun: 'on / ona / ono', czech: 'rozumí', negative: 'nerozumí', exampleCz: 'Rozumí dobře.', exampleEn: 'He/she understands well.' },
      { pronoun: 'my', czech: 'rozumíme', negative: 'nerozumíme', exampleCz: 'Rozumíme.', exampleEn: 'We understand.' },
      { pronoun: 'vy', czech: 'rozumíte', negative: 'nerozumíte', exampleCz: 'Rozumíte česky?', exampleEn: 'Do you understand Czech?' },
      { pronoun: 'oni', czech: 'rozumějí', negative: 'nerozumějí', exampleCz: 'Nerozumějí.', exampleEn: 'They don’t understand.' },
    ],
  },
];

export interface AccusativeExample {
  nominative: string;
  accusative: string;
  english: string;
  gender: 'm' | 'f' | 'n';
  changed: boolean;
  rule: string;
}

export const ACCUSATIVE_TRANSFORMER_ITEMS: AccusativeExample[] = [
  { nominative: 'káva', accusative: 'kávu', english: 'coffee', gender: 'f', changed: true, rule: 'Feminine -a → -u' },
  { nominative: 'voda', accusative: 'vodu', english: 'water', gender: 'f', changed: true, rule: 'Feminine -a → -u' },
  { nominative: 'polévka', accusative: 'polévku', english: 'soup', gender: 'f', changed: true, rule: 'Feminine -a → -u' },
  { nominative: 'limonáda', accusative: 'limonádu', english: 'lemonade', gender: 'f', changed: true, rule: 'Feminine -a → -u' },
  { nominative: 'pivo', accusative: 'pivo', english: 'beer', gender: 'n', changed: false, rule: 'Neuter -o → stays unchanged!' },
  { nominative: 'víno', accusative: 'víno', english: 'wine', gender: 'n', changed: false, rule: 'Neuter -o → stays unchanged!' },
  { nominative: 'čaj', accusative: 'čaj', english: 'tea', gender: 'm', changed: false, rule: 'Masculine object → stays unchanged!' },
  { nominative: 'sýr', accusative: 'sýr', english: 'cheese', gender: 'm', changed: false, rule: 'Masculine object → stays unchanged!' },
  { nominative: 'chléb', accusative: 'chléb', english: 'bread', gender: 'm', changed: false, rule: 'Masculine object → stays unchanged!' },
];
