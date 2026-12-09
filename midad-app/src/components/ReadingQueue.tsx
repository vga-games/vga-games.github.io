import {
  ArrowDown,
  ArrowUp,
  Download,
  ListMusic,
  Loader2,
  Play,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { MOOD_OPTIONS, VOICE_PERSONAS } from "../data/voicesAndSamples";
import type { QueueItem } from "../types/tts";
import { downloadAudioUrl } from "../utils/audio";

interface ReadingQueueProps {
  items: QueueItem[];
  activeQueueItemId: string | null;
  isPlayingAll: boolean;
  isPlayingAudio: boolean;
  onPlayAll: () => void;
  onStopPlayAll: () => void;
  onPlayItem: (item: QueueItem) => void;
  onRegenerateItem: (item: QueueItem) => void;
  onMoveItem: (index: number, direction: -1 | 1) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onLoadStarterBatch: () => void;
}

export function ReadingQueue({
  items,
  activeQueueItemId,
  isPlayingAll,
  isPlayingAudio,
  onPlayAll,
  onStopPlayAll,
  onPlayItem,
  onRegenerateItem,
  onMoveItem,
  onRemoveItem,
  onClearAll,
  onLoadStarterBatch,
}: ReadingQueueProps) {
  const personaNameMap = Object.fromEntries(VOICE_PERSONAS.map((p) => [p.id, p.name]));
  const moodLabelMap = Object.fromEntries(MOOD_OPTIONS.map((m) => [m.id, m.label]));

  const readyCount = items.filter((item) => item.status === "ready").length;

  return (
    <section id="queue" aria-labelledby="queue-heading" className="pt-2">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h2 id="queue-heading" className="font-display text-2xl font-bold text-sky-300">
            قائمة النصوص المتتابعة
          </h2>
          <p className="text-sm text-[#c2d4e8] mt-1">
            أضيفي عدة نصوص أو فقرات لتُقرأ بالتتابع التلقائي، مع إمكانية تحميل كل مقطع بصيغة WAV.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          {items.length > 0 && (
            <>
              <span className="text-xs font-mono-nums text-sky-300 ml-1">
                {readyCount} / {items.length} جاهز
              </span>

              {isPlayingAll ? (
                <button
                  type="button"
                  onClick={onStopPlayAll}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold text-rose-200 bg-rose-950/70 border border-rose-400/40 hover:bg-rose-900/70 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>إيقاف القراءة المتتابعة</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onPlayAll}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg text-xs font-bold bg-sky-400 text-[#081d33] hover:bg-sky-300 transition-all whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>قراءة الكل بالترتيب</span>
                </button>
              )}

              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[40px] rounded-lg text-xs font-medium text-[#c2d4e8] hover:text-rose-200 hover:bg-rose-950/50 border border-sky-400/25 transition-colors whitespace-nowrap shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>مسح القائمة</span>
              </button>
            </>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mk-sector-sapphire rounded-xl p-10 text-center">
          <div className="w-11 h-11 rounded-xl bg-[#0a233d] border border-sky-400/35 text-sky-300 flex items-center justify-center mx-auto mb-3">
            <ListMusic className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="font-display text-lg font-bold text-sky-300">
            قائمة القراءة فارغة حالياً
          </h3>
          <p className="text-sm text-[#c2d4e8] mt-1 max-w-md mx-auto">
            اكتبي نصاً في الاستوديو واضغطي على «أضف للقائمة»، أو حمّلي ٣ فقرات تجريبية جاهزة لتجربة القراءة المتتابعة.
          </p>
          <button
            type="button"
            onClick={onLoadStarterBatch}
            className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg text-xs font-semibold text-[#f3ead3] border border-sky-400/40 bg-[#0a233d]/85 hover:bg-[#143d68] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4 text-sky-300" aria-hidden="true" />
            <span>إضافة ٣ فقرات حكاية جاهزة</span>
          </button>
        </div>
      ) : (
        <div className="mk-sector-sapphire rounded-xl divide-y divide-sky-400/20 overflow-hidden">
          {items.map((item, idx) => {
            const isActive = item.id === activeQueueItemId;
            const isGenerating = item.status === "generating";

            return (
              <div
                key={item.id}
                className={`p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors ${
                  isActive ? "bg-[#e9cf8c]/12" : "hover:bg-[#0e5f66]/45"
                }`}
              >
                <div className="flex items-start gap-3.5 flex-1 min-w-0">
                  <span className="font-mono-nums text-xs font-medium text-[#b9b3a2] pt-1 w-6 shrink-0">
                    {String(idx + 1).padStart(2, "0")}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap text-xs text-[#b9b3a2] mb-1">
                      <span className="font-display text-base font-bold text-[#f3ead3]">
                        {item.title}
                      </span>
                      <span aria-hidden="true" className="text-[#d4af5f]/45">
                        ·
                      </span>
                      <span>{personaNameMap[item.personaId] || item.personaId}</span>
                      <span aria-hidden="true" className="text-[#d4af5f]/45">
                        ·
                      </span>
                      <span>{moodLabelMap[item.moodId] || item.moodId}</span>
                      <span aria-hidden="true" className="text-[#d4af5f]/45">
                        ·
                      </span>
                      <span className="font-mono-nums">{item.text.length} حرف</span>
                      {item.status === "ready" && (
                        <>
                          <span aria-hidden="true" className="text-[#d4af5f]/45">
                            ·
                          </span>
                          <span className="text-emerald-300 font-medium">جاهز للتشغيل</span>
                        </>
                      )}
                      {isActive && isPlayingAudio && (
                        <>
                          <span aria-hidden="true" className="text-[#d4af5f]/45">
                            ·
                          </span>
                          <span className="text-[#e9cf8c] font-semibold">يُقرأ الآن</span>
                        </>
                      )}
                    </div>

                    <p className="text-sm text-[#f3ead3]/90 leading-relaxed line-clamp-2" dir="auto">
                      {item.text}
                    </p>

                    {item.status === "error" && item.errorMessage && (
                      <p className="text-xs text-rose-300 mt-1.5">{item.errorMessage}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 self-end lg:self-center">
                  <button
                    type="button"
                    onClick={() => onPlayItem(item)}
                    disabled={isGenerating}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-bold mk-gold-btn disabled:bg-[#0a3d43] disabled:bg-none disabled:text-[#b9b3a2]/60 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0"
                  >
                    {isGenerating ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isGenerating
                        ? "جاري التوليد..."
                        : item.status === "ready"
                        ? "تشغيل"
                        : "توليد وتشغيل"}
                    </span>
                  </button>

                  {item.status === "ready" && item.audioUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => onRegenerateItem(item)}
                        title="إعادة توليد الصوت"
                        aria-label="إعادة توليد الصوت"
                        className="w-10 h-10 rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-[#f3ead3] hover:bg-[#0e5c63] flex items-center justify-center transition-colors shrink-0"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => downloadAudioUrl(item.audioUrl!, item.title)}
                        title="تحميل WAV"
                        aria-label="تحميل ملف الصوت"
                        className="w-10 h-10 rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-[#f3ead3] hover:bg-[#0e5c63] flex items-center justify-center transition-colors shrink-0"
                      >
                        <Download className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => onMoveItem(idx, -1)}
                    disabled={idx === 0}
                    aria-label="تحريك لأعلى"
                    className="w-9 h-10 rounded-lg text-[#b9b3a2] hover:text-[#f3ead3] hover:bg-[#05292e]/85 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors shrink-0"
                  >
                    <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onMoveItem(idx, 1)}
                    disabled={idx === items.length - 1}
                    aria-label="تحريك لأسفل"
                    className="w-9 h-10 rounded-lg text-[#b9b3a2] hover:text-[#f3ead3] hover:bg-[#05292e]/85 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-colors shrink-0"
                  >
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="حذف من القائمة"
                    className="w-9 h-10 rounded-lg text-[#b9b3a2] hover:text-rose-300 hover:bg-rose-950/50 flex items-center justify-center transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
