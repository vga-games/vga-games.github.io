import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import {
  AlertCircle,
  BookOpen,
  ClipboardPaste,
  Clock,
  Download,
  FilePlus2,
  FolderOpen,
  ListPlus,
  Loader2,
  MessagesSquare,
  Mic2,
  Redo2,
  Save,
  SpellCheck,
  Split,
  Undo2,
  Upload,
  Volume2,
  Wand2,
} from "lucide-react";
import { AudioPlayerBar } from "./components/AudioPlayerBar";
import { DiacriticsPanel } from "./components/DiacriticsPanel";
import { DialogueStudio } from "./components/DialogueStudio";
import { PWAInstallBanner } from "./components/PWAInstallBanner";
import { PersonaSelector } from "./components/PersonaSelector";
import { ReadingQueue } from "./components/ReadingQueue";
import { SavedAndExportPanel } from "./components/SavedAndExportPanel";
import { TopBar } from "./components/TopBar";
import type { StudioMode } from "./components/TopBar";
import { UsageIndicatorsBar } from "./components/UsageIndicatorsBar";
import { VoiceChangerStudio } from "./components/VoiceChangerStudio";
import {
  AGE_DIRECTION_OPTIONS,
  MOOD_OPTIONS,
  PACE_OPTIONS,
  SAMPLE_TEXTS,
  VOICE_PERSONAS,
} from "./data/voicesAndSamples";
import type {
  AgeDirectionId,
  DialogueSpeakerConfig,
  MoodId,
  PaceId,
  PersonaId,
  QueueItem,
  SampleText,
  SavedDocument,
  SpellIssue,
  UsageStats,
  VoicePersona,
} from "./types/tts";
import {
  applyDiacriticMark,
  downloadPlainText,
  extractTextFromDocumentFile,
  removeDiacriticsInRange,
  reviewArabicText,
  splitLongTextSmartly,
  stripForStats,
} from "./utils/arabicEditor";
import {
  TtsRequestError,
  formatCountdown,
  requestDialogueAudio,
  requestSpeechAudio,
  unlockAudioElement,
} from "./utils/audio";

const SAVED_DOCS_KEY = "midad:scripts:v1";
const USAGE_STORAGE_KEY = "hikaya:usage:v1";
const COOLDOWN_STORAGE_KEY = "midad:cooldown:v1";

function loadPersistedCooldown(): { until: number | null; scope: "daily" | "minute" | null } {
  try {
    const raw = localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return { until: null, scope: null };
    const parsed = JSON.parse(raw) as { until?: unknown; scope?: unknown };
    const until = typeof parsed.until === "number" ? parsed.until : null;
    if (!until || until <= Date.now()) {
      localStorage.removeItem(COOLDOWN_STORAGE_KEY);
      return { until: null, scope: null };
    }
    const scope = parsed.scope === "daily" || parsed.scope === "minute" ? parsed.scope : "minute";
    return { until, scope };
  } catch {
    return { until: null, scope: null };
  }
}

function getSecondsUntilDailyReset(nowMs: number): number {
  const nextMidnight = new Date(nowMs);
  nextMidnight.setHours(24, 0, 0, 0);
  return Math.max(0, Math.floor((nextMidnight.getTime() - nowMs) / 1000));
}

interface HistoryEntry {
  text: string;
  selection: [number, number];
}

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function loadSavedDocuments(): SavedDocument[] {
  try {
    const raw = localStorage.getItem(SAVED_DOCS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedDocument =>
        Boolean(item && typeof item.id === "string" && typeof item.text === "string")
    );
  } catch {
    return [];
  }
}

function loadUsageStats(): UsageStats {
  const today = getTodayDateKey();
  const empty: UsageStats = {
    dateKey: today,
    requestsToday: 0,
    charsToday: 0,
    wordsToday: 0,
    audioSecondsToday: 0,
    recentRequestTimestamps: [],
  };

  try {
    const raw = localStorage.getItem(USAGE_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<UsageStats>;
    if (parsed.dateKey !== today) return empty;
    const now = Date.now();
    const recent = Array.isArray(parsed.recentRequestTimestamps)
      ? parsed.recentRequestTimestamps.filter((ts) => typeof ts === "number" && now - ts < 60_000)
      : [];
    return {
      dateKey: today,
      requestsToday: Number(parsed.requestsToday) || 0,
      charsToday: Number(parsed.charsToday) || 0,
      wordsToday: Number(parsed.wordsToday) || 0,
      audioSecondsToday: Number(parsed.audioSecondsToday) || 0,
      recentRequestTimestamps: recent,
    };
  } catch {
    return empty;
  }
}

function createInitialQueue(): QueueItem[] {
  return [
    {
      id: "starter-1",
      title: "المشهد الأول · صباح الربيع",
      text: "فِي صَبَاحٍ رَبِيعِيٍّ جَمِيلٍ، فَتَحْتُ نَافِذَتِي عَلَى صَوْتِ العَصَافِيرِ، وَشَعَرْتُ أَنَّ اليَوْمَ يَحْمِلُ لَنَا حِكَايَةً جَدِيدَةً.",
      personaId: "layla",
      ageDirectionId: "auto",
      moodId: "storytelling",
      paceId: "normal",
      status: "idle",
      audioUrl: null,
    },
    {
      id: "starter-2",
      title: "المشهد الثاني · سؤال صغير",
      text: "هَلْ تَسَاءَلْتُمْ يَوْماً أَيْنَ تَذْهَبُ الغُيُومُ البَيْضَاءُ عِنْدَمَا تَغِيبُ الشَّمْسُ؟ تَقُولُ جَدَّتِي إِنَّهَا تُسَافِرُ لِتَرْسُمَ أَحْلَاماً فَوْقَ البَحْرِ.",
      personaId: "noor",
      ageDirectionId: "auto",
      moodId: "cheerful",
      paceId: "normal",
      status: "idle",
      audioUrl: null,
    },
    {
      id: "starter-3",
      title: "المشهد الثالث · تأمل هادئ",
      text: "وَالآنَ، حِينَ يُضِيءُ القَمَرُ غُرْفَتَكُمْ بِنُورِهِ الهَادِئِ، تَمَنَّوْا أُمْنِيَةً لَطِيفَةً قَبْلَ أَنْ تُغْمِضُوا أَعْيُنَكُمْ.",
      personaId: "tariq",
      ageDirectionId: "auto",
      moodId: "calm",
      paceId: "slow",
      status: "idle",
      audioUrl: null,
    },
  ];
}

import { useBackToHome, useCloseOnBack } from "./utils/backNavigation";
import { loadDraft, saveDraft } from "./utils/draft";
import { UpdateToast } from "./components/UpdateToast";

export default function App() {
  const [studioMode, setStudioMode] = useState<StudioMode>("single");

  // A draft left by a reload (e.g. an app update) wins over the sample text.
  const [initialDraft] = useState(loadDraft);
  const [docTitle, setDocTitle] = useState<string>(initialDraft?.title ?? SAMPLE_TEXTS[0].title);
  const [text, setText] = useState<string>(initialDraft?.text ?? SAMPLE_TEXTS[0].text);
  const [activeDocId, setActiveDocId] = useState<string | null>(null);
  const [savedDocs, setSavedDocs] = useState<SavedDocument[]>(loadSavedDocuments);

  const [history, setHistory] = useState<HistoryEntry[]>([
    { text: initialDraft?.text ?? SAMPLE_TEXTS[0].text, selection: [0, 0] },
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const [selection, setSelection] = useState<[number, number]>([0, 0]);

  const [selectedPersonaId, setSelectedPersonaId] = useState<PersonaId>("layla");
  const [selectedAgeDirectionId, setSelectedAgeDirectionId] =
    useState<AgeDirectionId>("auto");
  const [selectedMoodId, setSelectedMoodId] = useState<MoodId>("storytelling");
  const [selectedPaceId, setSelectedPaceId] = useState<PaceId>("normal");
  const [customDirection, setCustomDirection] = useState<string>("");

  const [isGeneratingMain, setIsGeneratingMain] = useState(false);
  const [isGeneratingDialogue, setIsGeneratingDialogue] = useState(false);
  const [previewingId, setPreviewingId] = useState<PersonaId | null>(null);
  const [activePreviewId, setActivePreviewId] = useState<PersonaId | null>(null);
  const [previewAutoplayBlocked, setPreviewAutoplayBlocked] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [editorNotice, setEditorNotice] = useState<string | null>(null);

  const [spellReviewOpen, setSpellReviewOpen] = useState(false);
  useCloseOnBack(spellReviewOpen, () => setSpellReviewOpen(false));
  const [spellIssues, setSpellIssues] = useState<SpellIssue[]>([]);

  const [activeAudioUrl, setActiveAudioUrl] = useState<string | null>(null);
  const [activeAudioTitle, setActiveAudioTitle] = useState<string>("جاهز للقراءة");
  const [activeAudioSubtitle, setActiveAudioSubtitle] = useState<string>("");
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const [queue, setQueue] = useState<QueueItem[]>(createInitialQueue);
  const [activeQueueItemId, setActiveQueueItemId] = useState<string | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState(false);

  const [usage, setUsage] = useState<UsageStats>(loadUsageStats);
  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const [cooldownState, setCooldownState] = useState<{
    until: number | null;
    scope: "daily" | "minute" | null;
  }>(loadPersistedCooldown);
  const [heroLogoFailed, setHeroLogoFailed] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const pendingEditorRestoreRef = useRef<{
    selection: [number, number];
    scrollTop: number;
    scrollLeft: number;
    focus: boolean;
  } | null>(null);
  const [editorRestoreTick, setEditorRestoreTick] = useState(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const previewCacheRef = useRef<Partial<Record<PersonaId, string>>>({});
  const createdBlobUrlsRef = useRef<string[]>([]);
  const playAllRef = useRef(false);
  const queueRef = useRef<QueueItem[]>(queue);

  const cooldownUntil = cooldownState.until;
  const cooldownScope = cooldownState.scope;

  useLayoutEffect(() => {
    const pending = pendingEditorRestoreRef.current;
    const el = editorRef.current;
    if (!pending || !el) return;
    pendingEditorRestoreRef.current = null;

    if (pending.focus && document.activeElement !== el) {
      el.focus({ preventScroll: true });
    }
    el.setSelectionRange(pending.selection[0], pending.selection[1]);
    el.scrollTop = pending.scrollTop;
    el.scrollLeft = pending.scrollLeft;
  }, [text, editorRestoreTick]);

  useEffect(() => {
    playAllRef.current = isPlayingAll;
  }, [isPlayingAll]);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    return () => {
      for (const url of createdBlobUrlsRef.current) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const currentNow = Date.now();
      setNowTick(currentNow);
      if (cooldownUntil && currentNow >= cooldownUntil) {
        setCooldownState({ until: null, scope: null });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [cooldownUntil]);

  useEffect(() => {
    try {
      if (cooldownState.until && cooldownState.until > Date.now()) {
        localStorage.setItem(COOLDOWN_STORAGE_KEY, JSON.stringify(cooldownState));
      } else {
        localStorage.removeItem(COOLDOWN_STORAGE_KEY);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [cooldownState]);

  useEffect(() => {
    try {
      localStorage.setItem(USAGE_STORAGE_KEY, JSON.stringify(usage));
    } catch {
      // ignore storage quota errors
    }
  }, [usage]);

  const cooldownRemaining = cooldownUntil
    ? Math.max(0, Math.ceil((cooldownUntil - nowTick) / 1000))
    : 0;
  const secondsUntilDailyReset = getSecondsUntilDailyReset(nowTick);

  const recentRequestsCount = usage.recentRequestTimestamps.filter(
    (ts) => nowTick - ts < 60_000
  ).length;

  const stats = stripForStats(text);
  const isOverSingleLimit = stats.charCount > 3000;
  const smartChunkCount = useMemo(
    () => (isOverSingleLimit ? splitLongTextSmartly(text, 2500).length : 1),
    [isOverSingleLimit, text]
  );
  const selectionLength = Math.abs(selection[1] - selection[0]);
  const hasSelection =
    selectionLength > 0 && text.slice(selection[0], selection[1]).trim().length > 0;

  const selectedPersona =
    VOICE_PERSONAS.find((p) => p.id === selectedPersonaId) ?? VOICE_PERSONAS[0];
  const selectedMood =
    MOOD_OPTIONS.find((m) => m.id === selectedMoodId) ?? MOOD_OPTIONS[0];

  const registerBlobUrl = (url: string) => {
    createdBlobUrlsRef.current.push(url);
    return url;
  };

  const recordSuccessfulUsage = useCallback(
    (spokenText: string, durationSec: number) => {
      const today = getTodayDateKey();
      const s = stripForStats(spokenText);
      const timestamp = Date.now();

      setUsage((prev) => {
        const base =
          prev.dateKey === today
            ? prev
            : {
                dateKey: today,
                requestsToday: 0,
                charsToday: 0,
                wordsToday: 0,
                audioSecondsToday: 0,
                recentRequestTimestamps: [],
              };

        const prunedRecent = base.recentRequestTimestamps.filter(
          (ts) => timestamp - ts < 60_000
        );
        return {
          dateKey: today,
          requestsToday: base.requestsToday + 1,
          charsToday: base.charsToday + s.charCount,
          wordsToday: base.wordsToday + s.wordCount,
          audioSecondsToday: Number((base.audioSecondsToday + durationSec).toFixed(1)),
          recentRequestTimestamps: [...prunedRecent, timestamp],
        };
      });
      setNowTick(timestamp);
    },
    []
  );

  const executeSpeechRequest = useCallback(
    async (params: {
      text: string;
      personaId: PersonaId;
      ageDirectionId?: AgeDirectionId;
      moodId: MoodId;
      paceId: PaceId;
      customDirection?: string;
    }) => {
      try {
        const result = await requestSpeechAudio(params);
        registerBlobUrl(result.audioUrl);
        recordSuccessfulUsage(params.text, result.durationSec);
        return result;
      } catch (err) {
        if (err instanceof TtsRequestError && err.status === 429) {
          const seconds = err.retryAfterSeconds ?? 60;
          const now = Date.now();
          setNowTick(now);
          setCooldownState({
            until: now + seconds * 1000,
            scope: err.limitScope ?? "minute",
          });
        }
        throw err;
      }
    },
    [recordSuccessfulUsage]
  );

  const handleGenerateDialogue = async (payload: {
    title: string;
    speakerA: DialogueSpeakerConfig;
    speakerB: DialogueSpeakerConfig;
    paceId: PaceId;
    turns: Array<{ speaker: "A" | "B"; text: string }>;
  }) => {
    if (isGeneratingDialogue || cooldownRemaining > 0) return;
    unlockAudioElement(audioElRef.current);
    setIsPlayingAll(false);
    setActiveQueueItemId(null);
    setActivePreviewId(null);
    setPreviewAutoplayBlocked(false);
    setPreviewError(null);
    setErrorMessage(null);
    setIsGeneratingDialogue(true);

    try {
      const result = await requestDialogueAudio({
        speakerA: payload.speakerA,
        speakerB: payload.speakerB,
        paceId: payload.paceId,
        turns: payload.turns,
      });
      registerBlobUrl(result.audioUrl);
      recordSuccessfulUsage(
        payload.turns.map((t) => t.text).join(" "),
        result.durationSec
      );
      setActiveAudioTitle(payload.title);
      setActiveAudioSubtitle("حوار ثنائي بصوتين");
      setActiveAudioUrl(result.audioUrl);
      setAutoPlaySignal((n) => n + 1);
    } catch (err) {
      if (err instanceof TtsRequestError && err.status === 429) {
        const seconds = err.retryAfterSeconds ?? 60;
        const now = Date.now();
        setNowTick(now);
        setCooldownState({
          until: now + seconds * 1000,
          scope: err.limitScope ?? "minute",
        });
      }
      setErrorMessage(err instanceof Error ? err.message : "تعذر توليد الحوار.");
    } finally {
      setIsGeneratingDialogue(false);
    }
  };

  useEffect(() => {
    saveDraft({ title: docTitle, text });
  }, [docTitle, text]);

  // Phone back button: go back to the home view instead of leaving the app.
  useBackToHome(() => {
    setStudioMode("single");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const handleSelectMode = (mode: StudioMode, anchorId?: string) => {
    setStudioMode(mode);
    if (anchorId) {
      requestAnimationFrame(() => {
        document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  const commitTextChange = (
    nextText: string,
    nextSelection: [number, number],
    focusEditor = false
  ) => {
    const el = editorRef.current;
    if (focusEditor && el) {
      pendingEditorRestoreRef.current = {
        selection: nextSelection,
        scrollTop: el.scrollTop,
        scrollLeft: el.scrollLeft,
        focus: true,
      };
      setEditorRestoreTick((n) => n + 1);
    }

    setText(nextText);
    setSelection(nextSelection);
    setSpellReviewOpen(false);
    if (errorMessage) setErrorMessage(null);

    if (nextText !== history[historyIndex]?.text) {
      const sliced = history.slice(0, historyIndex + 1);
      const appended = [...sliced, { text: nextText, selection: nextSelection }];
      const trimmedHistory =
        appended.length > 150 ? appended.slice(appended.length - 150) : appended;
      setHistory(trimmedHistory);
      setHistoryIndex(trimmedHistory.length - 1);
    }
  };

  const replaceRangeInEditor = (start: number, end: number, replacement: string) => {
    const nextText = text.slice(0, start) + replacement + text.slice(end);
    const cursor = start + replacement.length;
    commitTextChange(nextText, [cursor, cursor], true);
  };

  const stepHistory = (delta: -1 | 1) => {
    const targetIdx = historyIndex + delta;
    if (targetIdx < 0 || targetIdx >= history.length) return;
    const entry = history[targetIdx];
    const el = editorRef.current;
    if (el) {
      pendingEditorRestoreRef.current = {
        selection: entry.selection,
        scrollTop: el.scrollTop,
        scrollLeft: el.scrollLeft,
        focus: true,
      };
      setEditorRestoreTick((n) => n + 1);
    }
    setHistoryIndex(targetIdx);
    setText(entry.text);
    setSelection(entry.selection);
    setSpellReviewOpen(false);
  };

  const syncSelectionFromEditor = () => {
    const el = editorRef.current;
    if (!el) return;
    setSelection([el.selectionStart ?? 0, el.selectionEnd ?? 0]);
  };

  const getCurrentEditorSelection = (): [number, number] => {
    const el = editorRef.current;
    if (el && document.activeElement === el) {
      return [el.selectionStart ?? selection[0], el.selectionEnd ?? selection[1]];
    }
    return selection;
  };

  const handleApplyMark = (mark: string) => {
    const [selStart, selEnd] = getCurrentEditorSelection();
    const res = applyDiacriticMark(text, selStart, selEnd, mark);
    if (!res) {
      setEditorNotice("ضعي المؤشر بعد حرف عربي واحد أو حدّديه أولاً.");
      return;
    }
    replaceRangeInEditor(res.start, res.end, res.replacement);
    setEditorNotice("أُضيفت الحركة.");
  };

  const handleInsertSymbol = (symbol: string) => {
    const [selStart, selEnd] = getCurrentEditorSelection();
    replaceRangeInEditor(selStart, selEnd, symbol);
    setEditorNotice(null);
  };

  const handleRemoveMarks = () => {
    const [selStart, selEnd] = getCurrentEditorSelection();
    const res = removeDiacriticsInRange(text, selStart, selEnd);
    if (!res) {
      setEditorNotice("اختر حرفاً عربياً أو حدّد جزءاً من النص لإزالة تشكيله.");
      return;
    }
    replaceRangeInEditor(res.start, res.end, res.replacement);
    setEditorNotice("أُزيل التشكيل.");
  };

  const handleInsertPause = (durationMs: string) => {
    const [selStart, selEnd] = getCurrentEditorSelection();
    replaceRangeInEditor(selStart, selEnd, `{{pause:${durationMs}}}`);
    setEditorNotice(`أُدرجت وقفة (${durationMs} مللي ثانية).`);
  };

  const handlePaste = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (!clip) return;
      replaceRangeInEditor(selection[0], selection[1], clip);
      setEditorNotice("تم لصق النص.");
    } catch {
      editorRef.current?.focus();
      setEditorNotice("استخدمي اختصار Ctrl+V أو قائمة اللصق على الهاتف.");
    }
  };

  const handleRunSpellCheck = () => {
    const found = reviewArabicText(text);
    setSpellIssues(found);
    setSpellReviewOpen(true);
  };

  const handleSaveDocument = () => {
    if (!stats.cleanText) {
      setEditorNotice("اكتبي نصاً قبل الحفظ.");
      return;
    }
    const id =
      activeDocId || Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const titleToSave = docTitle.trim() || "نص بلا عنوان";
    const doc: SavedDocument = {
      id,
      title: titleToSave,
      text,
      updatedAt: Date.now(),
    };
    const nextDocs = [doc, ...savedDocs.filter((d) => d.id !== id)];
    try {
      localStorage.setItem(SAVED_DOCS_KEY, JSON.stringify(nextDocs));
      setSavedDocs(nextDocs);
      setActiveDocId(id);
      setDocTitle(titleToSave);
      setEditorNotice("تم حفظ النص محلياً.");
    } catch {
      setEditorNotice("تعذر الحفظ في المتصفح. يمكنك تنزيل النص كملف.");
    }
  };

  const handleLoadDocument = (doc: SavedDocument) => {
    setStudioMode("single");
    setActiveDocId(doc.id);
    setDocTitle(doc.title);
    setHistory([{ text: doc.text, selection: [0, 0] }]);
    setHistoryIndex(0);
    setText(doc.text);
    setSelection([0, 0]);
    setSpellReviewOpen(false);
    setEditorNotice(`تم فتح «${doc.title}».`);
  };

  const handleDeleteDocument = (id: string) => {
    const nextDocs = savedDocs.filter((d) => d.id !== id);
    try {
      localStorage.setItem(SAVED_DOCS_KEY, JSON.stringify(nextDocs));
      setSavedDocs(nextDocs);
      if (activeDocId === id) setActiveDocId(null);
      setEditorNotice("حُذف النص المحفوظ.");
    } catch {
      setEditorNotice("تعذر تحديث القائمة المحفوظة.");
    }
  };

  const handleNewDocument = () => {
    setActiveDocId(null);
    setDocTitle("");
    setHistory([{ text: "", selection: [0, 0] }]);
    setHistoryIndex(0);
    setText("");
    setSelection([0, 0]);
    setSpellReviewOpen(false);
    setErrorMessage(null);
    setEditorNotice("مستند جديد جاهز للكتابة.");
    requestAnimationFrame(() => editorRef.current?.focus());
  };

  const importDocumentFile = async (file: File) => {
    if (file.size > 15_000_000) {
      setErrorMessage("حجم الملف يتجاوز ١٥ ميغابايت. يرجى تقسيمه أو اختيار ملف أصغر.");
      return;
    }

    try {
      const extracted = await extractTextFromDocumentFile(file);
      const loadedStats = stripForStats(extracted);
      if (!loadedStats.cleanText) {
        setErrorMessage("الملف المختار فارغ أو لا يحتوي على نص مقروء.");
        return;
      }

      const baseName = file.name.replace(/\.[^.]+$/, "");
      setStudioMode("single");
      setActiveDocId(null);
      setDocTitle(baseName);
      setHistory([{ text: extracted, selection: [0, 0] }]);
      setHistoryIndex(0);
      setText(extracted);
      setSelection([0, 0]);
      setSpellReviewOpen(false);
      setErrorMessage(null);
      setEditorNotice(
        `تم استيراد «${file.name}» (${loadedStats.charCount.toLocaleString("ar-EG")} حرفاً) — جاهز للقراءة والتسجيل الصوتي الآن.`
      );
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      if (code === "LEGACY_DOC") {
        setErrorMessage(
          "صيغة Word القديمة (.doc) غير مدعومة مباشرةً؛ افتح الملف في Word واحفظه بصيغة (.docx) أو (.txt) ثم ارفعه."
        );
      } else if (code === "UNSUPPORTED_FILE") {
        setErrorMessage(
          "صيغة الملف غير مدعومة. الصيغ المدعومة: Word (.docx / .rtf) والنصوص (.txt / .md / .srt / .csv)."
        );
      } else {
        setErrorMessage("تعذر قراءة الملف. تأكد أنه غير تالف أو محفوظ بصيغة DOCX أو TXT.");
      }
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    await importDocumentFile(file);
  };

  const handleEditorKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const key = e.key.toLowerCase();
    if (key === "z" || key === "y") {
      e.preventDefault();
      stepHistory(key === "y" || e.shiftKey ? 1 : -1);
    } else if (key === "s") {
      e.preventDefault();
      handleSaveDocument();
    }
  };

  const handleReadText = async (onlySelection: boolean) => {
    if (isGeneratingMain || cooldownRemaining > 0) return;
    const targetText = onlySelection
      ? text.slice(selection[0], selection[1]).trim()
      : text.trim();

    if (!targetText) {
      setErrorMessage(onlySelection ? "حدّد جزءاً من النص أولاً." : "يرجى كتابة نص لقراءته.");
      return;
    }

    const targetStats = stripForStats(targetText);

    // If text exceeds 3,000 characters, automatically split into smart sequential chunks and play them in order
    if (targetStats.charCount > 3000) {
      const chunks = splitLongTextSmartly(targetText, 2500);
      if (chunks.length === 0) return;

      unlockAudioElement(audioElRef.current);
      setActivePreviewId(null);
      setPreviewAutoplayBlocked(false);
      setPreviewError(null);
      setErrorMessage(null);

      const baseTitle = onlySelection ? "تحديد" : docTitle.trim() || "مقطع";
      const newItems: QueueItem[] = chunks.map((chunk, i) => ({
        id: `q-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
        title: `${baseTitle} (${i + 1}/${chunks.length})`,
        text: chunk,
        personaId: selectedPersonaId,
        ageDirectionId: selectedAgeDirectionId,
        moodId: selectedMoodId,
        paceId: selectedPaceId,
        customDirection: customDirection.trim() || undefined,
        status: "idle",
        audioUrl: null,
      }));

      const onlyUntouchedStarter = queueRef.current.every(
        (q) => q.id.startsWith("starter-") && q.status === "idle"
      );
      const nextQueue = onlyUntouchedStarter
        ? newItems
        : [...queueRef.current, ...newItems];

      queueRef.current = nextQueue;
      setQueue(nextQueue);
      playAllRef.current = true;
      setIsPlayingAll(true);
      setEditorNotice(
        `النص يتجاوز ٣٬٠٠٠ حرف (${targetStats.charCount.toLocaleString("ar-EG")} حرفاً) — تم تقسيمه تلقائياً إلى ${newItems.length.toLocaleString("ar-EG")} أجزاء وتجري قراءته بالتتابع.`
      );

      setIsGeneratingMain(true);
      try {
        await playQueueItem(newItems[0], true);
      } finally {
        setIsGeneratingMain(false);
      }
      return;
    }

    unlockAudioElement(audioElRef.current);
    setIsPlayingAll(false);
    setActiveQueueItemId(null);
    setActivePreviewId(null);
    setPreviewAutoplayBlocked(false);
    setPreviewError(null);
    setErrorMessage(null);
    setIsGeneratingMain(true);

    try {
      const { audioUrl } = await executeSpeechRequest({
        text: targetText,
        personaId: selectedPersonaId,
        ageDirectionId: selectedAgeDirectionId,
        moodId: selectedMoodId,
        paceId: selectedPaceId,
        customDirection: customDirection.trim() || undefined,
      });

      const cleanDisplay = targetStats.cleanText;
      const shortTitle =
        cleanDisplay.length > 42 ? `${cleanDisplay.slice(0, 42)}...` : cleanDisplay;
      setActiveAudioTitle(onlySelection ? `تحديد: ${shortTitle}` : docTitle.trim() || shortTitle);
      setActiveAudioSubtitle(`${selectedPersona.name} · ${selectedMood.label}`);
      setActiveAudioUrl(audioUrl);
      setAutoPlaySignal((n) => n + 1);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "تعذر توليد الصوت.");
    } finally {
      setIsGeneratingMain(false);
    }
  };

  const handleSelectPersona = (id: PersonaId) => {
    setSelectedPersonaId(id);
    const p = VOICE_PERSONAS.find((item) => item.id === id);
    if (p) {
      setSelectedMoodId(p.defaultMood);
    }
  };

  const handleStopPreview = () => {
    const el = audioElRef.current;
    if (el) {
      delete el.dataset.priming;
      el.pause();
    }
    setIsPlayingAudio(false);
    setPreviewAutoplayBlocked(false);
  };

  const handleResumePreview = () => {
    const el = audioElRef.current;
    if (!el || !activeAudioUrl) return;
    delete el.dataset.priming;
    if (el.src !== activeAudioUrl) {
      el.src = activeAudioUrl;
    }
    void el
      .play()
      .then(() => {
        setPreviewAutoplayBlocked(false);
      })
      .catch(() => {
        setPreviewAutoplayBlocked(true);
      });
  };

  const handlePreviewPersona = async (persona: VoicePersona) => {
    if (previewingId !== null) return;
    setIsPlayingAll(false);
    setActiveQueueItemId(null);
    setErrorMessage(null);
    setPreviewError(null);
    setPreviewAutoplayBlocked(false);

    const cachedUrl = previewCacheRef.current[persona.id];
    if (cachedUrl) {
      setSelectedPersonaId(persona.id);
      setSelectedMoodId(persona.defaultMood);
      setActivePreviewId(persona.id);
      setActiveAudioTitle(`عينة صوت ${persona.name}`);
      setActiveAudioSubtitle(`${persona.name} · ${persona.roleLabel}`);
      setActiveAudioUrl(cachedUrl);
      setAutoPlaySignal((n) => n + 1);
      const el = audioElRef.current;
      if (el) {
        delete el.dataset.priming;
        el.src = cachedUrl;
        void el.play().catch(() => {
          setPreviewAutoplayBlocked(true);
        });
      }
      return;
    }

    if (cooldownRemaining > 0) {
      setPreviewError(
        `يرجى الانتظار ${formatCountdown(cooldownRemaining)} حتى استعادة القدرة على إنتاج الصوت.`
      );
      return;
    }

    unlockAudioElement(audioElRef.current);
    setPreviewingId(persona.id);

    try {
      const { audioUrl } = await executeSpeechRequest({
        text: persona.previewText,
        personaId: persona.id,
        ageDirectionId: "auto",
        moodId: persona.defaultMood,
        paceId: "normal",
      });
      previewCacheRef.current[persona.id] = audioUrl;
      setSelectedPersonaId(persona.id);
      setSelectedMoodId(persona.defaultMood);
      setActivePreviewId(persona.id);
      setActiveAudioTitle(`عينة صوت ${persona.name}`);
      setActiveAudioSubtitle(`${persona.name} · ${persona.roleLabel}`);
      setActiveAudioUrl(audioUrl);
      setAutoPlaySignal((n) => n + 1);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "تعذر تشغيل العينة.";
      setErrorMessage(msg);
      setPreviewError(msg);
      const el = audioElRef.current;
      if (el) {
        delete el.dataset.priming;
        if (activeAudioUrl) {
          el.src = activeAudioUrl;
        } else {
          el.removeAttribute("src");
        }
      }
    } finally {
      setPreviewingId(null);
    }
  };

  const handleSelectSample = (sample: SampleText) => {
    setActiveDocId(null);
    setDocTitle(sample.title);
    commitTextChange(sample.text, [0, 0]);
    setSelectedPersonaId(sample.recommendedPersona);
    setSelectedMoodId(sample.recommendedMood);
    setEditorNotice(`تم تحميل نموذج «${sample.title}».`);
  };

  const handleAddToQueue = () => {
    if (!stats.cleanText) return;
    if (stats.charCount > 3000) {
      handleSplitIntoQueue();
      return;
    }

    const nextIndex = queue.length + 1;
    const snippet =
      stats.cleanText.length > 28 ? `${stats.cleanText.slice(0, 28)}...` : stats.cleanText;

    const newItem: QueueItem = {
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: docTitle.trim() || `نص ${nextIndex} · ${snippet}`,
      text: text.trim(),
      personaId: selectedPersonaId,
      ageDirectionId: selectedAgeDirectionId,
      moodId: selectedMoodId,
      paceId: selectedPaceId,
      customDirection: customDirection.trim() || undefined,
      status: "idle",
      audioUrl: null,
    };
    setQueue((prev) => [...prev, newItem]);
    setEditorNotice("أُضيف النص إلى قائمة القراءة المتتابعة.");
  };

  const handleSplitIntoQueue = () => {
    if (!stats.cleanText) return;
    const chunks = splitLongTextSmartly(text, 2500);
    if (chunks.length === 0) return;

    const baseTitle = docTitle.trim() || "جزء";
    const newItems: QueueItem[] = chunks.map((chunk, i) => ({
      id: `q-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      title: `${baseTitle} (${i + 1}/${chunks.length})`,
      text: chunk,
      personaId: selectedPersonaId,
      ageDirectionId: selectedAgeDirectionId,
      moodId: selectedMoodId,
      paceId: selectedPaceId,
      customDirection: customDirection.trim() || undefined,
      status: "idle",
      audioUrl: null,
    }));

    setQueue((prev) => [...prev, ...newItems]);
    setEditorNotice(
      `تم تقسيم النص إلى ${newItems.length.toLocaleString("ar-EG")} أجزاء متوافقة وإضافتها لقائمة القراءة.`
    );
  };

  const generateQueueItemAudio = async (item: QueueItem): Promise<string | null> => {
    setQueue((prev) =>
      prev.map((q) =>
        q.id === item.id ? { ...q, status: "generating", errorMessage: undefined } : q
      )
    );

    try {
      const { audioUrl, durationSec } = await executeSpeechRequest({
        text: item.text,
        personaId: item.personaId,
        ageDirectionId: item.ageDirectionId,
        moodId: item.moodId,
        paceId: item.paceId,
        customDirection: item.customDirection,
      });

      setQueue((prev) =>
        prev.map((q) =>
          q.id === item.id
            ? { ...q, status: "ready", audioUrl, durationSec, errorMessage: undefined }
            : q
        )
      );
      return audioUrl;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "تعذر توليد هذا المقطع.";
      setQueue((prev) =>
        prev.map((q) =>
          q.id === item.id ? { ...q, status: "error", errorMessage: msg } : q
        )
      );
      return null;
    }
  };

  const playQueueItem = async (item: QueueItem, keepPlayAll = false) => {
    if (!keepPlayAll) {
      setIsPlayingAll(false);
    }

    if (cooldownRemaining > 0 && item.status !== "ready") {
      setErrorMessage(
        `يرجى الانتظار ${formatCountdown(cooldownRemaining)} حتى استعادة القدرة على إنتاج الصوت.`
      );
      setIsPlayingAll(false);
      return;
    }

    const personaName =
      VOICE_PERSONAS.find((p) => p.id === item.personaId)?.name ?? "ليلى";
    const moodLabel =
      MOOD_OPTIONS.find((m) => m.id === item.moodId)?.label ?? "قراءة طبيعية";

    setActivePreviewId(null);
    setActiveQueueItemId(item.id);
    setActiveAudioTitle(item.title);
    setActiveAudioSubtitle(`${personaName} · ${moodLabel}`);

    let url = item.audioUrl;
    if (!url || item.status !== "ready") {
      if (!keepPlayAll) unlockAudioElement(audioElRef.current);
      url = await generateQueueItemAudio(item);
    }

    if (url) {
      setActiveAudioUrl(url);
      setAutoPlaySignal((n) => n + 1);
    } else if (keepPlayAll) {
      setIsPlayingAll(false);
    }
  };

  const handleRegenerateQueueItem = async (item: QueueItem) => {
    if (cooldownRemaining > 0) return;
    unlockAudioElement(audioElRef.current);
    setIsPlayingAll(false);
    setActivePreviewId(null);
    const url = await generateQueueItemAudio(item);
    if (url) {
      const personaName =
        VOICE_PERSONAS.find((p) => p.id === item.personaId)?.name ?? "ليلى";
      setActiveQueueItemId(item.id);
      setActiveAudioTitle(item.title);
      setActiveAudioSubtitle(personaName);
      setActiveAudioUrl(url);
      setAutoPlaySignal((n) => n + 1);
    }
  };

  const handlePlayAll = async () => {
    if (queue.length === 0) return;
    unlockAudioElement(audioElRef.current);
    setIsPlayingAll(true);
    playAllRef.current = true;
    await playQueueItem(queue[0], true);
  };

  const handleAudioEnded = async () => {
    if (!playAllRef.current || !activeQueueItemId) return;
    const currentList = queueRef.current;
    const currentIndex = currentList.findIndex((q) => q.id === activeQueueItemId);
    if (currentIndex >= 0 && currentIndex + 1 < currentList.length) {
      const nextItem = currentList[currentIndex + 1];
      await playQueueItem(nextItem, true);
    } else {
      setIsPlayingAll(false);
    }
  };

  const handleMoveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= queue.length) return;
    setQueue((prev) => {
      const copy = [...prev];
      const [removed] = copy.splice(index, 1);
      copy.splice(target, 0, removed);
      return copy;
    });
  };

  const handleRemoveItem = (id: string) => {
    if (activeQueueItemId === id) {
      setIsPlayingAll(false);
      setActiveQueueItemId(null);
    }
    setQueue((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen text-[#f3ead3] flex flex-col">
      <UpdateToast />
      <TopBar
        onSelectMode={handleSelectMode}
        onQuickRead={() => {
          setStudioMode("single");
          void handleReadText(false);
        }}
        isGenerating={isGeneratingMain || isGeneratingDialogue}
        canRead={Boolean(stats.cleanText)}
        cooldownRemaining={cooldownRemaining}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-7 space-y-7">
        {/* PWA Install & Direct Link Bar */}
        <PWAInstallBanner />

        {/* Mishkat Brand Hero + File Open */}
        <section
          id="studio"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-5"
        >
          <div className="flex items-start gap-4 max-w-3xl">
            {heroLogoFailed ? (
              <div
                className="w-16 h-16 rounded-xl border border-[#d4af5f]/60 bg-[#0a3d43] text-[#e9cf8c] flex items-center justify-center font-display text-2xl font-bold shrink-0"
                aria-hidden="true"
              >
                مشكاة
              </div>
            ) : (
              <img
                src={`${import.meta.env.BASE_URL}mishkat-story-icon.png`}
                alt="شعار مشكاة"
                referrerPolicy="no-referrer"
                onError={() => setHeroLogoFailed(true)}
                className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 drop-shadow-[0_10px_30px_rgba(233,207,140,0.25)]"
              />
            )}

            <div>
              <p className="text-xs sm:text-sm font-medium text-[#e9cf8c] tracking-wide mb-1">
                من تطبيقات مشكاة · برمجيات نافعة للهاتف والحاسب
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-bold text-[#e9cf8c] leading-tight"
                style={{ textWrap: "balance" }}
              >
                مداد . كلمات — استوديو القراءة والأصوات المتعددة
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#b9b3a2] leading-relaxed">
                محرر تشكيل عربي، أصوات أطفال ونساء ورجال مع توجيه العمر والنبرة، حوار ثنائي بين صوتين، ومغيّر صوت محلي يعمل مجاناً على جهازك.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.md,.docx,.rtf,.csv,.srt,.vtt,.doc"
              onChange={(e) => void handleFileChange(e)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg border border-[#d4af5f]/40 bg-[#05292e]/85 hover:bg-[#0e5c63] hover:border-[#e9cf8c]/70 text-xs font-semibold text-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
            >
              <FolderOpen className="w-4 h-4 text-[#e9cf8c]" aria-hidden="true" />
              <span>رفع ملف نصي أو Word</span>
            </button>
          </div>
        </section>

        {/* Honest Capacity, Local Usage, and Recovery Indicators */}
        <UsageIndicatorsBar
          charCount={stats.charCount}
          wordCount={stats.wordCount}
          estimatedSeconds={stats.estimatedSeconds}
          usage={usage}
          recentRequestsCount={recentRequestsCount}
          cooldownRemaining={cooldownRemaining}
          cooldownScope={cooldownScope}
          secondsUntilDailyReset={secondsUntilDailyReset}
        />

        {cooldownRemaining > 0 && (
          <div
            role="alert"
            className="rounded-xl border border-rose-400/50 bg-rose-950/75 px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5">
              <Clock className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-rose-100 leading-relaxed">
                <p className="font-bold text-rose-200">
                  تم إيقاف القراءة السحابية مؤقتاً — الوقت المتبقي لاستعادة القدرة على إنتاج الصوت:{" "}
                  <span className="font-mono-nums text-base text-amber-200 px-1" dir="ltr">
                    {formatCountdown(cooldownRemaining)}
                  </span>
                </p>
                <p className="text-xs text-rose-200/85 mt-0.5">
                  يمكنك الآن استخدام مغيّر الصوت المحلي مجاناً (٠ Tokens) لتعديل صوتك أو أي ملف صوتي دون انتظار.
                </p>
              </div>
            </div>

            {studioMode !== "voice-changer" && (
              <button
                type="button"
                onClick={() => handleSelectMode("voice-changer", "studio-modes")}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-emerald-400 text-[#042319] hover:bg-emerald-300 text-xs font-bold whitespace-nowrap shrink-0"
              >
                <Wand2 className="w-4 h-4" aria-hidden="true" />
                <span>الانتقال لمغيّر الصوت المحلي</span>
              </button>
            )}
          </div>
        )}

        {/* Workspace Mode Switcher */}
        <div
          id="studio-modes"
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d4af5f]/25 pb-4"
        >
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#031e22]/85 border border-[#d4af5f]/30 rounded-xl">
            <button
              type="button"
              onClick={() => setStudioMode("single")}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                studioMode === "single"
                  ? "mk-gold-btn font-bold"
                  : "text-[#b9b3a2] hover:text-[#f3ead3]"
              }`}
            >
              <Mic2 className="w-4 h-4" aria-hidden="true" />
              <span>القارئ الفردي والتشكيل</span>
            </button>

            <button
              type="button"
              onClick={() => setStudioMode("dialogue")}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                studioMode === "dialogue"
                  ? "bg-rose-400 text-[#230916] font-bold"
                  : "text-[#b9b3a2] hover:text-rose-200"
              }`}
            >
              <MessagesSquare className="w-4 h-4" aria-hidden="true" />
              <span>حوار ثنائي بين صوتين</span>
            </button>

            <button
              type="button"
              onClick={() => setStudioMode("voice-changer")}
              className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                studioMode === "voice-changer"
                  ? "bg-emerald-400 text-[#042319] font-bold"
                  : "text-[#b9b3a2] hover:text-emerald-200"
              }`}
            >
              <Wand2 className="w-4 h-4" aria-hidden="true" />
              <span>مغيّر الصوت المحلي (٠ Tokens)</span>
            </button>
          </div>
        </div>

        {/* Mode 1: Single Speaker + Midad Editor */}
        {studioMode === "single" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Primary Editor & Audio Player (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <section
                aria-label="محرر النص والتشكيل"
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingFile(true);
                }}
                onDragLeave={() => setIsDraggingFile(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingFile(false);
                  const dropped = e.dataTransfer.files?.[0];
                  if (dropped) void importDocumentFile(dropped);
                }}
                className={`mk-sector-teal rounded-xl overflow-hidden transition-colors ${
                  isDraggingFile ? "ring-2 ring-teal-300" : ""
                }`}
              >
                {/* Editor Toolbar */}
                <div className="px-4 py-3 bg-[#04282f]/75 border-b border-teal-400/25 flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleNewDocument}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-[#05292e]/85 border border-[#d4af5f]/30 hover:bg-[#0e5c63] text-xs font-medium text-[#f3ead3] whitespace-nowrap shrink-0"
                  >
                    <FilePlus2 className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                    <span>نص جديد</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-[#05292e]/85 border border-[#e9cf8c]/45 hover:bg-[#0e5c63] text-xs font-semibold text-[#e9cf8c] whitespace-nowrap shrink-0"
                  >
                    <Upload className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                    <span>رفع ملف (Word / TXT)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handlePaste()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-[#05292e]/85 border border-[#d4af5f]/30 hover:bg-[#0e5c63] text-xs font-medium text-[#f3ead3] whitespace-nowrap shrink-0"
                  >
                    <ClipboardPaste className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                    <span>لصق</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => stepHistory(-1)}
                    disabled={historyIndex === 0}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-[#05292e]/85 border border-[#d4af5f]/30 hover:bg-[#0e5c63] disabled:opacity-40 text-xs font-medium text-[#f3ead3] whitespace-nowrap shrink-0"
                  >
                    <Undo2 className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                    <span>تراجع</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => stepHistory(1)}
                    disabled={historyIndex >= history.length - 1}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-[#05292e]/85 border border-[#d4af5f]/30 hover:bg-[#0e5c63] disabled:opacity-40 text-xs font-medium text-[#f3ead3] whitespace-nowrap shrink-0"
                  >
                    <Redo2 className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                    <span>إعادة</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRunSpellCheck}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg bg-[#05292e]/85 border border-[#d4af5f]/30 hover:bg-[#0e5c63] text-xs font-medium text-[#f3ead3] whitespace-nowrap shrink-0"
                  >
                    <SpellCheck className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                    <span>مراجعة الإملاء</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveDocument}
                    disabled={!stats.cleanText}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg mk-gold-btn disabled:bg-[#0a3d43] disabled:bg-none disabled:text-[#b9b3a2]/60 disabled:border disabled:border-[#d4af5f]/20 text-xs font-bold whitespace-nowrap shrink-0 mr-auto"
                  >
                    <Save className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>حفظ النص</span>
                  </button>
                </div>

                {/* Title Input */}
                <input
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  aria-label="عنوان النص"
                  placeholder="عنوان النص (اختياري)..."
                  className="w-full px-5 py-3 bg-[#05292e]/70 border-b border-[#d4af5f]/20 text-sm font-bold text-[#e9cf8c] placeholder:text-[#b9b3a2]/60 focus:outline-none focus:bg-[#042328]"
                />

                {/* Main Arabic / Bilingual Editor */}
                <textarea
                  ref={editorRef}
                  dir="auto"
                  lang="ar"
                  spellCheck
                  rows={8}
                  value={text}
                  onChange={(e) => {
                    const sel: [number, number] = [
                      e.target.selectionStart ?? 0,
                      e.target.selectionEnd ?? 0,
                    ];
                    commitTextChange(e.target.value, sel);
                  }}
                  onClick={syncSelectionFromEditor}
                  onKeyUp={syncSelectionFromEditor}
                  onSelect={syncSelectionFromEditor}
                  onBlur={syncSelectionFromEditor}
                  onKeyDown={handleEditorKeyDown}
                  aria-label="النص العربي"
                  placeholder="اكتب النص هنا أو الصقه... يمكنك فتح لوحة التشكيل والوقفات بالأسفل لضبط النطق."
                  className="w-full block px-5 py-4 bg-[#05292e]/55 text-lg sm:text-xl leading-loose text-[#f3ead3] placeholder:text-[#b9b3a2]/60 focus:outline-none focus:bg-[#042328]/80 resize-y min-h-[240px]"
                />

                <DiacriticsPanel
                  embedded
                  onApplyMark={handleApplyMark}
                  onInsertSymbol={handleInsertSymbol}
                  onRemoveMarks={handleRemoveMarks}
                  onInsertPause={handleInsertPause}
                />

                {/* Age Direction, Mood, Pace & Custom Direction */}
                <div className="px-5 py-4 bg-[#031e22]/60 border-t border-[#d4af5f]/25 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="age-direction-select"
                        className="block text-xs font-semibold text-[#e9cf8c] mb-1.5"
                      >
                        توجيه العمر والشخصية
                      </label>
                      <select
                        id="age-direction-select"
                        value={selectedAgeDirectionId}
                        onChange={(e) =>
                          setSelectedAgeDirectionId(e.target.value as AgeDirectionId)
                        }
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-xs text-[#f3ead3] focus:border-[#e9cf8c] focus:outline-none"
                      >
                        {AGE_DIRECTION_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="custom-direction-input"
                        className="block text-xs font-semibold text-[#e9cf8c] mb-1.5"
                      >
                        توجيه إضافي للنبرة (اختياري)
                      </label>
                      <input
                        id="custom-direction-input"
                        type="text"
                        value={customDirection}
                        onChange={(e) => setCustomDirection(e.target.value)}
                        placeholder="مثال: همس دافئ، أو نبرة إذاعية حازمة..."
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-xs text-[#f3ead3] placeholder:text-[#b9b3a2]/60 focus:border-[#e9cf8c] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {MOOD_OPTIONS.map((mood) => {
                        const active = mood.id === selectedMoodId;
                        return (
                          <button
                            key={mood.id}
                            type="button"
                            onClick={() => setSelectedMoodId(mood.id)}
                            className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              active
                                ? "mk-gold-btn font-bold"
                                : "bg-[#05292e]/85 border border-[#d4af5f]/30 text-[#f3ead3] hover:bg-[#0e5c63]"
                            }`}
                          >
                            {mood.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="inline-flex items-center gap-1 p-1 bg-[#05292e]/85 border border-[#d4af5f]/30 rounded-lg self-start shrink-0">
                      {PACE_OPTIONS.map((pace) => {
                        const active = pace.id === selectedPaceId;
                        return (
                          <button
                            key={pace.id}
                            type="button"
                            onClick={() => setSelectedPaceId(pace.id)}
                            className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              active
                                ? "mk-gold-btn font-bold"
                                : "text-[#b9b3a2] hover:text-[#f3ead3]"
                            }`}
                          >
                            {pace.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {isOverSingleLimit && (
                    <div
                      role="status"
                      className="flex items-start gap-2 rounded-lg border border-amber-400/40 bg-amber-950/35 px-3.5 py-2.5 text-xs text-amber-200 leading-relaxed"
                    >
                      <AlertCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        النص الحالي طويل (
                        <span className="font-mono-nums font-semibold">
                          {stats.charCount.toLocaleString("ar-EG")}
                        </span>{" "}
                        حرفاً، والحد الأقصى للمقطع الواحد{" "}
                        <span className="font-mono-nums font-semibold">٣٬٠٠٠</span> حرف). عند الضغط على زر القراءة سيتم تقسيمه تلقائياً إلى{" "}
                        <span className="font-mono-nums font-semibold">
                          {smartChunkCount.toLocaleString("ar-EG")}
                        </span>{" "}
                        أجزاء وتشغيلها بالتتابع.
                      </span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#d4af5f]/20">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => downloadPlainText(text, docTitle, ".txt")}
                        disabled={!stats.cleanText}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-medium text-[#f3ead3] hover:bg-[#0e5c63] disabled:opacity-40 whitespace-nowrap shrink-0"
                      >
                        <Download className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                        <span>تنزيل TXT</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleSplitIntoQueue}
                        disabled={!stats.cleanText}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-medium text-[#f3ead3] hover:bg-[#0e5c63] disabled:opacity-40 whitespace-nowrap shrink-0"
                      >
                        <Split className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                        <span>تقسيم للقائمة</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleAddToQueue}
                        disabled={!stats.cleanText}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-semibold text-[#f3ead3] hover:bg-[#0e5c63] disabled:opacity-40 whitespace-nowrap shrink-0"
                      >
                        <ListPlus className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                        <span>أضف للقائمة</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {hasSelection && (
                        <button
                          type="button"
                          onClick={() => void handleReadText(true)}
                          disabled={isGeneratingMain || cooldownRemaining > 0}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[40px] rounded-lg border border-[#e9cf8c]/60 bg-[#e9cf8c]/15 hover:bg-[#e9cf8c]/25 text-xs font-semibold text-[#e9cf8c] disabled:opacity-40 whitespace-nowrap shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>اقرأ التحديد</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => void handleReadText(false)}
                        disabled={
                          !stats.cleanText ||
                          isGeneratingMain ||
                          cooldownRemaining > 0
                        }
                        className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] rounded-lg text-sm font-bold mk-gold-btn disabled:bg-[#0a3d43] disabled:bg-none disabled:text-[#b9b3a2]/60 disabled:border disabled:border-[#d4af5f]/20 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9cf8c]"
                      >
                        {isGeneratingMain ? (
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Volume2 className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>
                          {cooldownRemaining > 0
                            ? `انتظار (${formatCountdown(cooldownRemaining)})`
                            : isGeneratingMain
                            ? "جاري التسجيل..."
                            : isOverSingleLimit
                            ? `تقسيم وقراءة (${smartChunkCount.toLocaleString("ar-EG")} أجزاء) بصوت ${selectedPersona.name}`
                            : `اقرأ بصوت ${selectedPersona.name}`}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {editorNotice && (
                <p role="status" className="text-xs text-[#e9cf8c] px-1">
                  {editorNotice}
                </p>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-950/60 px-4 py-3 text-sm text-rose-200"
                >
                  <AlertCircle
                    className="w-4 h-4 text-rose-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{errorMessage}</span>
                </div>
              )}

              {spellReviewOpen && (
                <section
                  aria-label="نتائج المراجعة الإملائية"
                  className="mk-sector-teal rounded-xl p-5"
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <h2 className="font-display text-lg font-bold text-[#e9cf8c]">
                      نتائج المراجعة الإملائية
                    </h2>
                    <button
                      type="button"
                      onClick={() => setSpellReviewOpen(false)}
                      className="text-xs text-[#b9b3a2] hover:text-[#e9cf8c]"
                    >
                      إغلاق
                    </button>
                  </div>

                  {spellIssues.length === 0 ? (
                    <p className="text-xs text-emerald-300">
                      لم تكشف القواعد المدمجة ملاحظات إملائية شائعة أو حركات متعارضة في النص الحالي.
                    </p>
                  ) : (
                    <ol className="space-y-2 mt-3">
                      {spellIssues.slice(0, 100).map((issue, idx) => (
                        <li
                          key={`${issue.start}-${idx}`}
                          className="flex flex-wrap items-center justify-between gap-2 py-2 border-b border-[#d4af5f]/20 last:border-b-0 text-xs"
                        >
                          <span className="text-[#f3ead3] font-medium">{issue.label}</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                const el = editorRef.current;
                                if (!el) return;
                                el.focus();
                                el.setSelectionRange(
                                  issue.start,
                                  issue.start + issue.original.length
                                );
                                setSelection([
                                  issue.start,
                                  issue.start + issue.original.length,
                                ]);
                              }}
                              className="px-2.5 py-1.5 rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-[#f3ead3] hover:bg-[#0e5c63]"
                            >
                              تحديد
                            </button>
                            {issue.fix && (
                              <button
                                type="button"
                                onClick={() => {
                                  const nextText =
                                    text.slice(0, issue.start) +
                                    issue.fix +
                                    text.slice(issue.start + issue.original.length);
                                  const cursor = issue.start + issue.fix!.length;
                                  commitTextChange(nextText, [cursor, cursor], true);
                                  setSpellIssues(reviewArabicText(nextText));
                                }}
                                className="px-2.5 py-1.5 rounded-lg mk-gold-btn font-bold"
                              >
                                استبدال بـ «{issue.fix}»
                              </button>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              )}

              <AudioPlayerBar
                audioUrl={activeAudioUrl}
                title={activeAudioTitle}
                subtitle={activeAudioSubtitle}
                isGenerating={isGeneratingMain || previewingId !== null}
                autoPlaySignal={autoPlaySignal}
                externalAudioRef={audioElRef}
                onEnded={handleAudioEnded}
                onPlaybackChange={setIsPlayingAudio}
                onAutoplayBlocked={setPreviewAutoplayBlocked}
              />
            </div>

            {/* Sidebar: Multi-Voice Selector, Diacritics & Samples (5 cols) */}
            <aside className="lg:col-span-5 space-y-6">
              <PersonaSelector
                personas={VOICE_PERSONAS}
                selectedId={selectedPersonaId}
                previewingId={previewingId}
                activePreviewId={activePreviewId}
                isPlayingPreview={isPlayingAudio && activePreviewId !== null}
                previewBlocked={previewAutoplayBlocked}
                previewError={previewError}
                cooldownRemaining={cooldownRemaining}
                onSelect={handleSelectPersona}
                onPreview={(persona) => void handlePreviewPersona(persona)}
                onStopPreview={handleStopPreview}
                onResumePreview={handleResumePreview}
              />

              <section id="samples" aria-labelledby="samples-heading">
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <h2
                    id="samples-heading"
                    className="font-display text-xl font-bold text-violet-300"
                  >
                    نماذج نصوص جاهزة
                  </h2>
                  <span className="text-xs text-[#c7bee3]">ضغطة واحدة للتعبئة</span>
                </div>

                <div className="mk-sector-violet rounded-xl divide-y divide-violet-400/20 overflow-hidden">
                  {SAMPLE_TEXTS.map((sample) => (
                    <button
                      key={sample.id}
                      type="button"
                      onClick={() => handleSelectSample(sample)}
                      className="w-full p-4 text-right hover:bg-[#312358]/65 transition-colors flex items-start gap-3 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-violet-300"
                    >
                      <BookOpen
                        className="w-4 h-4 text-violet-300 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#c7bee3]">
                          <span className="font-display text-base font-bold text-[#f3ead3]">
                            {sample.title}
                          </span>
                          <span aria-hidden="true" className="text-violet-300/45">
                            ·
                          </span>
                          <span>{sample.category}</span>
                        </div>
                        <p
                          className="text-xs text-[#c7bee3] mt-1 leading-relaxed line-clamp-2"
                          dir="auto"
                        >
                          {sample.text}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        )}

        {/* Mode 2: Dual-Speaker Dialogue Studio */}
        {studioMode === "dialogue" && (
          <div className="space-y-6">
            <DialogueStudio
              isGenerating={isGeneratingDialogue}
              cooldownRemaining={cooldownRemaining}
              onGenerateDialogue={handleGenerateDialogue}
            />

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-950/60 px-4 py-3 text-sm text-rose-200"
              >
                <AlertCircle
                  className="w-4 h-4 text-rose-300 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{errorMessage}</span>
              </div>
            )}

            <AudioPlayerBar
              audioUrl={activeAudioUrl}
              title={activeAudioTitle}
              subtitle={activeAudioSubtitle}
              isGenerating={isGeneratingDialogue}
              autoPlaySignal={autoPlaySignal}
              externalAudioRef={audioElRef}
              onEnded={handleAudioEnded}
              onPlaybackChange={setIsPlayingAudio}
              onAutoplayBlocked={setPreviewAutoplayBlocked}
            />
          </div>
        )}

        {/* Mode 3: Local Web Audio API Voice Changer */}
        {studioMode === "voice-changer" && (
          <VoiceChangerStudio
            studioAudioUrl={activeAudioUrl}
            studioAudioTitle={activeAudioTitle}
          />
        )}

        {/* Sequential Reading Queue */}
        <ReadingQueue
          items={queue}
          activeQueueItemId={activeQueueItemId}
          isPlayingAll={isPlayingAll}
          isPlayingAudio={isPlayingAudio}
          onPlayAll={handlePlayAll}
          onStopPlayAll={() => setIsPlayingAll(false)}
          onPlayItem={(item) => void playQueueItem(item, false)}
          onRegenerateItem={(item) => void handleRegenerateQueueItem(item)}
          onMoveItem={handleMoveItem}
          onRemoveItem={handleRemoveItem}
          onClearAll={() => {
            setIsPlayingAll(false);
            setActiveQueueItemId(null);
            setQueue([]);
          }}
          onLoadStarterBatch={() => setQueue(createInitialQueue())}
        />

        {/* Local Saved Scripts & Plain/SSML Export */}
        <SavedAndExportPanel
          editorText={text}
          editorTitle={docTitle}
          documents={savedDocs}
          activeDocId={activeDocId}
          onSaveCurrent={handleSaveDocument}
          onLoadDocument={handleLoadDocument}
          onDeleteDocument={handleDeleteDocument}
        />
      </main>

      <footer className="border-t border-[#d4af5f]/30 bg-[#031e22]/85 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#b9b3a2]">
          <span className="font-display text-sm text-[#e9cf8c]">
            مداد . كلمات · Mishkat Apps — برمجيات نافعة للهاتف والحاسب
          </span>
          <span>قابل للتثبيت على أندرويد وآيفون والحاسب · WAV ٢٤ كيلوهرتز</span>
        </div>
      </footer>
    </div>
  );
}
