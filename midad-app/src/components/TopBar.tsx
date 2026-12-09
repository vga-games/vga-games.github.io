import { useState } from "react";
import { Clock, Volume2 } from "lucide-react";
import { formatCountdown } from "../utils/audio";
import { ApiKeyButton } from "./ApiKeyDialog";

export type StudioMode = "single" | "dialogue" | "voice-changer";

interface TopBarProps {
  onSelectMode: (mode: StudioMode, anchorId?: string) => void;
  onQuickRead: () => void;
  isGenerating: boolean;
  canRead: boolean;
  cooldownRemaining: number;
}

export function TopBar({
  onSelectMode,
  onQuickRead,
  isGenerating,
  canRead,
  cooldownRemaining,
}: TopBarProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const isCoolingDown = cooldownRemaining > 0;

  return (
    <header className="sticky top-0 z-30 mk-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-8">
        <a
          href="#studio"
          onClick={() => onSelectMode("single", "studio")}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9cf8c] rounded-lg"
        >
          {logoFailed ? (
            <span
              className="w-8 h-8 rounded-lg border border-[#d4af5f]/60 bg-[#0a3d43] text-[#e9cf8c] flex items-center justify-center font-display text-base font-bold shrink-0"
              aria-hidden="true"
            >
              م
            </span>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}mishkat-story-icon.png`}
              alt="شعار مِداد مشكاة"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="w-9 h-9 shrink-0 drop-shadow-[0_4px_12px_rgba(233,207,140,0.28)]"
            />
          )}
          <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#e9cf8c]">
            مِداد · مشكاة
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#b9b3a2]">
          <a
            href="#studio"
            onClick={() => onSelectMode("single", "studio")}
            className="hover:text-[#e9cf8c] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            المحرر والأصوات
          </a>
          <a
            href="#dialogue"
            onClick={(e) => {
              e.preventDefault();
              onSelectMode("dialogue", "studio-modes");
            }}
            className="hover:text-rose-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            حوار ثنائي
          </a>
          <a
            href="#voice-changer"
            onClick={(e) => {
              e.preventDefault();
              onSelectMode("voice-changer", "studio-modes");
            }}
            className="hover:text-emerald-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            مغيّر الصوت
          </a>
          <a
            href="#queue"
            className="hover:text-sky-300 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            قائمة النصوص
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ApiKeyButton />
          <button
            type="button"
            onClick={onQuickRead}
            disabled={isGenerating || !canRead || isCoolingDown}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-sm font-bold mk-gold-btn disabled:bg-[#0a3d43] disabled:bg-none disabled:text-[#b9b3a2]/60 disabled:border disabled:border-[#d4af5f]/20 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9cf8c]"
          >
            {isCoolingDown ? (
              <>
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-mono-nums" dir="ltr">
                  {formatCountdown(cooldownRemaining)}
                </span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isGenerating ? "جاري التوليد..." : "استماع فوري"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
