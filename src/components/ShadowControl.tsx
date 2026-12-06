import { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Repeat, RotateCcw, Volume2 } from 'lucide-react';
import { speakCzech } from '../utils/speech';
import { normalizeCzechForComparison } from '../utils/srs';

interface ShadowControlProps {
  text: string;
  rate: 0.65 | 1;
  compact?: boolean;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function ShadowControl({
  text,
  rate,
  compact = false,
}: ShadowControlProps) {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'repeat' | 'done'>('idle');
  const [listeningMic, setListeningMic] = useState(false);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [micNote, setMicNote] = useState<string | null>(null);

  const timerRef = useRef<number | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  const hasMicApi = getSpeechRecognitionCtor() !== null;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (recRef.current) {
        try {
          recRef.current.abort();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const startShadowFlow = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase('playing');
    setMicNote(null);

    void speakCzech(
      text,
      rate,
      () => setPhase('playing'),
      () => {
        setPhase('repeat');
        timerRef.current = window.setTimeout(() => {
          setPhase('done');
        }, 2400);
      }
    );
  };

  const handleMicCapture = () => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setMicNote('Speech recognition unavailable in this browser.');
      return;
    }

    if (listeningMic && recRef.current) {
      try {
        recRef.current.stop();
      } catch {
        // ignore
      }
      setListeningMic(false);
      return;
    }

    try {
      const rec = new Ctor();
      rec.lang = 'cs-CZ';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recRef.current = rec;
      setMicNote(null);
      setListeningMic(true);

      rec.onresult = (ev) => {
        const heard = ev.results?.[0]?.[0]?.transcript?.trim() ?? '';
        if (heard) {
          setTranscript(heard);
        }
        setListeningMic(false);
      };

      rec.onerror = (ev) => {
        setListeningMic(false);
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          setMicNote('Mic permission denied — repeat out loud freely.');
        } else if (ev.error === 'no-speech') {
          setMicNote('No speech heard — tap Mic to try again.');
        } else {
          setMicNote('Mic unavailable — repeat out loud freely.');
        }
      };

      rec.onend = () => {
        setListeningMic(false);
      };

      rec.start();
    } catch {
      setListeningMic(false);
      setMicNote('Mic unavailable — repeat out loud freely.');
    }
  };

  const isCloseMatch =
    transcript !== null &&
    normalizeCzechForComparison(transcript, true) ===
      normalizeCzechForComparison(text, true);

  return (
    <div
      className="inline-flex flex-col gap-1.5"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="inline-flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={startShadowFlow}
          className={`inline-flex items-center gap-1.5 rounded-xl font-semibold transition cursor-pointer ${
            compact ? 'h-8 px-2.5 text-xs' : 'h-9 px-3 text-xs'
          } ${
            phase === 'playing'
              ? 'bg-[#C83E37] text-white'
              : phase === 'repeat'
                ? 'bg-amber-500 text-white animate-pulse'
                : 'border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:border-[#1D4E89]'
          }`}
          title="Shadow: listen, pause, and repeat out loud"
        >
          {phase === 'playing' ? (
            <>
              <Volume2 className="w-3.5 h-3.5 animate-pulse" />
              <span>Listen…</span>
            </>
          ) : phase === 'repeat' ? (
            <>
              <Repeat className="w-3.5 h-3.5" />
              <span>Your turn!</span>
            </>
          ) : (
            <>
              <Repeat className="w-3.5 h-3.5" />
              <span>{phase === 'done' ? 'Shadow again' : 'Shadow'}</span>
            </>
          )}
        </button>

        {phase !== 'idle' && (
          <button
            type="button"
            onClick={startShadowFlow}
            className="inline-flex items-center gap-1 h-8 px-2 rounded-xl border border-stone-200 dark:border-stone-700 text-[11px] font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            title="Replay shadow audio"
          >
            <RotateCcw className="w-3 h-3" />
            Replay
          </button>
        )}

        {hasMicApi && (
          <button
            type="button"
            onClick={handleMicCapture}
            className={`inline-flex items-center gap-1 h-8 px-2.5 rounded-xl border text-[11px] font-semibold transition cursor-pointer ${
              listeningMic
                ? 'border-rose-500 bg-rose-500 text-white animate-pulse'
                : 'border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:border-[#C83E37]'
            }`}
            title="Optional: transcribe your Czech pronunciation"
          >
            {listeningMic ? (
              <>
                <MicOff className="w-3 h-3" />
                <span>Listening…</span>
              </>
            ) : (
              <>
                <Mic className="w-3 h-3" />
                <span>Mic</span>
              </>
            )}
          </button>
        )}
      </div>

      {transcript !== null && (
        <div
          className={`text-[11px] rounded-lg px-2 py-1 ${
            isCloseMatch
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
              : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
          }`}
        >
          You said: <strong>“{transcript}”</strong>
          {isCloseMatch && ' ✓'}
        </div>
      )}

      {micNote && (
        <div className="text-[11px] text-stone-400 italic">{micNote}</div>
      )}
    </div>
  );
}
