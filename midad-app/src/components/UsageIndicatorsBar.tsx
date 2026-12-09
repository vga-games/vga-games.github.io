import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  ShieldAlert,
  Wand2,
} from "lucide-react";
import type { UsageStats } from "../types/tts";
import { formatAudioTime, formatCountdown } from "../utils/audio";

interface UsageIndicatorsBarProps {
  charCount: number;
  wordCount: number;
  estimatedSeconds: number;
  usage: UsageStats;
  recentRequestsCount: number;
  cooldownRemaining: number;
  cooldownScope: "daily" | "minute" | null;
  secondsUntilDailyReset: number;
}

const MAX_CLIP_CHARS = 3000;
const SOFT_DAILY_REQUEST_WARN = 40;
const SOFT_DAILY_CHAR_WARN = 40_000;

export function UsageIndicatorsBar({
  charCount,
  wordCount,
  estimatedSeconds,
  usage,
  recentRequestsCount,
  cooldownRemaining,
  cooldownScope,
  secondsUntilDailyReset,
}: UsageIndicatorsBarProps) {
  const capacityRatio = Math.min(100, Math.round((charCount / MAX_CLIP_CHARS) * 100));
  const isOverLimit = charCount > MAX_CLIP_CHARS;
  const isCoolingDown = cooldownRemaining > 0;
  const isHighDailyUsage =
    usage.requestsToday >= SOFT_DAILY_REQUEST_WARN || usage.charsToday >= SOFT_DAILY_CHAR_WARN;

  return (
    <section
      aria-label="تنبيه الحد اليومي ومؤشرات السعة والاستخدام"
      className="mk-sector-amber rounded-xl p-4 sm:px-5 space-y-4"
    >
      {/* Pre-Use Daily Usage Notice & Live Recovery / Daily Reset Timer */}
      <div
        role={isCoolingDown ? "alert" : "region"}
        aria-label="تنبيه حد الاستخدام اليومي قبل القراءة وتغيير الصوت"
        className={`rounded-lg px-4 py-3 border ${
          isCoolingDown
            ? "bg-rose-950/60 border-rose-400/50"
            : isHighDailyUsage
            ? "bg-amber-950/65 border-amber-400/55"
            : "bg-[#221907]/75 border-amber-300/30"
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            {isCoolingDown ? (
              <ShieldAlert className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <div className="space-y-1 text-xs leading-relaxed">
              <p className="font-bold text-amber-200 text-sm">
                تنبيه مهم قبل استخدام القراءة وتغيير الصوت:
              </p>
              <p className="text-[#f3ead3]">
                <strong className="text-amber-300">١. القراءة الفردية والحوار الثنائي (Gemini AI):</strong>{" "}
                تخضع لحد الطلبات والحروف اليومي والدقيقي لباقة مفتاح الخدمة (الحد الفردي للمقطع ٣٬٠٠٠ حرف والنصوص الأطول تُقسّم تلقائياً إلى عدة طلبات).
                {isHighDailyUsage && !isCoolingDown && (
                  <span className="text-amber-200 font-semibold">
                    {" "}
                    — استهلاكك اليوم مرتفع ({usage.requestsToday} طلباً)، يُنصح بتجربة المقاطع القصيرة قبل القراءة الكاملة.
                  </span>
                )}
              </p>
              <p className="text-emerald-200 flex items-center gap-1.5 flex-wrap">
                <Wand2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-emerald-300">٢. مغيّر الصوت المحلي:</strong>{" "}
                  يعمل على جهازك بـ <strong>٠ Tokens (بلا حد يومي)</strong>، ومتاح دائماً لتسجيل وتعديل الأصوات حتى أثناء فترة التهدئة.
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-1.5 shrink-0 bg-[#1a1305]/80 border border-amber-300/30 rounded-lg px-3.5 py-2.5">
            <span className="text-[11px] font-semibold text-amber-200">
              {isCoolingDown
                ? cooldownScope === "daily"
                  ? "متبقي حتى استعادة إنتاج الصوت (الحد اليومي)"
                  : "متبقي حتى استعادة إنتاج الصوت"
                : "تجدد عداد الاستخدام اليومي تلقائياً خلال"}
            </span>
            <div
              className={`font-mono-nums text-xl font-bold tracking-wider ${
                isCoolingDown ? "text-rose-300" : "text-amber-300"
              }`}
              dir="ltr"
            >
              {isCoolingDown
                ? formatCountdown(cooldownRemaining)
                : formatCountdown(secondsUntilDailyReset)}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Telemetry Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 md:divide-x md:divide-x-reverse md:divide-amber-300/25 pt-1">
        {/* 1. Current Clip Capacity */}
        <div className="md:pl-5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#d6cbb0] mb-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#f3ead3]">
              <FileText className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              سعة المقطع الحالي
            </span>
            <span
              className={`font-mono-nums font-medium ${
                isOverLimit ? "text-rose-300" : "text-amber-200"
              }`}
            >
              {charCount} / {MAX_CLIP_CHARS} حرف
            </span>
          </div>

          <div className="w-full h-1.5 bg-[#1c1506] rounded-full overflow-hidden mb-2 border border-amber-300/20">
            <div
              className={`h-full transition-[width] duration-150 ${
                isOverLimit
                  ? "bg-rose-400"
                  : capacityRatio > 80
                  ? "bg-amber-400"
                  : "bg-[#e9cf8c]"
              }`}
              style={{ width: `${capacityRatio}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#d6cbb0] font-mono-nums">
            <span>{wordCount} كلمة</span>
            <span aria-hidden="true" className="text-amber-300/40">
              ·
            </span>
            <span>المدة التقديرية ~ {formatAudioTime(estimatedSeconds)}</span>
            {isOverLimit && (
              <>
                <span aria-hidden="true" className="text-amber-300/40">
                  ·
                </span>
                <span className="text-amber-200 font-sans">
                  يُقسّم تلقائياً عند القراءة
                </span>
              </>
            )}
          </div>
        </div>

        {/* 2. Local Session & Daily Usage */}
        <div className="md:px-5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#d6cbb0] mb-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#f3ead3]">
              <Activity className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              الاستهلاك الفعلي اليوم
            </span>
            <span className="font-mono-nums text-[11px] text-amber-200/90" dir="ltr">
              Reset: {formatCountdown(secondsUntilDailyReset)}
            </span>
          </div>

          <div className="flex items-baseline gap-2 text-sm font-mono-nums text-amber-200 font-semibold">
            <span>{usage.requestsToday} طلب</span>
            <span aria-hidden="true" className="text-amber-300/40 font-normal">
              ·
            </span>
            <span>{recentRequestsCount} في آخر دقيقة</span>
          </div>

          <div className="mt-1.5 flex items-center gap-2 text-xs text-[#d6cbb0] font-mono-nums">
            <span>{usage.charsToday.toLocaleString("en-US")} حرف مقروء</span>
            <span aria-hidden="true" className="text-amber-300/40">
              ·
            </span>
            <span>{formatAudioTime(usage.audioSecondsToday)} صوت مولّد</span>
          </div>
        </div>

        {/* 3. Real Recovery / API Readiness */}
        <div className="md:pr-5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#d6cbb0] mb-2">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#f3ead3]">
              <Clock className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              حالة استعادة إنتاج الصوت
            </span>
          </div>

          {isCoolingDown ? (
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-rose-300">
                <Clock className="w-4 h-4 text-rose-300 shrink-0" aria-hidden="true" />
                <span className="font-mono-nums">
                  متاح خلال {formatCountdown(cooldownRemaining)}
                </span>
              </div>
              <p className="text-xs text-[#d6cbb0] mt-1 leading-relaxed">
                أزرار القراءة السحابية متوقفة مؤقتاً لحين انتهاء العداد؛ ومغيّر الصوت المحلي متاح بلا حدود.
              </p>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-emerald-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                <span>جاهز لإنتاج الصوت الآن</span>
              </div>
              <p className="text-xs text-[#d6cbb0] mt-1 leading-relaxed">
                عند الوصول للحد اليومي أو الدقيقي للخدمة، يعمل عدّاد الاستعادة تلقائياً هنا ويُحفظ حتى بعد تحديث الصفحة.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
