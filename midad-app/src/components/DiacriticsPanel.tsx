import { useState } from "react";
import { ChevronDown, Eraser, Timer } from "lucide-react";
import { ARABIC_MARKS, ARABIC_SYMBOLS } from "../utils/arabicEditor";

interface DiacriticsPanelProps {
  onApplyMark: (mark: string) => void;
  onInsertSymbol: (symbol: string) => void;
  onRemoveMarks: () => void;
  onInsertPause: (durationMs: string) => void;
  embedded?: boolean;
}

export function DiacriticsPanel({
  onApplyMark,
  onInsertSymbol,
  onRemoveMarks,
  onInsertPause,
  embedded = false,
}: DiacriticsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [pauseDuration, setPauseDuration] = useState("500");

  return (
    <section
      aria-labelledby="diacritics-heading"
      className={
        embedded
          ? "border-t border-[#d4af5f]/25 bg-[#042429]/85"
          : "mk-surface rounded-xl overflow-hidden"
      }
    >
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        aria-controls="diacritics-panel-body"
        className="w-full px-5 py-3 min-h-[46px] flex items-center justify-between gap-3 text-right hover:bg-[#0e5c63]/35 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#e9cf8c]"
      >
        <div className="flex flex-wrap items-baseline gap-2 min-w-0">
          <h2 id="diacritics-heading" className="font-display text-lg font-bold text-[#e9cf8c]">
            لوحة التشكيل والوقفات
          </h2>
          <span className="text-xs text-[#b9b3a2]">
            ضبط النطق · الحركات والمدّ والوقف
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e9cf8c] whitespace-nowrap shrink-0">
          <span>{isExpanded ? "طي اللوحة" : "فتح اللوحة"}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </span>
      </button>

      {isExpanded && (
        <div
          id="diacritics-panel-body"
          className="px-5 pb-5 pt-4 border-t border-[#d4af5f]/20"
        >
          <p className="text-xs text-[#b9b3a2] leading-relaxed mb-3">
            ضع المؤشر بعد الحرف العربي أو حدّده في المحرر أعلاه، ثم اختر الحركة لتحسين جودة النطق.
          </p>

          <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
            {ARABIC_MARKS.map((item) => (
              <button
                key={item.name}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onApplyMark(item.value)}
                aria-label={item.name}
                className="min-h-[54px] px-1 py-1.5 rounded-lg border border-[#d4af5f]/30 bg-[#05292e]/85 hover:bg-[#0e5c63] hover:border-[#e9cf8c]/70 text-[#f3ead3] transition-colors flex flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e9cf8c]"
              >
                <span className="text-xl leading-none font-normal text-[#e9cf8c]">
                  {"\u25CC" + item.value}
                </span>
                <span className="text-[11px] text-[#b9b3a2] mt-1 leading-tight">{item.name}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[#d4af5f]/20">
            <h3 className="text-xs font-semibold text-[#e9cf8c] mb-2">المدّ وعلامات الوقف</h3>
            <div className="grid grid-cols-4 gap-1.5">
              {ARABIC_SYMBOLS.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => onInsertSymbol(item.value)}
                  aria-label={item.name}
                  className="min-h-[50px] px-1 py-1.5 rounded-lg border border-[#d4af5f]/30 bg-[#05292e]/85 hover:bg-[#0e5c63] hover:border-[#e9cf8c]/70 text-[#f3ead3] transition-colors flex flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e9cf8c]"
                >
                  <span className="text-lg leading-none text-[#e9cf8c]">{item.value}</span>
                  <span className="text-[11px] text-[#b9b3a2] mt-1 leading-tight">{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#d4af5f]/20 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={onRemoveMarks}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-medium text-[#f3ead3] hover:bg-[#0e5c63] hover:border-[#e9cf8c]/65 transition-colors whitespace-nowrap shrink-0"
            >
              <Eraser className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
              <span>إزالة تشكيل الحرف</span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onInsertPause(pauseDuration)}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-medium text-[#f3ead3] hover:bg-[#0e5c63] hover:border-[#e9cf8c]/65 transition-colors whitespace-nowrap shrink-0"
              >
                <Timer className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                <span>إدراج وقفة</span>
              </button>

              <select
                aria-label="مدة الوقفة"
                value={pauseDuration}
                onChange={(e) => setPauseDuration(e.target.value)}
                className="min-h-[40px] px-2.5 py-1.5 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-xs text-[#f3ead3] focus:border-[#e9cf8c] focus:outline-none"
              >
                <option value="250">ربع ثانية</option>
                <option value="500">نصف ثانية</option>
                <option value="1000">ثانية كاملة</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
