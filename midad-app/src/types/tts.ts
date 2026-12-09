export type PersonaId =
  | "layla"
  | "salma"
  | "noor"
  | "adam"
  | "yasmin"
  | "mariam"
  | "karim"
  | "tariq"
  | "fares";

export type VoiceCategory = "children" | "women" | "men";

export type AgeDirectionId = "auto" | "child" | "youth" | "adult" | "senior";

export type MoodId =
  | "natural"
  | "storytelling"
  | "cheerful"
  | "calm"
  | "news"
  | "energetic"
  | "educational";

export type PaceId = "slow" | "normal" | "brisk";

export interface VoicePersona {
  id: PersonaId;
  category: VoiceCategory;
  name: string;
  roleLabel: string;
  ageLabel: string;
  toneSummary: string;
  imageSrc?: string;
  imageAlt?: string;
  monogram: string;
  accentTone: "rose" | "indigo" | "slate" | "amber" | "emerald";
  defaultMood: MoodId;
  previewText: string;
}

export interface AgeDirectionOption {
  id: AgeDirectionId;
  label: string;
}

export interface MoodOption {
  id: MoodId;
  label: string;
}

export interface PaceOption {
  id: PaceId;
  label: string;
}

export interface SampleText {
  id: string;
  title: string;
  category: string;
  text: string;
  recommendedPersona: PersonaId;
  recommendedMood: MoodId;
}

export interface DialogueTurn {
  id: string;
  speaker: "A" | "B";
  text: string;
}

export interface DialogueSpeakerConfig {
  personaId: PersonaId;
  ageDirectionId: AgeDirectionId;
  moodId: MoodId;
  customDirection: string;
}

export interface DialogueSample {
  id: string;
  title: string;
  subtitle: string;
  speakerA: DialogueSpeakerConfig;
  speakerB: DialogueSpeakerConfig;
  turns: Array<{ speaker: "A" | "B"; text: string }>;
}

export type QueueItemStatus = "idle" | "generating" | "ready" | "error";

export interface QueueItem {
  id: string;
  title: string;
  text: string;
  personaId: PersonaId;
  ageDirectionId: AgeDirectionId;
  moodId: MoodId;
  paceId: PaceId;
  customDirection?: string;
  status: QueueItemStatus;
  audioUrl: string | null;
  errorMessage?: string;
  durationSec?: number;
}

export interface SavedDocument {
  id: string;
  title: string;
  text: string;
  updatedAt: number;
}

export interface SpellIssue {
  start: number;
  original: string;
  fix?: string;
  label: string;
}

export interface UsageStats {
  dateKey: string;
  requestsToday: number;
  charsToday: number;
  wordsToday: number;
  audioSecondsToday: number;
  recentRequestTimestamps: number[];
}
