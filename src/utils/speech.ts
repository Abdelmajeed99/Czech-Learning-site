import * as tts from '@mintplex-labs/piper-tts-web';

export const CZECH_PIPER_VOICE = 'cs_CZ-jirka-medium' as const;

export type VoiceEngineState =
  | 'checking'
  | 'needs-download'
  | 'downloading'
  | 'ready'
  | 'native-os'
  | 'error';

export interface VoiceStatus {
  state: VoiceEngineState;
  progressPct: number; // 0..100
  label: string;
}

let cachedVoices: SpeechSynthesisVoice[] = [];
let audioCtx: AudioContext | null = null;
let currentAudio: HTMLAudioElement | null = null;
let currentSource: AudioBufferSourceNode | null = null;
let activePlayToken = 0;
let piperInitPromise: Promise<void> | null = null;
let piperReady = false;

const wavBlobCache = new Map<string, Blob>();
const wavUrlCache = new Map<string, string>();
const listeners = new Set<(status: VoiceStatus) => void>();

let currentStatus: VoiceStatus = {
  state: 'checking',
  progressPct: 0,
  label: 'Checking Czech voice...',
};

function setVoiceStatus(next: VoiceStatus) {
  currentStatus = next;
  for (const cb of listeners) {
    cb(next);
  }
}

export function getVoiceStatus(): VoiceStatus {
  return currentStatus;
}

export function subscribeVoiceStatus(cb: (status: VoiceStatus) => void): () => void {
  listeners.add(cb);
  cb(currentStatus);
  return () => listeners.delete(cb);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function loadCzechVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  cachedVoices = window.speechSynthesis.getVoices();
  return cachedVoices;
}

export function getBestCzechVoice(): SpeechSynthesisVoice | null {
  const voices = cachedVoices.length ? cachedVoices : loadCzechVoices();
  if (!voices.length) return null;
  const exact = voices.find((v) => v.lang.toLowerCase() === 'cs-cz');
  if (exact) return exact;
  const prefix = voices.find((v) => v.lang.toLowerCase().startsWith('cs'));
  if (prefix) return prefix;
  return null;
}

export function hasCzechVoice(): boolean {
  return piperReady || getBestCzechVoice() !== null;
}

export async function initCzechVoiceEngine(): Promise<void> {
  if (typeof window === 'undefined') return;
  loadCzechVoices();
  try {
    const stored = await tts.stored();
    if (stored.includes(CZECH_PIPER_VOICE)) {
      // Pre-warm ONNX session in background so first word click is fast
      await tts.TtsSession.create({ voiceId: CZECH_PIPER_VOICE });
      piperReady = true;
      setVoiceStatus({
        state: 'ready',
        progressPct: 100,
        label: 'Czech Neural Voice Ready (Jirka)',
      });
      return;
    }
  } catch (err) {
    console.warn('OPFS voice check failed:', err);
  }

  if (getBestCzechVoice()) {
    setVoiceStatus({
      state: 'native-os',
      progressPct: 100,
      label: 'Czech OS Voice Active',
    });
  } else {
    setVoiceStatus({
      state: 'needs-download',
      progressPct: 0,
      label: 'Czech Neural Voice (downloads once on first play)',
    });
  }
}

export async function ensureCzechPiperReady(): Promise<boolean> {
  if (piperReady) return true;
  if (piperInitPromise) {
    await piperInitPromise;
    return piperReady;
  }

  piperInitPromise = (async () => {
    try {
      const stored = await tts.stored();
      if (!stored.includes(CZECH_PIPER_VOICE)) {
        setVoiceStatus({
          state: 'downloading',
          progressPct: 1,
          label: 'Downloading Czech voice (0%)...',
        });
        await tts.download(CZECH_PIPER_VOICE, (p) => {
          const pct =
            p.total > 0 ? Math.min(99, Math.round((p.loaded / p.total) * 100)) : 0;
          setVoiceStatus({
            state: 'downloading',
            progressPct: pct,
            label: `Downloading Czech voice (${pct}%)...`,
          });
        });
      }

      setVoiceStatus({
        state: 'downloading',
        progressPct: 99,
        label: 'Starting Czech neural engine...',
      });
      await tts.TtsSession.create({ voiceId: CZECH_PIPER_VOICE });

      piperReady = true;
      setVoiceStatus({
        state: 'ready',
        progressPct: 100,
        label: 'Czech Neural Voice Ready (Jirka)',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error('Failed to initialize Piper Czech voice:', err);
      setVoiceStatus({
        state: 'error',
        progressPct: 0,
        label: `Voice error: ${msg}`,
      });
    } finally {
      piperInitPromise = null;
    }
  })();

  await piperInitPromise;
  return piperReady;
}

export function stopCzechSpeech(): void {
  activePlayToken += 1;
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (currentSource) {
    try {
      currentSource.stop();
    } catch {
      // ignore if already stopped
    }
    currentSource = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

async function playWavBlob(
  blob: Blob,
  cacheKey: string,
  rate: 0.65 | 1,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): Promise<boolean> {
  if (token !== activePlayToken) return false;

  let wavUrl = wavUrlCache.get(cacheKey);
  if (!wavUrl) {
    wavUrl = URL.createObjectURL(blob);
    wavUrlCache.set(cacheKey, wavUrl);
  }

  // Try HTMLAudioElement first (supports preservesPitch at 0.65x)
  try {
    const audio = new Audio(wavUrl);
    audio.playbackRate = rate;
    audio.preservesPitch = true;
    currentAudio = audio;

    audio.onplay = () => onStart?.();
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      onEnd?.();
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      onEnd?.();
    };

    await audio.play();
    return true;
  } catch (err) {
    console.warn('HTMLAudio play failed, falling back to WebAudio buffer:', err);
  }

  // Fallback to unlocked AudioContext (immune to async gesture expiration)
  const ctx = getAudioContext();
  if (!ctx || token !== activePlayToken) return false;
  try {
    const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
    if (token !== activePlayToken) return false;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;
    src.connect(ctx.destination);
    currentSource = src;
    src.onended = () => {
      if (currentSource === src) currentSource = null;
      onEnd?.();
    };
    onStart?.();
    src.start(0);
    return true;
  } catch (err) {
    console.error('WebAudio playback failed:', err);
    return false;
  }
}

export interface SpeakResult {
  usedSpeech: boolean;
  voiceName?: string;
}

/**
 * Speaks Czech text using the native Czech neural voice (Piper cs_CZ-jirka-medium),
 * or an installed native cs-CZ OS voice. NEVER falls back to an English voice!
 */
export async function speakCzech(
  text: string,
  rate: 0.65 | 1 = 1,
  onStart?: () => void,
  onEnd?: () => void
): Promise<SpeakResult> {
  const cleanText = text.trim();
  if (!cleanText || typeof window === 'undefined') {
    onEnd?.();
    return { usedSpeech: false };
  }

  // Unlock AudioContext synchronously during user gesture
  getAudioContext();

  stopCzechSpeech();
  const token = activePlayToken;

  // 1. Check cached WAV blob first for instant replay
  let blob = wavBlobCache.get(cleanText);

  if (!blob) {
    const ready = await ensureCzechPiperReady();
    if (token !== activePlayToken) {
      onEnd?.();
      return { usedSpeech: false };
    }

    if (ready) {
      try {
        blob = await tts.predict({
          text: cleanText,
          voiceId: CZECH_PIPER_VOICE,
        });
        if (token !== activePlayToken) {
          onEnd?.();
          return { usedSpeech: false };
        }
        if (blob && blob.size > 44) {
          wavBlobCache.set(cleanText, blob);
        } else {
          throw new Error('Synthesized audio was empty');
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error('Piper predict failed:', err);
        setVoiceStatus({
          state: 'error',
          progressPct: 0,
          label: `Synthesis error: ${msg}`,
        });
        blob = undefined;
      }
    }
  }

  // 2. Play synthesized Czech WAV
  if (blob) {
    const played = await playWavBlob(blob, cleanText, rate, token, onStart, onEnd);
    if (played) {
      return { usedSpeech: true, voiceName: 'Jirka (Czech Neural)' };
    }
  }

  // 3. Fallback ONLY if a real native Czech OS voice exists (never English!)
  const nativeCzech = getBestCzechVoice();
  if (nativeCzech && 'speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.voice = nativeCzech;
    utterance.lang = nativeCzech.lang;
    utterance.rate = rate;
    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onEnd?.();
    window.speechSynthesis.speak(utterance);
    return { usedSpeech: true, voiceName: nativeCzech.name };
  }

  playSoftTap();
  onEnd?.();
  return { usedSpeech: false };
}

export function playFeedbackTone(
  kind: 'correct' | 'wrong' | 'complete',
  enabled = true
) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    if (kind === 'correct') {
      playNote(ctx, 523.25, now, 0.09, 0.08);
      playNote(ctx, 659.25, now + 0.07, 0.14, 0.09);
    } else if (kind === 'wrong') {
      playNote(ctx, 240, now, 0.12, 0.07, 'triangle');
      playNote(ctx, 196, now + 0.1, 0.16, 0.06, 'triangle');
    } else {
      playNote(ctx, 523.25, now, 0.1, 0.08);
      playNote(ctx, 659.25, now + 0.08, 0.1, 0.08);
      playNote(ctx, 783.99, now + 0.16, 0.12, 0.09);
      playNote(ctx, 1046.5, now + 0.25, 0.26, 0.09);
    }
  } catch {
    // Ignore audio context errors silently
  }
}

function playSoftTap() {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    playNote(ctx, 440, ctx.currentTime, 0.06, 0.04);
  } catch {
    // ignore
  }
}

function playNote(
  ctx: AudioContext,
  freq: number,
  start: number,
  duration: number,
  volume: number,
  type: OscillatorType = 'sine'
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}
