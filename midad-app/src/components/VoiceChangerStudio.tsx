import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  AlertCircle,
  Download,
  Loader2,
  Mic,
  RotateCcw,
  Search,
  Sliders,
  Square,
  Upload,
  Wand2,
} from "lucide-react";
import { downloadAudioUrl, formatAudioTime } from "../utils/audio";
import {
  VOICE_EFFECT_PRESETS,
  decodeAudioBlob,
  processVoiceBufferLocally,
} from "../utils/voiceChangerDsp";
import type {
  VoiceEffectCategory,
  VoiceEffectFilterMode,
  VoiceEffectPreset,
  VoiceEffectSettings,
} from "../utils/voiceChangerDsp";

interface VoiceChangerStudioProps {
  studioAudioUrl: string | null;
  studioAudioTitle: string;
}

const PRESET_TABS: Array<{ id: "all" | VoiceEffectCategory; label: string }> = [
  { id: "all", label: `الكل (${VOICE_EFFECT_PRESETS.length.toLocaleString("ar-EG")})` },
  { id: "age", label: "العمر والجنس" },
  { id: "female", label: "أصوات نسائية" },
  { id: "character", label: "شخصيات وأداء" },
  { id: "environment", label: "المكان والبث" },
  { id: "creative", label: "إبداعي ومؤثرات" },
];

const FILTER_MODE_OPTIONS: Array<{ value: VoiceEffectFilterMode; label: string }> = [
  { value: "none", label: "بدون فلتر" },
  { value: "podcast", label: "مايكروفون بودكاست" },
  { value: "warm", label: "دافئ وعميق" },
  { value: "bright", label: "واضح ومشرق" },
  { value: "cinematic", label: "سينمائي ملحمي" },
  { value: "asmr", label: "قريب وحميمي (ASMR)" },
  { value: "whisper", label: "همس ناعم" },
  { value: "cathedral", label: "قبة واسعة وصدى رحب" },
  { value: "stage_mic", label: "منصة مسرح وحفل" },
  { value: "megaphone", label: "مكبر صوت (بوق)" },
  { value: "walkie", label: "جهاز لاسلكي" },
  { value: "telephone", label: "هاتف قديم" },
  { value: "radio", label: "مذياع / راديو" },
  { value: "lofi", label: "شريط كاسيت قديم" },
  { value: "underwater", label: "تحت الماء" },
  { value: "behind_wall", label: "من خلف جدار" },
  { value: "feminine", label: "أنثوي ناعم" },
];

export function VoiceChangerStudio({
  studioAudioUrl,
  studioAudioTitle,
}: VoiceChangerStudioProps) {
  const [sourceName, setSourceName] = useState<string>("");
  const [sourceBuffer, setSourceBuffer] = useState<AudioBuffer | null>(null);
  const [sourcePreviewUrl, setSourcePreviewUrl] = useState<string | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [recordingSec, setRecordingSec] = useState(0);

  const [presetCategory, setPresetCategory] = useState<"all" | VoiceEffectCategory>("all");
  const [presetQuery, setPresetQuery] = useState("");
  const [settings, setSettings] = useState<VoiceEffectSettings>(
    VOICE_EFFECT_PRESETS[2].settings // Default: بنت صغيرة (٧–٩ سنوات)
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputDurationSec, setOutputDurationSec] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recTimerRef = useRef<number | null>(null);
  const createdUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      if (recTimerRef.current) window.clearInterval(recTimerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      for (const u of createdUrlsRef.current) {
        URL.revokeObjectURL(u);
      }
    };
  }, []);

  const trackUrl = (url: string) => {
    createdUrlsRef.current.push(url);
    return url;
  };

  const applyPreset = (preset: VoiceEffectPreset) => {
    setSettings({ ...preset.settings });
  };

  const visiblePresets = useMemo(() => {
    const q = presetQuery.trim().toLowerCase();
    return VOICE_EFFECT_PRESETS.filter((p) => {
      if (presetCategory !== "all" && p.category !== presetCategory) return false;
      if (!q) return true;
      return (
        p.label.toLowerCase().includes(q) ||
        p.ageOrTag.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [presetCategory, presetQuery]);

  const loadAudioBlob = async (blob: Blob, label: string) => {
    setErrorMsg(null);
    try {
      const decoded = await decodeAudioBlob(blob);
      const previewUrl = trackUrl(URL.createObjectURL(blob));
      setSourceBuffer(decoded);
      setSourceName(label);
      setSourcePreviewUrl(previewUrl);
      setOutputUrl(null);
    } catch {
      setErrorMsg("تعذر فك ترميز الملف الصوتي. جرّب صيغة WAV أو MP3 أو WebM.");
    }
  };

  const handleStartRecording = async () => {
    setErrorMsg(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMsg("التسجيل بالميكروفون غير مدعوم في هذا المتصفح.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const chunks: BlobPart[] = [];
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunks.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        if (recTimerRef.current) {
          window.clearInterval(recTimerRef.current);
          recTimerRef.current = null;
        }
        setIsRecording(false);
        const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
        if (blob.size > 0) {
          void loadAudioBlob(blob, "تسجيل الميكروفون");
        }
      };

      setRecordingSec(0);
      setIsRecording(true);
      recorder.start();
      recTimerRef.current = window.setInterval(() => {
        setRecordingSec((s) => s + 1);
      }, 1000);
    } catch {
      setErrorMsg("لم يتم منح إذن الميكروفون. فعّل إذن الميكروفون من إعدادات المتصفح.");
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    await loadAudioBlob(file, file.name.replace(/\.[^.]+$/, ""));
  };

  const handleImportFromStudio = async () => {
    if (!studioAudioUrl) return;
    try {
      const res = await fetch(studioAudioUrl);
      const blob = await res.blob();
      await loadAudioBlob(blob, studioAudioTitle || "صوت الاستوديو");
    } catch {
      setErrorMsg("تعذر استيراد المقطع الحالي من الاستوديو.");
    }
  };

  const handleProcessAudio = async () => {
    if (!sourceBuffer || isProcessing) return;
    setErrorMsg(null);
    setIsProcessing(true);

    try {
      const result = await processVoiceBufferLocally(sourceBuffer, settings);
      trackUrl(result.url);
      setOutputUrl(result.url);
      setOutputDurationSec(result.durationSec);
    } catch {
      setErrorMsg("حدث خطأ أثناء معالجة الصوت محلياً.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <section id="voice-changer" aria-labelledby="vc-heading" className="space-y-6">
      <div>
        <h2 id="vc-heading" className="font-display text-2xl font-bold text-emerald-300">
          مغيّر الصوت المحلي (Web Audio API)
        </h2>
        <p className="text-sm text-[#bfe0d2] mt-1">
          {VOICE_EFFECT_PRESETS.length.toLocaleString("ar-EG")} فلتراً وشخصية جاهزة حسب العمر والجنس والأداء والبيئة، منها أصوات نسائية متنوعة، مع تحكّم كامل في طبقة الصوت والحنجرة والكورال والخشونة والصدى مباشرةً على جهازك بـ ٠ Tokens.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Input, Presets & Output Column (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {/* Source Selector Card */}
          <div className="mk-sector-jade rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-emerald-300">
                ١. مصدر الصوت
              </h3>
              <span className="text-xs text-emerald-300 font-medium font-mono-nums">
                معالجة محلية · ٠ Tokens
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {isRecording ? (
                <button
                  type="button"
                  onClick={handleStopRecording}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Square className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="font-mono-nums">
                    إيقاف التسجيل ({formatAudioTime(recordingSec)})
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleStartRecording()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg mk-gold-btn text-xs font-bold transition-all whitespace-nowrap shrink-0"
                >
                  <Mic className="w-4 h-4" aria-hidden="true" />
                  <span>تسجيل بالميكروفون</span>
                </button>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="audio/*"
                onChange={(e) => void handleFileUpload(e)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#d4af5f]/40 bg-[#05292e]/85 hover:bg-[#0e5c63] text-xs font-semibold text-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
              >
                <Upload className="w-4 h-4 text-[#e9cf8c]" aria-hidden="true" />
                <span>رفع ملف صوتي</span>
              </button>

              {studioAudioUrl && (
                <button
                  type="button"
                  onClick={() => void handleImportFromStudio()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-[#e9cf8c]/55 bg-[#e9cf8c]/12 hover:bg-[#e9cf8c]/22 text-xs font-semibold text-[#e9cf8c] transition-colors whitespace-nowrap shrink-0"
                >
                  <Wand2 className="w-4 h-4" aria-hidden="true" />
                  <span>استيراد صوت الاستوديو</span>
                </button>
              )}
            </div>

            {sourceBuffer && sourcePreviewUrl ? (
              <div className="pt-4 border-t border-[#d4af5f]/20 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-[#b9b3a2]">
                  <span className="font-semibold text-[#f3ead3]">
                    الصوت الأصلي: {sourceName}
                  </span>
                  <span className="font-mono-nums text-[#e9cf8c]">
                    {formatAudioTime(sourceBuffer.duration)}
                  </span>
                </div>
                <audio controls src={sourcePreviewUrl} className="w-full" />
              </div>
            ) : (
              <p className="text-xs text-[#b9b3a2] pt-2">
                سجّل مقطعاً بصوتك أو ارفع أي ملف صوتي (WAV / MP3 / M4A) لتعديله محلياً.
              </p>
            )}
          </div>

          {/* Preset Effects Grid with Categories & Search */}
          <div className="mk-sector-jade rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-emerald-300">
                ٢. اختر الفلتر أو الشخصية (
                <span className="font-mono-nums">
                  {visiblePresets.length.toLocaleString("ar-EG")}
                </span>
                )
              </h3>

              <button
                type="button"
                onClick={() => void handleProcessAudio()}
                disabled={!sourceBuffer || isProcessing}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg text-xs font-bold bg-emerald-400 text-[#042319] hover:bg-emerald-300 disabled:bg-[#0a3627] disabled:text-[#b9b3a2]/60 disabled:border disabled:border-emerald-400/20 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0"
              >
                {isProcessing ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Wand2 className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{isProcessing ? "جاري التحويل..." : "تطبيق التأثير ومعاينة"}</span>
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#08241a]/85 border border-emerald-400/30 rounded-lg">
                {PRESET_TABS.map((tab) => {
                  const active = tab.id === presetCategory;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPresetCategory(tab.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? "bg-emerald-400 text-[#042319] font-bold"
                          : "text-[#bfe0d2] hover:text-[#f3ead3]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative sm:w-56 shrink-0">
                <Search
                  className="w-3.5 h-3.5 text-[#b9b3a2] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={presetQuery}
                  onChange={(e) => setPresetQuery(e.target.value)}
                  placeholder="بحث في الفلاتر..."
                  aria-label="بحث في فلاتر الصوت"
                  className="w-full min-h-[38px] pr-8 pl-3 py-1.5 rounded-lg border border-[#d4af5f]/30 bg-[#05292e]/90 text-xs text-[#f3ead3] placeholder:text-[#b9b3a2]/60 focus:border-[#e9cf8c] focus:outline-none"
                />
              </div>
            </div>

            {visiblePresets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[440px] overflow-y-auto pr-0.5">
                {visiblePresets.map((preset) => {
                  const active = settings.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`p-3.5 rounded-lg border text-right transition-colors ${
                        active
                          ? "border-[#e9cf8c] bg-[#e9cf8c]/15 text-[#f3ead3]"
                          : "border-[#d4af5f]/25 bg-[#05292e]/75 hover:bg-[#0e5c63]/70 text-[#f3ead3]"
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-base font-bold font-display text-[#e9cf8c]">
                          {preset.label}
                        </span>
                        <span className="text-[11px] text-[#b9b3a2] shrink-0">
                          {preset.ageOrTag}
                        </span>
                      </div>
                      <div className="text-xs text-[#b9b3a2] mt-1">{preset.description}</div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="py-8 text-center space-y-2.5 border border-[#d4af5f]/20 rounded-lg bg-[#05292e]/50">
                <p className="text-xs text-[#b9b3a2]">
                  لا توجد فلاتر مطابقة لـ «{presetQuery}» في هذا التصنيف.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPresetCategory("all");
                    setPresetQuery("");
                  }}
                  className="px-3 py-1.5 rounded-md border border-[#d4af5f]/40 text-xs font-semibold text-[#e9cf8c] hover:bg-[#e9cf8c]/10 whitespace-nowrap"
                >
                  عرض جميع الفلاتر
                </button>
              </div>
            )}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-950/60 px-4 py-3 text-sm text-rose-200"
            >
              <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Processed Output Player */}
          {outputUrl && (
            <div className="mk-sector-jade rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-emerald-300">
                    النتيجة بعد التعديل
                  </h3>
                  <p className="text-xs text-[#bfe0d2] font-mono-nums">
                    المدة: {formatAudioTime(outputDurationSec)} · WAV محلي
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadAudioUrl(
                      outputUrl,
                      `${sourceName || "voice"}-${settings.presetId}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-emerald-400/40 bg-[#08241a]/85 text-xs font-semibold text-[#f3ead3] hover:bg-[#0f4732] whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                  <span>تحميل الصوت المعدّل (WAV)</span>
                </button>
              </div>

              <audio controls autoPlay src={outputUrl} className="w-full" />
            </div>
          )}
        </div>

        {/* Manual Fine-Tuning Column (5 cols) */}
        <aside className="lg:col-span-5 mk-sector-jade rounded-xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-300" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-emerald-300">
                ضبط يدوي دقيق
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setSettings({ ...VOICE_EFFECT_PRESETS[0].settings })}
              className="inline-flex items-center gap-1 text-xs text-[#b9b3a2] hover:text-[#e9cf8c] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>إعادة ضبط</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#f3ead3]">
                  طبقة الصوت (تغليظ ← تنعيم)
                </span>
                <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                  {settings.pitchSemitones > 0
                    ? `+${settings.pitchSemitones}`
                    : settings.pitchSemitones}{" "}
                  st
                </span>
              </div>
              <input
                type="range"
                min={-8}
                max={8}
                step={0.5}
                dir="ltr"
                value={settings.pitchSemitones}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    pitchSemitones: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#e9cf8c]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#f3ead3]">
                  طابع الحنجرة والعمر (عميق ← طفولي)
                </span>
                <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                  {Math.round(settings.formantTilt * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={-1}
                max={1}
                step={0.05}
                dir="ltr"
                value={settings.formantTilt}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    formantTilt: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#e9cf8c]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#f3ead3]">سرعة التشغيل</span>
                <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                  {settings.speed.toFixed(2)}x
                </span>
              </div>
              <input
                type="range"
                min={0.75}
                max={1.35}
                step={0.05}
                dir="ltr"
                value={settings.speed}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    speed: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#e9cf8c]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#f3ead3]">
                  اهتزاز الصوت (كبير السن / تموّج)
                </span>
                <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                  {Math.round(settings.vibratoDepth * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                dir="ltr"
                value={settings.vibratoDepth}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    vibratoDepth: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#e9cf8c]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#f3ead3]">الصدى واتساع المكان</span>
                <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                  {Math.round(settings.echoWet * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={0.85}
                step={0.05}
                dir="ltr"
                value={settings.echoWet}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    echoWet: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#e9cf8c]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#f3ead3]">
                  تعدد الأصوات / الكورال (Chorus)
                </span>
                <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                  {Math.round(settings.chorusMix * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                dir="ltr"
                value={settings.chorusMix}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    chorusMix: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#e9cf8c]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#f3ead3]">
                  خشونة وتشبيع الصوت (Drive)
                </span>
                <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                  {Math.round(settings.distortionDrive * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                dir="ltr"
                value={settings.distortionDrive}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    distortionDrive: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#e9cf8c]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[#f3ead3]">تأثير الروبوت</span>
                <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                  {Math.round(settings.robotMix * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                dir="ltr"
                value={settings.robotMix}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    robotMix: Number(e.target.value),
                  }))
                }
                className="w-full accent-[#e9cf8c]"
              />
            </div>

            {settings.robotMix > 0.01 && (
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-[#f3ead3]">تردد نغمة الروبوت</span>
                  <span className="font-mono-nums text-[#e9cf8c]" dir="ltr">
                    {settings.robotFreqHz} Hz
                  </span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={120}
                  step={2}
                  dir="ltr"
                  value={settings.robotFreqHz}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      presetId: "custom",
                      robotFreqHz: Number(e.target.value),
                    }))
                  }
                  className="w-full accent-[#e9cf8c]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="vc-filter-mode"
                className="block text-xs font-semibold text-[#f3ead3] mb-1.5"
              >
                مرشّح الصوت والبيئة ({FILTER_MODE_OPTIONS.length.toLocaleString("ar-EG")} وضعاً)
              </label>
              <select
                id="vc-filter-mode"
                value={settings.filterMode}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    presetId: "custom",
                    filterMode: e.target.value as VoiceEffectFilterMode,
                  }))
                }
                className="w-full min-h-[40px] px-3 py-2 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-xs text-[#f3ead3] focus:border-[#e9cf8c] focus:outline-none"
              >
                {FILTER_MODE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
