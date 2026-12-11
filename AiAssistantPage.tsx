import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { Language, PakistaniCity } from '../types.ts';
import { UI_TEXT, t } from '../i18n.ts';
import { PAKISTANI_CITIES } from '../data/prices.ts';
import {
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  Square,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';

type VoiceState =
  | 'IDLE'
  | 'LISTENING'
  | 'USER_SPEAKING'
  | 'PROCESSING'
  | 'GENERATING_RESPONSE'
  | 'SPEAKING'
  | 'WAITING_FOR_NEXT_QUESTION'
  | 'ERROR';

type GroundedSourceItem = string | { title: string; detail?: string };

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  lang: 'ur' | 'en';
  sources?: GroundedSourceItem[];
}

interface AiAssistantPageProps {
  lang: Language;
  city: PakistaniCity;
  onChangeCity: (c: PakistaniCity) => void;
}

interface BrowserSpeechRecognitionEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((ev: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((ev: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const idx = res.indexOf(',');
      resolve(idx >= 0 ? res.slice(idx + 1) : res);
    };
    reader.onerror = () => reject(new Error('Failed to read recorded audio.'));
    reader.readAsDataURL(blob);
  });
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function splitSpeechChunks(text: string, maxLen = 175): string[] {
  const cleaned = text.replace(/[*#_`~>]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const sentences = cleaned.split(/(?<=[.!?۔\n])\s+/);
  const chunks: string[] = [];
  let current = '';
  for (const s of sentences) {
    if (!s) continue;
    if ((current + ' ' + s).trim().length <= maxLen) {
      current = (current + ' ' + s).trim();
    } else {
      if (current) chunks.push(current);
      if (s.length <= maxLen) {
        current = s;
      } else {
        for (let i = 0; i < s.length; i += maxLen) {
          chunks.push(s.slice(i, i + maxLen));
        }
        current = '';
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function formatSourceLabel(src: GroundedSourceItem): string {
  if (typeof src === 'string') return src;
  return src.detail ? `${src.title} (${src.detail})` : src.title;
}

export const AiAssistantPage: React.FC<AiAssistantPageProps> = ({
  lang,
  city,
  onChangeCity,
}) => {
  const [voiceState, setVoiceState] = useState<VoiceState>('IDLE');
  const [preferredLang, setPreferredLang] = useState<'auto' | 'ur' | 'en'>('auto');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [textInput, setTextInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [liveTranscript, setLiveTranscript] = useState('');
  const [audioLevel, setAudioLevel] = useState(0);
  const [isPausedAudio, setIsPausedAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [bargeInEnabled, setBargeInEnabled] = useState(true);

  // Mic & VAD refs
  const streamRef = useRef<MediaStream | null>(null);
  const vadCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const vadSilentGainRef = useRef<GainNode | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const vadRafRef = useRef<number | null>(null);
  const bargeInRafRef = useRef<number | null>(null);
  const speechRecRef = useRef<BrowserSpeechRecognition | null>(null);
  const liveTranscriptRef = useRef<string>('');
  const hasSpokenRef = useRef<boolean>(false);

  // Playback refs (unlocked AudioContext + GainNode + fallback HTMLAudioElement)
  const playbackCtxRef = useRef<AudioContext | null>(null);
  const playbackGainRef = useRef<GainNode | null>(null);
  const bufferSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const currentUtterRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speechWatchdogRef = useRef<number | null>(null);
  const speechCancelledRef = useRef<boolean>(false);

  // Turn lifecycle & concurrency guards
  const manualStopRef = useRef<boolean>(false);
  const handsFreeActiveRef = useRef<boolean>(false);
  const bargeInEnabledRef = useRef<boolean>(true);
  const isMutedRef = useRef<boolean>(false);
  const turnIdRef = useRef<number>(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const followUpTimerRef = useRef<number | null>(null);
  const lastAnswerRef = useRef<{
    text: string;
    lang: 'ur' | 'en';
    audioBase64?: string;
    audioMime?: string;
  } | null>(null);
  const historyRef = useRef<ChatMessage[]>([]);

  useEffect(() => {
    historyRef.current = messages;
  }, [messages]);

  useEffect(() => {
    bargeInEnabledRef.current = bargeInEnabled;
  }, [bargeInEnabled]);

  useEffect(() => {
    isMutedRef.current = isMuted;
    if (playbackGainRef.current && playbackCtxRef.current) {
      playbackGainRef.current.gain.setValueAtTime(
        isMuted ? 0 : 1,
        playbackCtxRef.current.currentTime
      );
    }
    if (audioElRef.current) {
      audioElRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const unlockPlaybackAudioContext = useCallback(() => {
    try {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      if (!playbackCtxRef.current || playbackCtxRef.current.state === 'closed') {
        const ctx = new Ctor();
        const gain = ctx.createGain();
        gain.gain.value = isMutedRef.current ? 0 : 1;
        gain.connect(ctx.destination);
        playbackCtxRef.current = ctx;
        playbackGainRef.current = gain;
      }
      if (playbackCtxRef.current.state === 'suspended') {
        playbackCtxRef.current.resume().catch(() => {});
      }
      return playbackCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const stopBargeInMonitor = useCallback(() => {
    if (bargeInRafRef.current !== null) {
      cancelAnimationFrame(bargeInRafRef.current);
      bargeInRafRef.current = null;
    }
  }, []);

  const stopSpeechPreview = useCallback(() => {
    if (speechRecRef.current) {
      try {
        speechRecRef.current.onresult = null;
        speechRecRef.current.onerror = null;
        speechRecRef.current.onend = null;
        speechRecRef.current.abort();
      } catch {
        // ignore
      }
      speechRecRef.current = null;
    }
  }, []);

  const stopMicHardware = useCallback(() => {
    stopBargeInMonitor();
    if (vadRafRef.current !== null) {
      cancelAnimationFrame(vadRafRef.current);
      vadRafRef.current = null;
    }
    stopSpeechPreview();
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.onstop = null;
        recorderRef.current.ondataavailable = null;
        recorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    recorderRef.current = null;
    hasSpokenRef.current = false;
    if (vadSilentGainRef.current) {
      try {
        vadSilentGainRef.current.disconnect();
      } catch {
        // ignore
      }
      vadSilentGainRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (vadCtxRef.current) {
      vadCtxRef.current.close().catch(() => {});
      vadCtxRef.current = null;
    }
    analyserRef.current = null;
    setAudioLevel(0);
  }, [stopBargeInMonitor, stopSpeechPreview]);

  const stopAudioPlayback = useCallback(
    (endHandsFree = true) => {
      if (followUpTimerRef.current !== null) {
        clearTimeout(followUpTimerRef.current);
        followUpTimerRef.current = null;
      }
      if (speechWatchdogRef.current !== null) {
        clearTimeout(speechWatchdogRef.current);
        speechWatchdogRef.current = null;
      }
      if (endHandsFree) {
        manualStopRef.current = true;
        handsFreeActiveRef.current = false;
      }
      speechCancelledRef.current = true;
      currentUtterRef.current = null;
      stopBargeInMonitor();

      if (bufferSourceRef.current) {
        try {
          bufferSourceRef.current.onended = null;
          bufferSourceRef.current.stop();
          bufferSourceRef.current.disconnect();
        } catch {
          // ignore
        }
        bufferSourceRef.current = null;
      }
      if (audioElRef.current) {
        audioElRef.current.onended = null;
        audioElRef.current.onerror = null;
        audioElRef.current.pause();
        audioElRef.current.currentTime = 0;
        audioElRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPausedAudio(false);
    },
    [stopBargeInMonitor]
  );

  const abortActiveRequests = useCallback(() => {
    turnIdRef.current += 1;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      abortActiveRequests();
      stopMicHardware();
      stopAudioPlayback(true);
      if (playbackCtxRef.current) {
        playbackCtxRef.current.close().catch(() => {});
        playbackCtxRef.current = null;
      }
    };
  }, [abortActiveRequests, stopAudioPlayback, stopMicHardware]);

  const startListeningRef = useRef<(isAutoFollowUp?: boolean) => void>(() => {});

  const startBargeInMonitor = useCallback(
    (activeTurnId: number) => {
      if (!bargeInEnabledRef.current || !analyserRef.current) return;
      stopBargeInMonitor();

      const analyser = analyserRef.current;
      const buf = new Uint8Array(analyser.fftSize);
      const startedAt = performance.now();
      let consecutiveSpeechFrames = 0;
      const ECHO_SETTLE_MS = 550;
      const BARGE_IN_RMS = 0.068;
      const REQUIRED_FRAMES = 10;

      const check = () => {
        if (turnIdRef.current !== activeTurnId || !analyserRef.current) return;
        const now = performance.now();
        if (now - startedAt >= ECHO_SETTLE_MS) {
          analyser.getByteTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i += 1) {
            const v = (buf[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / buf.length);
          if (rms >= BARGE_IN_RMS) {
            consecutiveSpeechFrames += 1;
            if (consecutiveSpeechFrames >= REQUIRED_FRAMES) {
              // User interrupted AI speech — immediately stop playback & restart listening!
              abortActiveRequests();
              stopAudioPlayback(false);
              handsFreeActiveRef.current = true;
              manualStopRef.current = false;
              startListeningRef.current(false);
              return;
            }
          } else {
            consecutiveSpeechFrames = Math.max(0, consecutiveSpeechFrames - 1);
          }
        }
        bargeInRafRef.current = requestAnimationFrame(check);
      };

      bargeInRafRef.current = requestAnimationFrame(check);
    },
    [abortActiveRequests, stopAudioPlayback, stopBargeInMonitor]
  );

  const speakWithBrowserSynthesis = useCallback(
    (
      text: string,
      replyLang: 'ur' | 'en',
      activeTurnId: number,
      onDone: () => void
    ) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || isMutedRef.current) {
        onDone();
        return;
      }
      window.speechSynthesis.cancel();
      speechCancelledRef.current = false;
      const chunks = splitSpeechChunks(text);
      if (chunks.length === 0) {
        onDone();
        return;
      }

      const voices = window.speechSynthesis.getVoices();
      const targetVoice =
        replyLang === 'ur'
          ? voices.find((v) => v.lang.toLowerCase().startsWith('ur'))
          : voices.find((v) => v.lang.toLowerCase().startsWith('en'));

      let idx = 0;
      const speakNext = () => {
        if (speechWatchdogRef.current !== null) {
          clearTimeout(speechWatchdogRef.current);
          speechWatchdogRef.current = null;
        }
        if (speechCancelledRef.current || turnIdRef.current !== activeTurnId) return;
        if (idx >= chunks.length) {
          currentUtterRef.current = null;
          onDone();
          return;
        }
        const chunkText = chunks[idx];
        const utter = new SpeechSynthesisUtterance(chunkText);
        currentUtterRef.current = utter;
        utter.lang = replyLang === 'ur' ? 'ur-PK' : 'en-US';
        if (targetVoice) utter.voice = targetVoice;
        utter.rate = 0.98;
        idx += 1;
        const advance = () => {
          if (speechWatchdogRef.current !== null) {
            clearTimeout(speechWatchdogRef.current);
            speechWatchdogRef.current = null;
          }
          speakNext();
        };
        utter.onend = advance;
        utter.onerror = advance;
        speechWatchdogRef.current = window.setTimeout(
          advance,
          Math.max(5500, chunkText.length * 145)
        );
        window.speechSynthesis.speak(utter);
      };
      speakNext();
    },
    []
  );

  const speakResponse = useCallback(
    async (
      replyText: string,
      replyLang: 'ur' | 'en',
      shouldAutoListenAfter: boolean,
      activeTurnId: number,
      cachedAudio?: { audioBase64: string; audioMime: string }
    ) => {
      stopAudioPlayback(false);
      manualStopRef.current = false;
      speechCancelledRef.current = false;

      if (!bargeInEnabledRef.current) {
        stopMicHardware();
      } else {
        // Keep mic stream alive solely for barge-in monitoring if already open
        if (recorderRef.current && recorderRef.current.state !== 'inactive') {
          try {
            recorderRef.current.onstop = null;
            recorderRef.current.stop();
          } catch {
            // ignore
          }
          recorderRef.current = null;
        }
        if (vadRafRef.current !== null) {
          cancelAnimationFrame(vadRafRef.current);
          vadRafRef.current = null;
        }
      }

      if (turnIdRef.current !== activeTurnId) return;
      setVoiceState('SPEAKING');
      if (bargeInEnabledRef.current && analyserRef.current) {
        startBargeInMonitor(activeTurnId);
      }

      const handleSpeechFinished = () => {
        if (turnIdRef.current !== activeTurnId) return;
        stopBargeInMonitor();
        setIsPausedAudio(false);
        bufferSourceRef.current = null;
        audioElRef.current = null;

        if (!manualStopRef.current && shouldAutoListenAfter && handsFreeActiveRef.current) {
          setVoiceState('WAITING_FOR_NEXT_QUESTION');
          followUpTimerRef.current = window.setTimeout(() => {
            followUpTimerRef.current = null;
            if (turnIdRef.current === activeTurnId && !manualStopRef.current && handsFreeActiveRef.current) {
              startListeningRef.current(true);
            } else if (turnIdRef.current === activeTurnId) {
              setVoiceState('IDLE');
            }
          }, 420);
        } else {
          setVoiceState('IDLE');
        }
      };

      try {
        let base64 = cachedAudio?.audioBase64;
        let mime = cachedAudio?.audioMime || 'audio/wav';

        if (!base64) {
          const controller = new AbortController();
          abortControllerRef.current = controller;
          const ttsRes = await fetch('/api/ai/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({ text: replyText, lang: replyLang }),
          });
          if (!ttsRes.ok) {
            throw new Error('Server TTS unavailable');
          }
          const data = (await ttsRes.json()) as { audioBase64: string; mimeType: string };
          base64 = data.audioBase64;
          mime = data.mimeType || 'audio/wav';
        }

        if (turnIdRef.current !== activeTurnId || manualStopRef.current) return;

        lastAnswerRef.current = {
          text: replyText,
          lang: replyLang,
          audioBase64: base64,
          audioMime: mime,
        };

        // Preferred playback via user-gesture-unlocked Web AudioContext (works reliably on mobile & desktop)
        const ctx = unlockPlaybackAudioContext();
        if (ctx && playbackGainRef.current) {
          try {
            if (ctx.state === 'suspended') {
              await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 350))]);
            }
            const arrayBuf = base64ToArrayBuffer(base64);
            const decoded = await ctx.decodeAudioData(arrayBuf);
            if (turnIdRef.current !== activeTurnId || manualStopRef.current) return;

            const srcNode = ctx.createBufferSource();
            srcNode.buffer = decoded;
            srcNode.connect(playbackGainRef.current);
            bufferSourceRef.current = srcNode;
            srcNode.onended = () => handleSpeechFinished();
            srcNode.start(0);
            return;
          } catch {
            // Fall through to HTMLAudioElement if decodeAudioData fails
          }
        }

        const audio = new Audio(`data:${mime};base64,${base64}`);
        audio.muted = isMutedRef.current;
        audioElRef.current = audio;
        audio.onended = handleSpeechFinished;
        audio.onerror = () => {
          speakWithBrowserSynthesis(replyText, replyLang, activeTurnId, handleSpeechFinished);
        };
        await audio.play();
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (turnIdRef.current !== activeTurnId || manualStopRef.current) return;

        lastAnswerRef.current = { text: replyText, lang: replyLang };
        speakWithBrowserSynthesis(replyText, replyLang, activeTurnId, handleSpeechFinished);
      }
    },
    [
      speakWithBrowserSynthesis,
      startBargeInMonitor,
      stopAudioPlayback,
      stopBargeInMonitor,
      stopMicHardware,
      unlockPlaybackAudioContext,
    ]
  );

  const submitVoicePayload = useCallback(
    async (payloadInput: {
      audioBase64?: string;
      mimeType?: string;
      transcript?: string;
      fallbackTranscript?: string;
    }) => {
      const myTurnId = ++turnIdRef.current;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      stopSpeechPreview();
      // Stop recorder, keep stream alive only if bargeInEnabled
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        try {
          recorderRef.current.onstop = null;
          recorderRef.current.stop();
        } catch {
          // ignore
        }
        recorderRef.current = null;
      }
      hasSpokenRef.current = false;
      if (vadRafRef.current !== null) {
        cancelAnimationFrame(vadRafRef.current);
        vadRafRef.current = null;
      }
      setAudioLevel(0);

      try {
        setVoiceState('PROCESSING');
        setStatusNote('');

        const history = historyRef.current.slice(-6).map((m) => ({
          role: m.role,
          text: m.text,
        }));

        setVoiceState('GENERATING_RESPONSE');
        const res = await fetch('/api/ai/voice-turn', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            ...payloadInput,
            preferredLang,
            city,
            history,
          }),
        });

        const payload = await res.json();
        if (turnIdRef.current !== myTurnId) return;
        if (!res.ok) {
          throw new Error(payload.error || 'Voice assistant request failed.');
        }

        setLiveTranscript('');
        liveTranscriptRef.current = '';

        const userMsg: ChatMessage = {
          id: `u-${Date.now()}`,
          role: 'user',
          text: payload.transcript,
          lang: payload.detectedLang,
        };
        const aiMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: payload.reply,
          lang: payload.detectedLang,
          sources: payload.sources,
        };
        setMessages((prev) => [...prev, userMsg, aiMsg]);

        await speakResponse(payload.reply, payload.detectedLang, true, myTurnId);
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (turnIdRef.current !== myTurnId) return;

        stopMicHardware();
        handsFreeActiveRef.current = false;
        setVoiceState('ERROR');
        setErrorMsg(
          err instanceof Error
            ? err.message
            : lang === 'ur'
            ? 'نیٹ ورک یا آواز کی شناخت میں خرابی آئی۔'
            : 'Network or speech processing error.'
        );
      }
    },
    [city, lang, preferredLang, speakResponse, stopMicHardware, stopSpeechPreview]
  );

  const startBrowserSpeechFallback = useCallback(
    (isAutoFollowUp: boolean) => {
      const win = window as unknown as {
        SpeechRecognition?: new () => BrowserSpeechRecognition;
        webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
      };
      const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
      if (!Ctor) {
        setVoiceState('ERROR');
        setErrorMsg(
          lang === 'ur'
            ? 'یہ براؤزر وائس ریکارڈنگ کو سپورٹ نہیں کرتا۔ براہ کرم نیچے تحریری سوال لکھیں۔'
            : 'This browser does not support voice capture. Please use the text box below.'
        );
        return;
      }

      stopSpeechPreview();
      liveTranscriptRef.current = '';
      setLiveTranscript('');

      const rec = new Ctor();
      speechRecRef.current = rec;
      rec.lang =
        preferredLang === 'ur'
          ? 'ur-PK'
          : preferredLang === 'en'
          ? 'en-US'
          : lang === 'ur'
          ? 'ur-PK'
          : 'en-US';
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = false;

      let submitted = false;
      let latestText = '';
      let settleTimer: number | null = null;

      const submitRecognized = (txt: string) => {
        const clean = txt.trim();
        if (!clean || submitted) return;
        submitted = true;
        if (settleTimer !== null) {
          clearTimeout(settleTimer);
          settleTimer = null;
        }
        try {
          rec.stop();
        } catch {
          // ignore
        }
        submitVoicePayload({ transcript: clean });
      };

      rec.onresult = (ev) => {
        let finalStr = '';
        let interimStr = '';
        for (let i = 0; i < ev.results.length; i += 1) {
          const item = ev.results[i] as ArrayLike<{ transcript: string }> & { isFinal?: boolean };
          const chunk = item?.[0]?.transcript || '';
          if (item.isFinal) {
            finalStr += `${chunk} `;
          } else {
            interimStr += `${chunk} `;
          }
        }
        latestText = `${finalStr}${interimStr}`.trim();
        liveTranscriptRef.current = latestText;
        setLiveTranscript(latestText);
        if (latestText) {
          setVoiceState('USER_SPEAKING');
        }
        if (finalStr.trim()) {
          submitRecognized(finalStr.trim());
        } else if (latestText) {
          if (settleTimer !== null) clearTimeout(settleTimer);
          settleTimer = window.setTimeout(() => {
            submitRecognized(latestText);
          }, 1450);
        }
      };

      rec.onerror = (ev) => {
        if (settleTimer !== null) clearTimeout(settleTimer);
        if (manualStopRef.current || submitted) return;
        handsFreeActiveRef.current = false;
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
          setVoiceState('ERROR');
          setErrorMsg(
            lang === 'ur'
              ? 'مائیکروفون کی اجازت مسترد کر دی گئی ہے۔'
              : 'Microphone permission denied. Please allow microphone access in browser settings.'
          );
        } else if (ev.error === 'audio-capture') {
          setVoiceState('ERROR');
          setErrorMsg(
            lang === 'ur'
              ? 'کوئی مائیکروفون دستیاب نہیں یا مصروف ہے۔'
              : 'No working microphone audio input was captured.'
          );
        } else if (ev.error === 'no-speech' && isAutoFollowUp) {
          setVoiceState('IDLE');
        } else {
          setVoiceState('ERROR');
          setErrorMsg(
            lang === 'ur'
              ? 'آواز سنائی نہیں دی، دوبارہ مائیک دبائیں۔'
              : 'No speech detected. Press Microphone to try again.'
          );
        }
      };

      rec.onend = () => {
        if (settleTimer !== null) clearTimeout(settleTimer);
        if (submitted || manualStopRef.current) return;
        if (latestText.trim()) {
          submitRecognized(latestText);
        } else if (isAutoFollowUp) {
          setVoiceState('IDLE');
        }
      };

      setVoiceState('LISTENING');
      try {
        rec.start();
      } catch {
        setVoiceState('ERROR');
        setErrorMsg(
          lang === 'ur'
            ? 'وائس ریکگنیشن شروع نہیں ہو سکی۔'
            : 'Could not start browser speech recognition.'
        );
      }
    },
    [lang, preferredLang, stopSpeechPreview, submitVoicePayload]
  );

  const attachVadAudioGraph = useCallback((stream: MediaStream) => {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) {
      throw new Error('Web Audio API is unavailable in this browser.');
    }
    const ctx = new AudioContextCtor();
    vadCtxRef.current = ctx;
    const srcNode = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    // Connect through a zero-gain sink to destination so Chrome/Safari/Android always advance the render graph
    const silentGain = ctx.createGain();
    silentGain.gain.value = 0;
    srcNode.connect(analyser);
    analyser.connect(silentGain);
    silentGain.connect(ctx.destination);
    vadSilentGainRef.current = silentGain;
    analyserRef.current = analyser;
    return { ctx, analyser };
  }, []);

  const startLiveSpeechPreview = useCallback(() => {
    if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
    const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobileDevice) return; // Avoid mobile dual-capture mic contention alongside MediaRecorder

    const win = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!Ctor) return;

    stopSpeechPreview();
    liveTranscriptRef.current = '';
    setLiveTranscript('');

    try {
      const rec = new Ctor();
      rec.lang =
        preferredLang === 'ur'
          ? 'ur-PK'
          : preferredLang === 'en'
          ? 'en-US'
          : lang === 'ur'
          ? 'ur-PK'
          : 'en-US';
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = true;

      rec.onresult = (ev) => {
        let finalStr = '';
        let interimStr = '';
        for (let i = 0; i < ev.results.length; i += 1) {
          const item = ev.results[i] as ArrayLike<{ transcript: string }> & { isFinal?: boolean };
          const chunk = item?.[0]?.transcript || '';
          if (item.isFinal) {
            finalStr += `${chunk} `;
          } else {
            interimStr += `${chunk} `;
          }
        }
        const combined = `${finalStr}${interimStr}`.trim();
        if (combined) {
          liveTranscriptRef.current = combined;
          setLiveTranscript(combined);
        }
      };

      // Non-fatal preview: never interrupt MediaRecorder on preview error
      rec.onerror = () => {};
      rec.onend = () => {
        if (speechRecRef.current === rec) {
          speechRecRef.current = null;
        }
      };

      speechRecRef.current = rec;
      rec.start();
    } catch {
      speechRecRef.current = null;
    }
  }, [lang, preferredLang, stopSpeechPreview]);

  const startListening = useCallback(
    async (isAutoFollowUp = false) => {
      setErrorMsg('');
      setStatusNote('');
      setLiveTranscript('');
      liveTranscriptRef.current = '';
      hasSpokenRef.current = false;
      unlockPlaybackAudioContext();
      stopAudioPlayback(false);
      manualStopRef.current = false;
      handsFreeActiveRef.current = true;

      if (typeof window !== 'undefined' && !window.isSecureContext) {
        handsFreeActiveRef.current = false;
        setVoiceState('ERROR');
        setErrorMsg(
          lang === 'ur'
            ? 'مائیکروفون استعمال کرنے کے لیے محفوظ HTTPS کنکشن ضروری ہے۔'
            : 'Microphone permission requires a secure HTTPS connection (or localhost).'
        );
        return;
      }

      const isAndroid = typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent);
      const win = window as unknown as {
        SpeechRecognition?: new () => BrowserSpeechRecognition;
        webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
      };
      const hasSpeechApi = Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);

      // On Android with explicit Urdu/English selection, native SpeechRecognition avoids hardware contention
      if (isAndroid && hasSpeechApi && (preferredLang === 'ur' || preferredLang === 'en')) {
        stopMicHardware();
        startBrowserSpeechFallback(isAutoFollowUp);
        return;
      }

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        startBrowserSpeechFallback(isAutoFollowUp);
        return;
      }

      if (typeof MediaRecorder === 'undefined') {
        startBrowserSpeechFallback(isAutoFollowUp);
        return;
      }

      const acquireMicStream = async () => {
        try {
          return await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              autoGainControl: true,
            },
          });
        } catch (err) {
          const name = err instanceof DOMException ? err.name : '';
          if (name === 'OverconstrainedError' || name === 'ConstraintNotSatisfiedError') {
            return await navigator.mediaDevices.getUserMedia({ audio: true });
          }
          throw err;
        }
      };

      try {
        // Reuse existing active stream if healthy (avoids repeated mobile mic permission prompts!)
        let stream = streamRef.current;
        const hasLiveTrack = stream?.getAudioTracks().some((tr) => tr.readyState === 'live' && tr.enabled);
        if (!stream || !hasLiveTrack) {
          stopMicHardware();
          stream = await acquireMicStream();
          streamRef.current = stream;
        }

        if (!vadCtxRef.current || vadCtxRef.current.state === 'closed') {
          attachVadAudioGraph(stream);
        }
        if (vadCtxRef.current && vadCtxRef.current.state === 'suspended') {
          await Promise.race([
            vadCtxRef.current.resume(),
            new Promise((r) => setTimeout(r, 350)),
          ]);
        }

        const candidateMimes = [
          'audio/webm;codecs=opus',
          'audio/webm',
          'audio/mp4',
          'audio/ogg;codecs=opus',
        ];
        const chosenMime =
          candidateMimes.find((m) => {
            try {
              return MediaRecorder.isTypeSupported(m);
            } catch {
              return false;
            }
          }) || '';

        let recorder: MediaRecorder;
        try {
          recorder = chosenMime
            ? new MediaRecorder(stream, { mimeType: chosenMime })
            : new MediaRecorder(stream);
          recorder.start(200);
        } catch {
          stopMicHardware();
          stream = await acquireMicStream();
          streamRef.current = stream;
          const { ctx } = attachVadAudioGraph(stream);
          if (ctx.state === 'suspended') {
            await Promise.race([ctx.resume(), new Promise((r) => setTimeout(r, 350))]);
          }
          recorder = chosenMime
            ? new MediaRecorder(stream, { mimeType: chosenMime })
            : new MediaRecorder(stream);
          recorder.start(200);
        }

        const activeAnalyser = analyserRef.current!;
        recorderRef.current = recorder;
        chunksRef.current = [];

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
        };

        let hasSpoken = false;

        recorder.onstop = async () => {
          stopSpeechPreview();
          const backupText = liveTranscriptRef.current.trim();
          if (manualStopRef.current || (!hasSpoken && !backupText)) return;

          const finalMime = recorder.mimeType || chosenMime || 'audio/webm';
          const blob = new Blob(chunksRef.current, { type: finalMime });
          if (blob.size < 900 && !backupText) {
            if (isAutoFollowUp) {
              handsFreeActiveRef.current = false;
              stopMicHardware();
              setVoiceState('IDLE');
            } else {
              setVoiceState('ERROR');
              setErrorMsg(
                lang === 'ur'
                  ? 'آواز بہت کمزور تھی۔ براہ کرم مائیک کے قریب بولیں۔'
                  : 'Audio was too quiet. Please speak clearly near your microphone.'
              );
            }
            return;
          }

          try {
            const audioBase64 = blob.size >= 900 ? await blobToBase64(blob) : undefined;
            await submitVoicePayload({
              audioBase64,
              mimeType: audioBase64 ? finalMime : undefined,
              fallbackTranscript: backupText || undefined,
            });
          } catch (err: unknown) {
            setVoiceState('ERROR');
            setErrorMsg(err instanceof Error ? err.message : 'Could not encode audio.');
          }
        };

        setVoiceState('LISTENING');
        startLiveSpeechPreview();

        // Adaptive Voice Activity & Silence Detection
        const dataArray = new Uint8Array(activeAnalyser.fftSize);
        let silenceStartedAt = 0;
        let speechFrames = 0;
        const listenStartedAt = performance.now();
        let noiseFloorSamples = 0;
        let noiseFloorAccum = 0;
        let speechThreshold = 0.011;
        let maxObservedRms = 0;
        let silentWarned = false;

        const CALIBRATION_MS = 380;
        const SILENCE_MS = 1350;
        const NO_SPEECH_TIMEOUT_MS = isAutoFollowUp ? 14000 : 12000;

        const tick = () => {
          if (!analyserRef.current || !recorderRef.current || recorderRef.current.state !== 'recording') {
            return;
          }
          analyserRef.current.getByteTimeDomainData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i += 1) {
            const v = (dataArray[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / dataArray.length);
          if (rms > maxObservedRms) maxObservedRms = rms;
          setAudioLevel(Math.min(100, Math.round(rms * 520)));

          const now = performance.now();
          if (!hasSpoken && now - listenStartedAt < CALIBRATION_MS && rms < 0.025) {
            noiseFloorAccum += rms;
            noiseFloorSamples += 1;
            const avgNoise = noiseFloorAccum / Math.max(1, noiseFloorSamples);
            speechThreshold = Math.min(0.024, Math.max(0.0065, avgNoise * 2.1));
          }

          if (!hasSpoken && !silentWarned && now - listenStartedAt > 3000 && maxObservedRms < 0.0005) {
            silentWarned = true;
            setStatusNote(
              lang === 'ur'
                ? 'مائیکروفون سے ابھی آواز موصول نہیں ہو رہی — براہ کرم چیک کریں کہ مائیک میوٹ تو نہیں۔'
                : 'No microphone audio signal received yet — please check that your microphone is not muted.'
            );
          }

          if (rms >= speechThreshold) {
            speechFrames += 1;
            if (!hasSpoken && speechFrames >= 3) {
              hasSpoken = true;
              hasSpokenRef.current = true;
              setStatusNote('');
              setVoiceState('USER_SPEAKING');
            }
            silenceStartedAt = 0;
          } else if (hasSpoken) {
            if (silenceStartedAt === 0) {
              silenceStartedAt = now;
            } else if (now - silenceStartedAt >= SILENCE_MS) {
              if (recorderRef.current && recorderRef.current.state === 'recording') {
                recorderRef.current.stop();
              }
              return;
            }
          } else if (now - listenStartedAt > NO_SPEECH_TIMEOUT_MS) {
            if (liveTranscriptRef.current.trim()) {
              if (recorderRef.current && recorderRef.current.state === 'recording') {
                recorderRef.current.stop();
              }
              return;
            }
            manualStopRef.current = true;
            handsFreeActiveRef.current = false;
            stopMicHardware();
            if (isAutoFollowUp) {
              setVoiceState('IDLE');
              setStatusNote(
                lang === 'ur'
                  ? 'خاموشی کے باعث گفتگو روکی گئی — اگلا سوال پوچھنے کے لیے مائیک دبائیں۔'
                  : 'Conversation paused after silence — tap Microphone anytime to continue.'
              );
            } else {
              setVoiceState('ERROR');
              setErrorMsg(
                lang === 'ur'
                  ? 'کوئی آواز نہیں سنی گئی۔ دوبارہ بولنے کے لیے مائیک بٹن دبائیں۔'
                  : 'No speech detected. Press Microphone to try again.'
              );
            }
            return;
          }

          vadRafRef.current = requestAnimationFrame(tick);
        };

        vadRafRef.current = requestAnimationFrame(tick);
      } catch (err: unknown) {
        handsFreeActiveRef.current = false;
        stopMicHardware();
        const name = err instanceof DOMException ? err.name : '';
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setVoiceState('ERROR');
          setErrorMsg(
            lang === 'ur'
              ? 'مائیکروفون کی اجازت مسترد کر دی گئی ہے۔ براہ کرم براؤزر سیٹنگز سے اجازت دیں یا تحریری سوال لکھیں۔'
              : 'Microphone permission denied. Please allow microphone access in your browser settings or type below.'
          );
        } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
          setVoiceState('ERROR');
          setErrorMsg(
            lang === 'ur'
              ? 'کوئی مائیکروفون دستیاب نہیں ہے۔ آپ نیچے ٹیکسٹ باکس میں سوال لکھ سکتے ہیں۔'
              : 'No microphone hardware found. You can still type questions below.'
          );
        } else if (name === 'NotReadableError' || name === 'TrackStartError') {
          setVoiceState('ERROR');
          setErrorMsg(
            lang === 'ur'
              ? 'مائیکروفون اس وقت کسی دوسری ایپ میں استعمال ہو رہا ہے۔'
              : 'Microphone is busy or used by another application.'
          );
        } else if (hasSpeechApi) {
          startBrowserSpeechFallback(isAutoFollowUp);
        } else {
          setVoiceState('ERROR');
          setErrorMsg(
            lang === 'ur'
              ? 'مائیکروفون شروع نہیں ہو سکا۔'
              : 'Could not access microphone.'
          );
        }
      }
    },
    [
      attachVadAudioGraph,
      lang,
      preferredLang,
      startBrowserSpeechFallback,
      startLiveSpeechPreview,
      stopAudioPlayback,
      stopMicHardware,
      stopSpeechPreview,
      submitVoicePayload,
      unlockPlaybackAudioContext,
    ]
  );

  useEffect(() => {
    startListeningRef.current = startListening;
  }, [startListening]);

  const handlePrimaryMicPress = () => {
    if (voiceState === 'LISTENING' || voiceState === 'USER_SPEAKING') {
      // If the user has already spoken and taps to finish early, submit the captured speech immediately
      if (
        (hasSpokenRef.current || liveTranscriptRef.current.trim()) &&
        recorderRef.current &&
        recorderRef.current.state === 'recording'
      ) {
        manualStopRef.current = false;
        recorderRef.current.stop();
        return;
      }
      if (liveTranscriptRef.current.trim()) {
        const textToSubmit = liveTranscriptRef.current.trim();
        stopMicHardware();
        submitVoicePayload({ transcript: textToSubmit });
        return;
      }
      abortActiveRequests();
      manualStopRef.current = true;
      handsFreeActiveRef.current = false;
      stopMicHardware();
      setLiveTranscript('');
      setVoiceState('IDLE');
      return;
    }
    if (voiceState === 'SPEAKING' || voiceState === 'WAITING_FOR_NEXT_QUESTION') {
      // Manual Interrupt: stop AI playback immediately & start listening for new question!
      abortActiveRequests();
      stopAudioPlayback(false);
      startListening(false);
      return;
    }
    startListening(false);
  };

  const handleSendText = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = textInput.trim();
    if (!q) return;
    setErrorMsg('');
    setStatusNote('');
    setTextInput('');
    unlockPlaybackAudioContext();
    abortActiveRequests();
    stopMicHardware();
    stopAudioPlayback(true);

    const myTurnId = ++turnIdRef.current;
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const hasUrdu = /[\u0600-\u06FF]/.test(q);
    const provisionalLang: 'ur' | 'en' = preferredLang === 'auto' ? (hasUrdu ? 'ur' : 'en') : preferredLang;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: q,
      lang: provisionalLang,
    };
    setMessages((prev) => [...prev, userMsg]);
    setVoiceState('GENERATING_RESPONSE');

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: q,
          lang: preferredLang,
          city,
          history: historyRef.current.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const payload = await res.json();
      if (turnIdRef.current !== myTurnId) return;
      if (!res.ok) throw new Error(payload.error || 'AI service unavailable.');

      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: payload.reply,
        lang: payload.detectedLang,
        sources: payload.sources,
      };
      setMessages((prev) => [...prev, aiMsg]);
      await speakResponse(payload.reply, payload.detectedLang, false, myTurnId);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (turnIdRef.current !== myTurnId) return;
      setVoiceState('ERROR');
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach AI Assistant.');
    }
  };

  const handleRepeatAnswer = async () => {
    const last = lastAnswerRef.current;
    if (!last) return;
    unlockPlaybackAudioContext();
    abortActiveRequests();
    const myTurnId = ++turnIdRef.current;
    await speakResponse(
      last.text,
      last.lang,
      false,
      myTurnId,
      last.audioBase64
        ? { audioBase64: last.audioBase64, audioMime: last.audioMime || 'audio/wav' }
        : undefined
    );
  };

  const handlePauseAudio = () => {
    if (playbackCtxRef.current && playbackCtxRef.current.state === 'running' && bufferSourceRef.current) {
      playbackCtxRef.current.suspend().catch(() => {});
      setIsPausedAudio(true);
    } else if (audioElRef.current && !audioElRef.current.paused) {
      audioElRef.current.pause();
      setIsPausedAudio(true);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
      setIsPausedAudio(true);
    }
  };

  const handleResumeAudio = () => {
    if (playbackCtxRef.current && playbackCtxRef.current.state === 'suspended') {
      playbackCtxRef.current.resume().catch(() => {});
      setIsPausedAudio(false);
    } else if (audioElRef.current && audioElRef.current.paused) {
      audioElRef.current.play().catch(() => {});
      setIsPausedAudio(false);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
      setIsPausedAudio(false);
    }
  };

  const samplePrompts =
    lang === 'ur'
      ? [
          'پالک میں کتنے وٹامنز اور آئرن ہوتا ہے؟',
          'آج لاہور میں آلو اور ٹماٹر کی قیمت کیا ہے؟',
          'معدے کی تیزابیت میں کون سی غذائیں بہتر ہیں؟',
        ]
      : [
          'How much iron and vitamin K is in 100g spinach?',
          'What is the price of tomatoes and apples in Lahore?',
          'What foods are gentle for gastritis and acid reflux?',
        ];

  const isMicActive = voiceState === 'LISTENING' || voiceState === 'USER_SPEAKING';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t(UI_TEXT.voice.title, lang)}</h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">{t(UI_TEXT.voice.subtitle, lang)}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={preferredLang}
            onChange={(e) => setPreferredLang(e.target.value as 'auto' | 'ur' | 'en')}
            aria-label="Voice assistant language mode"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium"
          >
            <option value="auto">{lang === 'ur' ? 'خودکار (اردو / English)' : 'Auto-Detect (Urdu & English)'}</option>
            <option value="ur">{lang === 'ur' ? 'صرف اردو' : 'Urdu Only'}</option>
            <option value="en">{lang === 'ur' ? 'صرف انگریزی' : 'English Only'}</option>
          </select>
          <select
            value={city}
            onChange={(e) => onChangeCity(e.target.value as PakistaniCity)}
            aria-label="Market price city"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium"
          >
            {PAKISTANI_CITIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Voice Console */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="relative flex items-center justify-center">
            {isMicActive && (
              <span
                className="absolute rounded-full bg-sky-400/25 transition-transform duration-150"
                style={{
                  width: `${96 + audioLevel * 0.55}px`,
                  height: `${96 + audioLevel * 0.55}px`,
                }}
              />
            )}
            <button
              type="button"
              onClick={handlePrimaryMicPress}
              disabled={voiceState === 'PROCESSING' || voiceState === 'GENERATING_RESPONSE'}
              aria-label={
                isMicActive
                  ? 'Stop Microphone'
                  : voiceState === 'SPEAKING'
                  ? 'Interrupt and Speak New Question'
                  : 'Start Microphone'
              }
              className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-colors shadow-lg ${
                isMicActive
                  ? 'bg-rose-600 hover:bg-rose-500 text-white'
                  : voiceState === 'SPEAKING'
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
              } disabled:opacity-60`}
            >
              {isMicActive ? (
                <MicOff className="w-9 h-9" />
              ) : voiceState === 'SPEAKING' ? (
                <Volume2 className="w-9 h-9" />
              ) : (
                <Mic className="w-9 h-9" />
              )}
            </button>
          </div>

          <div>
            <p className="text-base font-bold text-sky-300">
              {voiceState === 'SPEAKING' && bargeInEnabled
                ? lang === 'ur'
                  ? 'جواب سنایا جا رہا ہے — نیا سوال پوچھنے کے لیے بولیں یا کلک کریں'
                  : 'Speaking Answer — Speak anytime or tap to interrupt'
                : t(UI_TEXT.voice.states[voiceState], lang)}
            </p>
            <p className="text-xs text-slate-300 mt-1">
              {lang === 'ur'
                ? 'کوئی Send بٹن دبانے کی ضرورت نہیں — بولنا ختم ہوتے ہی خودکار جواب آئے گا'
                : 'No Send button needed for voice — pause briefly after speaking to auto-submit.'}
            </p>
          </div>

          {/* Live Microphone Input Level & Recognized Speech Preview */}
          {isMicActive && (
            <div className="w-full max-w-md space-y-2 pt-1">
              <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-100 ${
                    audioLevel > 5 ? 'bg-emerald-400' : 'bg-sky-400'
                  }`}
                  style={{ width: `${Math.max(2, audioLevel)}%` }}
                />
              </div>
              {liveTranscript && (
                <div
                  dir={/[\u0600-\u06FF]/.test(liveTranscript) ? 'rtl' : 'ltr'}
                  className="bg-slate-800/90 border border-sky-500/40 rounded-xl px-4 py-2.5 text-sm text-sky-100"
                >
                  <span className="text-[11px] text-sky-300 font-semibold me-2">
                    {lang === 'ur' ? 'سنا جانے والا سوال:' : 'Recognized speech:'}
                  </span>
                  {liveTranscript}
                </div>
              )}
            </div>
          )}

          {/* Live Playback, Mute & Session Controls */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {voiceState === 'SPEAKING' && (
              <>
                {!isPausedAudio ? (
                  <button
                    type="button"
                    onClick={handlePauseAudio}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium"
                  >
                    <Pause className="w-3.5 h-3.5" />
                    {lang === 'ur' ? 'آواز روکیں' : 'Pause Audio'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResumeAudio}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium"
                  >
                    <Play className="w-3.5 h-3.5" />
                    {lang === 'ur' ? 'جاری رکھیں' : 'Resume Audio'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    abortActiveRequests();
                    stopAudioPlayback(true);
                    stopMicHardware();
                    setVoiceState('IDLE');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-700 hover:bg-rose-600 text-xs font-medium"
                >
                  <Square className="w-3.5 h-3.5" />
                  {lang === 'ur' ? 'آواز بند کریں' : 'Stop Audio'}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium ${
                isMuted ? 'bg-amber-700 hover:bg-amber-600' : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              {isMuted
                ? lang === 'ur'
                  ? 'آواز میوٹ ہے'
                  : 'Unmute Audio'
                : lang === 'ur'
                ? 'آواز میوٹ کریں'
                : 'Mute Audio'}
            </button>

            <button
              type="button"
              onClick={() => setBargeInEnabled((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium"
            >
              {bargeInEnabled
                ? lang === 'ur'
                  ? 'مداخلت (Barge-In): آن'
                  : 'Voice Interrupt: On'
                : lang === 'ur'
                ? 'مداخلت (Barge-In): آف'
                : 'Voice Interrupt: Off'}
            </button>

            {lastAnswerRef.current && voiceState !== 'SPEAKING' && (
              <button
                type="button"
                onClick={handleRepeatAnswer}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {lang === 'ur' ? 'جواب دوبارہ سنیں' : 'Repeat Answer'}
              </button>
            )}

            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  abortActiveRequests();
                  stopAudioPlayback(true);
                  stopMicHardware();
                  setMessages([]);
                  lastAnswerRef.current = null;
                  setErrorMsg('');
                  setStatusNote('');
                  setLiveTranscript('');
                  setVoiceState('IDLE');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {lang === 'ur' ? 'گفتگو صاف کریں' : 'Clear Conversation'}
              </button>
            )}
          </div>
        </div>

        {statusNote && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-3.5 text-xs text-slate-200 text-center">
            {statusNote}
          </div>
        )}

        {errorMsg && (
          <div className="bg-rose-950/70 border border-rose-700 rounded-xl p-3.5 text-xs text-rose-100">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {samplePrompts.map((sp) => (
          <button
            key={sp}
            type="button"
            onClick={() => setTextInput(sp)}
            className="px-3.5 py-2 rounded-lg bg-white border border-slate-300 hover:border-sky-500 text-xs text-slate-800"
          >
            {sp}
          </button>
        ))}
      </div>

      {/* Transcript & Conversation Log */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 min-h-[260px]">
        {messages.length === 0 ? (
          <p className="text-sm text-slate-500 text-center py-10">
            {lang === 'ur'
              ? 'مائیک بٹن دبائیں یا نیچے سوال لکھیں — اردو سوال کا جواب اردو میں اور انگریزی سوال کا جواب انگریزی میں ملے گا۔'
              : 'Press the microphone button to speak, or type a question below. Urdu questions receive Urdu replies; English questions receive English replies.'}
          </p>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              dir={m.lang === 'ur' ? 'rtl' : 'ltr'}
              className={`p-4 rounded-xl border ${
                m.role === 'user'
                  ? 'bg-sky-50 border-sky-200 ms-8'
                  : 'bg-slate-50 border-slate-200 me-8'
              }`}
            >
              <p className="text-[11px] font-semibold text-slate-500 mb-1">
                {m.role === 'user'
                  ? m.lang === 'ur'
                    ? 'آپ کا سوال'
                    : 'Your Question'
                  : m.lang === 'ur'
                  ? 'ڈاکٹر اینڈ پیشنٹ AI اسسٹنٹ'
                  : 'DOCTOR & PATIENT AI Assistant'}
              </p>
              <p className="text-sm text-slate-900 leading-relaxed whitespace-pre-line">{m.text}</p>
              {m.sources && m.sources.length > 0 && (
                <p className="text-[11px] text-slate-500 mt-2">
                  {m.lang === 'ur' ? 'تصدیق شدہ مآخذ:' : 'Grounded Sources:'}{' '}
                  {m.sources.map(formatSourceLabel).join(' · ')}
                </p>
              )}
            </div>
          ))
        )}
      </div>

      {/* Text Fallback Bar */}
      <form onSubmit={handleSendText} className="flex gap-2">
        <input
          type="text"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          placeholder={
            lang === 'ur'
              ? 'یا یہاں اردو یا انگریزی میں سوال لکھیں...'
              : 'Or type a health, nutrition, or food price question in English or Urdu...'
          }
          className="flex-1 px-4 py-3 rounded-xl border border-slate-300 bg-white text-sm"
        />
        <button
          type="submit"
          disabled={voiceState === 'GENERATING_RESPONSE' || !textInput.trim()}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold disabled:opacity-50"
        >
          <Send className="w-4 h-4" />
          {lang === 'ur' ? 'پوچھیں' : 'Ask'}
        </button>
      </form>

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-xs text-amber-950">
        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" />
        <div className="space-y-1">
          <p>{t(UI_TEXT.disclaimer.text, lang)}</p>
          <p className="font-medium">{t(UI_TEXT.disclaimer.emergency, lang)}</p>
        </div>
      </div>
    </div>
  );
};
