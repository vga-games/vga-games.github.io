// Browser port of the original AI Studio server (server.ts): builds the voice
// direction for each persona and calls Gemini TTS straight from the page with
// the visitor's own API key.

import { GoogleGenAI } from "@google/genai";
import { getApiKey, requestApiKeyDialog } from "./apiKey";

const TTS_MODEL = "gemini-3.8-flash-tts";
const MAX_CHARS = 3000;
const MAX_TURNS = 30;

export interface TtsErrorInfo {
  status: number;
  code: string;
  message: string;
  retryAfterSeconds?: number;
  limitScope?: "daily" | "minute";
}

export class TtsFailure extends Error {
  info: TtsErrorInfo;
  constructor(info: TtsErrorInfo) {
    super(info.message);
    this.info = info;
  }
}

interface PersonaVoiceConfig {
  voiceName: string;
  baseStyle: string;
  defaultAgeStyle: string;
}

const PERSONA_MAP: Record<string, PersonaVoiceConfig> = {
  layla: {
    voiceName: "Zephyr",
    defaultAgeStyle: "a sweet 7-year-old young girl with a bright, innocent childlike voice",
    baseStyle: "warm articulation, gentle enthusiasm, natural youthful phrasing",
  },
  salma: {
    voiceName: "Kore",
    defaultAgeStyle: "a calm 8-year-old young girl with a soft, soothing childlike voice",
    baseStyle: "gentle bedtime storytelling cadence, tender and peaceful",
  },
  noor: {
    voiceName: "Zephyr",
    defaultAgeStyle: "a curious, playful 6-year-old little girl with a light, cheerful childlike voice",
    baseStyle: "lively, bright, expressive pronunciation",
  },
  adam: {
    voiceName: "Puck",
    defaultAgeStyle: "an energetic 8-year-old young boy with a clear, friendly childlike voice",
    baseStyle: "curious, lively storytelling energy",
  },
  yasmin: {
    voiceName: "Kore",
    defaultAgeStyle: "a warm, confident 30-year-old adult woman",
    baseStyle: "affectionate, soothing, polished studio voiceover delivery",
  },
  mariam: {
    voiceName: "Zephyr",
    defaultAgeStyle: "a poised 28-year-old female broadcaster",
    baseStyle: "crisp diction, balanced pacing, articulate presenter clarity",
  },
  karim: {
    voiceName: "Puck",
    defaultAgeStyle: "an upbeat, approachable 25-year-old young man",
    baseStyle: "conversational, modern, engaging clarity",
  },
  tariq: {
    voiceName: "Charon",
    defaultAgeStyle: "a dignified, wise 45-year-old mature man",
    baseStyle: "deep, resonant, composed and thoughtful delivery",
  },
  fares: {
    voiceName: "Fenrir",
    defaultAgeStyle: "an authoritative 38-year-old male news anchor and documentary narrator",
    baseStyle: "commanding presence, crisp formal articulation, strong broadcast projection",
  },
};

const AGE_DIRECTION_MAP: Record<string, string> = {
  auto: "",
  child: "sounding strictly like a young 6 to 8 year old child with a youthful, innocent timbre",
  youth: "sounding like an energetic young adult in their early 20s",
  adult: "sounding like a balanced, mature adult in their 30s",
  senior: "sounding like a dignified, calm, experienced older adult in their 50s",
};

const MOOD_STYLE_MAP: Record<string, string> = {
  natural: "natural everyday reading rhythm with clear articulation",
  storytelling: "imaginative storybook narration with expressive pauses and wonder",
  cheerful: "smiling, joyful, upbeat tone",
  calm: "soft, peaceful, warm, soothing tone",
  news: "formal news broadcast anchor tone, steady, authoritative, and clear",
  energetic: "high-energy, persuasive, vibrant promotional delivery",
  educational: "clear, patient, articulate instructional tone",
};

const PACE_STYLE_MAP: Record<string, string> = {
  slow: "speaking slowly and very clearly",
  normal: "speaking at a comfortable natural pace",
  brisk: "speaking at a slightly lively, energetic pace",
};

const PAUSE_TOKEN_REGEX = /\{\{pause:(250|500|1000)\}\}/g;

// ---------- WAV helpers ----------

interface PcmAudio {
  sampleRate: number;
  channels: number;
  bitsPerSample: number;
  pcm: Uint8Array;
}

function ascii(bytes: Uint8Array, start: number, end: number): string {
  return String.fromCharCode(...bytes.subarray(start, end));
}

function sampleRateFromMime(mimeType: string | undefined): number {
  const match = mimeType?.match(/rate=(\d+)/i);
  return match ? Number(match[1]) : 24000;
}

/** Accepts either a WAV file or raw 16-bit PCM (audio/L16) and returns PCM. */
function toPcm(bytes: Uint8Array, mimeType?: string): PcmAudio {
  const fallback: PcmAudio = {
    sampleRate: sampleRateFromMime(mimeType),
    channels: 1,
    bitsPerSample: 16,
    pcm: bytes,
  };
  if (bytes.length < 44 || ascii(bytes, 0, 4) !== "RIFF" || ascii(bytes, 8, 12) !== "WAVE") {
    return fallback;
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 12;
  let channels = 1;
  let sampleRate = 24000;
  let bitsPerSample = 16;
  while (offset + 8 <= bytes.length) {
    const chunkId = ascii(bytes, offset, offset + 4);
    const chunkSize = view.getUint32(offset + 4, true);
    const dataStart = offset + 8;
    if (chunkId === "fmt " && dataStart + 16 <= bytes.length) {
      channels = view.getUint16(dataStart + 2, true);
      sampleRate = view.getUint32(dataStart + 4, true);
      bitsPerSample = view.getUint16(dataStart + 14, true);
    } else if (chunkId === "data") {
      const dataEnd = Math.min(bytes.length, dataStart + chunkSize);
      return { sampleRate, channels, bitsPerSample, pcm: bytes.subarray(dataStart, dataEnd) };
    }
    offset = dataStart + chunkSize + (chunkSize % 2);
  }
  return { sampleRate, channels, bitsPerSample, pcm: bytes.subarray(44) };
}

function buildWav(audio: PcmAudio): Uint8Array {
  const { pcm, sampleRate, channels, bitsPerSample } = audio;
  const blockAlign = (channels * bitsPerSample) / 8;
  const out = new Uint8Array(44 + pcm.length);
  const view = new DataView(out.buffer);
  const write = (at: number, s: string) => {
    for (let i = 0; i < s.length; i++) out[at + i] = s.charCodeAt(i);
  };
  write(0, "RIFF");
  view.setUint32(4, 36 + pcm.length, true);
  write(8, "WAVE");
  write(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  write(36, "data");
  view.setUint32(40, pcm.length, true);
  out.set(pcm, 44);
  return out;
}

function durationOf(audio: PcmAudio): number {
  const bytesPerSecond = audio.sampleRate * audio.channels * (audio.bitsPerSample / 8);
  return bytesPerSecond > 0 ? Number((audio.pcm.length / bytesPerSecond).toFixed(2)) : 0;
}

function base64ToBytes(base64: string): Uint8Array {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function concatBytes(pieces: Uint8Array[]): Uint8Array {
  const total = pieces.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let at = 0;
  for (const p of pieces) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

function wavResult(audio: PcmAudio): { audioUrl: string; durationSec: number } {
  const blob = new Blob([buildWav(audio) as BlobPart], { type: "audio/wav" });
  return { audioUrl: URL.createObjectURL(blob), durationSec: durationOf(audio) };
}

// ---------- errors ----------

function extractRetryDelaySeconds(raw: string): number | undefined {
  const jsonDelay = raw.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/i);
  if (jsonDelay) return Math.max(1, Math.ceil(Number(jsonDelay[1])));
  const textDelay = raw.match(/retry\s+in\s+(\d+(?:\.\d+)?)\s*s/i);
  if (textDelay) return Math.max(1, Math.ceil(Number(textDelay[1])));
  return undefined;
}

function describeError(err: unknown): TtsErrorInfo {
  if (err instanceof TtsFailure) return err.info;
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  const status = (err as { status?: number } | null)?.status;

  if (
    (status === 400 && lower.includes("api key")) ||
    status === 401 ||
    status === 403 ||
    lower.includes("api_key_invalid") ||
    lower.includes("permission_denied")
  ) {
    return {
      status: 403,
      code: "AUTH_ERROR",
      message: "مفتاح Gemini API غير صالح أو غير مفعّل. افتح إعدادات المفتاح (أيقونة المفتاح أعلى الصفحة) وتحقق منه.",
    };
  }
  if (status === 429 || lower.includes("resource_exhausted") || lower.includes("quota")) {
    const isDaily =
      lower.includes("per_day") ||
      lower.includes("perday") ||
      lower.includes("daily") ||
      lower.includes("requests_per_day");
    const retryAfterSeconds = extractRetryDelaySeconds(raw) ?? (isDaily ? 3600 : 60);
    return {
      status: 429,
      code: "RATE_LIMIT",
      retryAfterSeconds,
      limitScope: isDaily ? "daily" : "minute",
      message: isDaily
        ? "تم بلوغ الحد اليومي لطلبات Gemini API. يمكنك استخدام مغيّر الصوت المحلي مجاناً ريثما ينتهي العداد التنازلي لاستعادة القراءة."
        : `تم الوصول إلى حد الطلبات المؤقت لخدمة Gemini API. سيستعيد التطبيق القدرة على القراءة خلال ${retryAfterSeconds} ثانية.`,
    };
  }
  if (status === 404 || lower.includes("not_found")) {
    return { status: 404, code: "MODEL_NOT_FOUND", message: "نموذج الصوت المطلوب غير متاح حالياً." };
  }
  if (lower.includes("failed to fetch") || lower.includes("networkerror")) {
    return {
      status: 0,
      code: "NETWORK_ERROR",
      message: "تعذر الاتصال بخدمة Gemini. تأكد من اتصالك بالإنترنت وحاول مجدداً.",
    };
  }
  return { status: 500, code: "SERVER_ERROR", message: "تعذر توليد الصوت حالياً. حاول مرة أخرى بعد قليل." };
}

// ---------- requests ----------

function getClient(): GoogleGenAI {
  const apiKey = getApiKey();
  if (!apiKey) {
    requestApiKeyDialog();
    throw new TtsFailure({
      status: 401,
      code: "MISSING_KEY",
      message: "أضف مفتاح Gemini API الخاص بك أولاً (أيقونة المفتاح أعلى الصفحة). المفتاح يُحفظ على جهازك فقط.",
    });
  }
  return new GoogleGenAI({ apiKey, apiVersion: "v1beta" });
}

function buildVoiceStyle(opts: {
  personaId?: unknown;
  ageDirectionId?: unknown;
  moodId?: unknown;
  paceId?: unknown;
  customDirection?: unknown;
}): { voiceName: string; style: string } {
  const pick = (value: unknown, map: Record<string, string | PersonaVoiceConfig>, fallback: string) =>
    typeof value === "string" && value in map ? value : fallback;
  const persona = PERSONA_MAP[pick(opts.personaId, PERSONA_MAP, "layla")];
  const agePhrase = AGE_DIRECTION_MAP[pick(opts.ageDirectionId, AGE_DIRECTION_MAP, "auto")] || persona.defaultAgeStyle;
  const customNote = typeof opts.customDirection === "string" ? opts.customDirection.trim().slice(0, 140) : "";
  const parts = [
    `Voice acting as ${agePhrase}`,
    persona.baseStyle,
    MOOD_STYLE_MAP[pick(opts.moodId, MOOD_STYLE_MAP, "natural")],
    PACE_STYLE_MAP[pick(opts.paceId, PACE_STYLE_MAP, "normal")],
  ];
  if (customNote) parts.push(`additional vocal direction: ${customNote}`);
  return { voiceName: persona.voiceName, style: parts.join(", ") + "." };
}

type GenerateArgs = Parameters<GoogleGenAI["models"]["generateContent"]>[0];

async function generateAudio(ai: GoogleGenAI, request: unknown): Promise<PcmAudio> {
  const response = await ai.models.generateContent(request as GenerateArgs);
  const parts = response.candidates?.[0]?.content?.parts ?? [];
  const audioPart = parts.find((part) => Boolean(part.inlineData?.data));
  const data = audioPart?.inlineData?.data;
  if (!data) {
    throw new TtsFailure({
      status: 502,
      code: "EMPTY_AUDIO",
      message: "لم يرجع النموذج بيانات صوتية لهذا النص. جرّب تعديل النص أو المحاولة مجدداً.",
    });
  }
  return toPcm(base64ToBytes(data), audioPart?.inlineData?.mimeType);
}

function synthesizeSegment(ai: GoogleGenAI, text: string, style: string, voiceName: string) {
  return generateAudio(ai, {
    model: TTS_MODEL,
    contents: [{ role: "user", parts: [{ text, speechMetadata: { style } }] }],
    config: {
      responseModalities: ["AUDIO"],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } },
    },
  });
}

export async function synthesizeSpeech(params: {
  text: string;
  personaId?: string;
  ageDirectionId?: string;
  moodId?: string;
  paceId?: string;
  customDirection?: string;
}): Promise<{ audioUrl: string; durationSec: number }> {
  const rawText = (params.text || "").replace(/ـ/g, "").trim();
  const stripped = rawText.replace(PAUSE_TOKEN_REGEX, " ").trim();
  if (!stripped) {
    throw new TtsFailure({ status: 400, code: "EMPTY_TEXT", message: "يرجى إدخال نص لقراءته." });
  }
  if (stripped.length > MAX_CHARS) {
    throw new TtsFailure({
      status: 400,
      code: "TEXT_TOO_LONG",
      message: "النص طويل جداً للقطعة الواحدة (الحد الأقصى 3000 حرف). يمكنك تقسيمه إلى عدة فقرات في قائمة القراءة.",
    });
  }

  try {
    const ai = getClient();
    const { voiceName, style } = buildVoiceStyle(params);
    const tokens = rawText.split(PAUSE_TOKEN_REGEX);

    if (tokens.length === 1) {
      return wavResult(await synthesizeSegment(ai, rawText, style, voiceName));
    }

    // Odd tokens are the pause lengths captured by the regex.
    const pieces: Uint8Array[] = [];
    let format = { sampleRate: 24000, channels: 1, bitsPerSample: 16 };
    for (let i = 0; i < tokens.length; i++) {
      if (i % 2 === 1) {
        const pauseMs = Number(tokens[i]) || 500;
        const blockAlign = format.channels * (format.bitsPerSample / 8);
        pieces.push(new Uint8Array(Math.round(format.sampleRate * (pauseMs / 1000)) * blockAlign));
      } else {
        const segment = tokens[i].trim();
        if (!segment) continue;
        const audio = await synthesizeSegment(ai, segment, style, voiceName);
        format = { sampleRate: audio.sampleRate, channels: audio.channels, bitsPerSample: audio.bitsPerSample };
        pieces.push(audio.pcm);
      }
    }
    return wavResult({ ...format, pcm: concatBytes(pieces) });
  } catch (err) {
    if (!(err instanceof TtsFailure)) console.error("Gemini TTS generation error:", err);
    throw new TtsFailure(describeError(err));
  }
}

export async function synthesizeDialogue(params: {
  speakerA?: { personaId?: string; ageDirectionId?: string; moodId?: string; customDirection?: string };
  speakerB?: { personaId?: string; ageDirectionId?: string; moodId?: string; customDirection?: string };
  paceId?: string;
  turns: Array<{ speaker: "A" | "B"; text: string }>;
}): Promise<{ audioUrl: string; durationSec: number }> {
  const turns = (params.turns || [])
    .map((t) => ({
      speaker: t.speaker === "B" ? ("B" as const) : ("A" as const),
      text: (t.text || "").replace(/ـ/g, "").replace(PAUSE_TOKEN_REGEX, "، ").trim(),
    }))
    .filter((t) => t.text.length > 0);

  if (turns.length === 0) {
    throw new TtsFailure({ status: 400, code: "EMPTY_DIALOGUE", message: "يرجى إضافة جملة واحدة على الأقل في الحوار الثنائي." });
  }
  if (turns.length > MAX_TURNS) {
    throw new TtsFailure({ status: 400, code: "TOO_MANY_TURNS", message: "الحد الأقصى للحوار الواحد هو ٣٠ جملة." });
  }
  if (turns.reduce((n, t) => n + t.text.length, 0) > MAX_CHARS) {
    throw new TtsFailure({ status: 400, code: "TEXT_TOO_LONG", message: "إجمالي نص الحوار يتجاوز ٣٠٠٠ حرف في المقطع الواحد." });
  }

  try {
    const ai = getClient();
    const a = buildVoiceStyle({ ...(params.speakerA ?? {}), paceId: params.paceId });
    const b = buildVoiceStyle({ ...(params.speakerB ?? {}), paceId: params.paceId });
    const parts = turns.map((t) => {
      const label = t.speaker === "A" ? "SpeakerA" : "SpeakerB";
      return {
        text: `${label}: ${t.text}`,
        speechMetadata: { speaker: label, style: t.speaker === "A" ? a.style : b.style },
      };
    });
    const audio = await generateAudio(ai, {
      model: TTS_MODEL,
      contents: [{ role: "user", parts }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          multiSpeakerVoiceConfig: {
            speakerVoiceConfigs: [
              { speaker: "SpeakerA", voiceConfig: { prebuiltVoiceConfig: { voiceName: a.voiceName } } },
              { speaker: "SpeakerB", voiceConfig: { prebuiltVoiceConfig: { voiceName: b.voiceName } } },
            ],
          },
        },
      },
    });
    return wavResult(audio);
  } catch (err) {
    if (!(err instanceof TtsFailure)) console.error("Gemini Dual-Speaker TTS error:", err);
    const info = describeError(err);
    if (info.code === "EMPTY_AUDIO") {
      info.message = "لم يرجع النموذج ملفاً صوتياً لهذا الحوار. جرّب تقصير الجمل أو المحاولة مجدداً.";
    }
    throw new TtsFailure(info);
  }
}
