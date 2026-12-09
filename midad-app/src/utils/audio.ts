import type {
  AgeDirectionId,
  DialogueSpeakerConfig,
  MoodId,
  PaceId,
  PersonaId,
} from "../types/tts";
import { TtsFailure, synthesizeDialogue, synthesizeSpeech } from "./geminiTts";

export const SILENT_WAV_DATA_URI =
  "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

export function unlockAudioElement(el: HTMLAudioElement | null): void {
  if (!el) return;
  try {
    el.dataset.priming = "1";
    el.src = SILENT_WAV_DATA_URI;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Ignore priming rejection; real playback will still surface fallback UI if blocked
      });
    }
  } catch {
    // Ignore browser sync exceptions during priming
  }
}

export class TtsRequestError extends Error {
  status: number;
  code: string;
  retryAfterSeconds?: number;
  limitScope?: "daily" | "minute";

  constructor(
    message: string,
    status = 500,
    code = "SERVER_ERROR",
    retryAfterSeconds?: number,
    limitScope?: "daily" | "minute"
  ) {
    super(message);
    this.name = "TtsRequestError";
    this.status = status;
    this.code = code;
    this.retryAfterSeconds = retryAfterSeconds;
    this.limitScope = limitScope;
  }
}

export function base64ToWavBlobUrl(base64Audio: string, mimeType = "audio/wav"): string {
  const binaryString = atob(base64Audio);
  const length = binaryString.length;
  const bytes = new Uint8Array(length);
  for (let i = 0; i < length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType });
  return URL.createObjectURL(blob);
}

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "00:00";
  }
  const totalSec = Math.floor(seconds);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function formatCountdown(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) {
    return "00:00";
  }
  const totalSec = Math.ceil(seconds);
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function downloadAudioUrl(audioUrl: string, filename: string): void {
  const safeName = (filename.trim() || "voice-recording").replace(/[\\/:*?"<>|]/g, "_");
  const link = document.createElement("a");
  link.href = audioUrl;
  link.download = safeName.endsWith(".wav") ? safeName : `${safeName}.wav`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function toRequestError(err: unknown, fallback: string): TtsRequestError {
  if (err instanceof TtsFailure) {
    const { message, status, code, retryAfterSeconds, limitScope } = err.info;
    return new TtsRequestError(message || fallback, status, code, retryAfterSeconds, limitScope);
  }
  return new TtsRequestError(fallback);
}

// Speech is generated in the browser with the visitor's own Gemini key
// (see geminiTts.ts); there is no /api server on GitHub Pages.
export async function requestSpeechAudio(params: {
  text: string;
  personaId: PersonaId;
  ageDirectionId?: AgeDirectionId;
  moodId: MoodId;
  paceId: PaceId;
  customDirection?: string;
}): Promise<{ audioUrl: string; durationSec: number }> {
  try {
    return await synthesizeSpeech(params);
  } catch (err) {
    throw toRequestError(err, "حدث خطأ أثناء توليد الصوت.");
  }
}

export async function requestDialogueAudio(params: {
  speakerA: DialogueSpeakerConfig;
  speakerB: DialogueSpeakerConfig;
  paceId: PaceId;
  turns: Array<{ speaker: "A" | "B"; text: string }>;
}): Promise<{ audioUrl: string; durationSec: number }> {
  try {
    return await synthesizeDialogue(params);
  } catch (err) {
    throw toRequestError(err, "حدث خطأ أثناء توليد الحوار الصوتي.");
  }
}
