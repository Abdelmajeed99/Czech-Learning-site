# ČeskyStart — Learn Czech from Level 0

An interactive Czech language learning web application built for complete beginners (**Level 0 → A1**), featuring guided lessons, a 42-letter Sound Lab, SM-2 Spaced Repetition flashcards, diacritic typing drills, zero-jargon grammar tools, and native in-browser Czech neural speech synthesis.

## Features

- **Guided Learning Path (`U0`–`U11`)**: 12 progressive units (`A0` → `A1+`) covering Czech pronunciation rules, greetings (`ty` vs. `vy`), `být`, numbers 0–1,000 & prices, grammatical gender (`ten / ta / to`), café ordering (survival accusative), directions, core action verbs, days & time, everyday spoken Czech, romance & dates, and past tense (`byl jsem / byla jsem`).
- **Most Common Words & Expressions**: Ranked frequency guide with diacritic-insensitive search, syllable stress, examples, audio, and 1-click "Add to SRS Flashcards".
- **Romantic Czech (`Romantika`)**: Pet names, gender-aware compliments (`jsi krásná` / `jsi krásný`), dating phrases (`Mám tě rád/ráda` vs. `Miluji tě`), and an interactive Prague evening date dialogue.
- **Czech Sound & Alphabet Lab**: Interactive 42-letter chart with IPA & audio, the 4 Golden Rules (including first-syllable stress and `di/ti/ni`/`ě` softening), Short vs. Long vowel minimal-pair ear test, and a 4-step `Ř` trainer.
- **SM-2 Spaced Repetition Flashcards**: 100+ topic-filtered 3D flip cards with syllable-stress highlights, gender badges, keyboard shortcuts (`Space`, `A`, `1–4`), and `localStorage` persistence.
- **Practice Arena**: Listening ear test, diacritic typing sprint with an on-screen Czech diacritic bar (`á č ď é ě í ň ó ř š ť ú ů ý ž`), gender sorter, and café accusative drill.
- **Zero-Jargon Grammar Studio & Phrasebook**: Interactive verb conjugator (`být`, `mít`, `chtít`, `mluvit`, `rozumět`) with `ne-` negation, interactive accusative transformer, and a diacritic-insensitive searchable phrasebook.
- **Native Czech Neural Voice**: Client-side Czech TTS (`cs_CZ-jirka-medium`) powered by `@mintplex-labs/piper-tts-web` and `onnxruntime-web` with OPFS caching and `0.65×` / `1.0×` playback speeds.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 + Lucide Icons
- `@mintplex-labs/piper-tts-web` + `onnxruntime-web@1.18.0`

## Getting Started

```bash
npm install
npm run dev
```

Build & lint:

```bash
npm run build
npm run lint
```
