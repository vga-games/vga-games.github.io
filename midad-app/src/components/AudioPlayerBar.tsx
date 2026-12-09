import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { Download, Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { downloadAudioUrl, formatAudioTime } from "../utils/audio";

interface AudioPlayerBarProps {
  audioUrl: string | null;
  title: string;
  subtitle: string;
  isGenerating: boolean;
  autoPlaySignal: number;
  externalAudioRef?: RefObject<HTMLAudioElement | null>;
  onEnded?: () => void;
  onPlaybackChange?: (playing: boolean) => void;
  onAutoplayBlocked?: (blocked: boolean) => void;
}

const SPEED_OPTIONS = [0.85, 1, 1.15] as const;

export function AudioPlayerBar({
  audioUrl,
  title,
  subtitle,
  isGenerating,
  autoPlaySignal,
  externalAudioRef,
  onEnded,
  onPlaybackChange,
  onAutoplayBlocked,
}: AudioPlayerBarProps) {
  const internalRef = useRef<HTMLAudioElement | null>(null);
  const audioRef = externalAudioRef ?? internalRef;
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [playError, setPlayError] = useState<string | null>(null);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
  }, [audioRef, playbackRate]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el || !audioUrl) {
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      onPlaybackChange?.(false);
      onAutoplayBlocked?.(false);
      return;
    }

    setPlayError(null);
    setCurrentTime(0);
    delete el.dataset.priming;
    el.src = audioUrl;
    el.playbackRate = playbackRate;

    if (autoPlaySignal > 0) {
      const playPromise = el.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise
          .then(() => {
            onAutoplayBlocked?.(false);
          })
          .catch(() => {
            setIsPlaying(false);
            onPlaybackChange?.(false);
            onAutoplayBlocked?.(true);
            setPlayError("منع المتصفح التشغيل التلقائي. اضغطي على زر التشغيل للاستماع.");
          });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioUrl, autoPlaySignal]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;
    setPlayError(null);
    delete el.dataset.priming;
    if (el.src !== audioUrl) {
      el.src = audioUrl;
      el.playbackRate = playbackRate;
    }
    if (el.paused) {
      try {
        await el.play();
        onAutoplayBlocked?.(false);
      } catch {
        onAutoplayBlocked?.(true);
        setPlayError("تعذر تشغيل الصوت تلقائياً. اضغطي على زر التشغيل مجدداً.");
      }
    } else {
      el.pause();
    }
  };

  const handleRestart = async () => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;
    delete el.dataset.priming;
    if (el.src !== audioUrl) {
      el.src = audioUrl;
      el.playbackRate = playbackRate;
    }
    el.currentTime = 0;
    try {
      await el.play();
      setPlayError(null);
      onAutoplayBlocked?.(false);
    } catch {
      // handled gracefully
    }
  };

  const handleSeek = (nextTime: number) => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const cycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate as (typeof SPEED_OPTIONS)[number]);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setPlaybackRate(next);
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="mk-sector-cyan rounded-xl p-5">
      <audio
        ref={audioRef}
        playsInline
        onPlay={(e) => {
          if (e.currentTarget.dataset.priming === "1") return;
          setPlayError(null);
          setIsPlaying(true);
          onPlaybackChange?.(true);
          onAutoplayBlocked?.(false);
        }}
        onPause={(e) => {
          if (e.currentTarget.dataset.priming === "1") return;
          setIsPlaying(false);
          onPlaybackChange?.(false);
        }}
        onTimeUpdate={(e) => {
          if (e.currentTarget.dataset.priming === "1") return;
          setCurrentTime(e.currentTarget.currentTime);
        }}
        onLoadedMetadata={(e) => {
          if (e.currentTarget.dataset.priming === "1") return;
          setDuration(e.currentTarget.duration || 0);
        }}
        onEnded={(e) => {
          if (e.currentTarget.dataset.priming === "1") return;
          setIsPlaying(false);
          onPlaybackChange?.(false);
          onEnded?.();
        }}
        onError={(e) => {
          if (e.currentTarget.dataset.priming === "1") return;
          setIsPlaying(false);
          onPlaybackChange?.(false);
          setPlayError("حدث خطأ أثناء تحميل الملف الصوتي.");
        }}
      />

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => void togglePlay()}
            disabled={!audioUrl || isGenerating}
            aria-label={isPlaying ? "إيقاف مؤقت" : "تشغيل الصوت"}
            className="w-11 h-11 rounded-full mk-gold-btn disabled:bg-[#05292e] disabled:bg-none disabled:text-[#b9b3a2]/40 disabled:border disabled:border-[#d4af5f]/20 flex items-center justify-center transition-all shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9cf8c]"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Play className="w-5 h-5 -mr-0.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => void handleRestart()}
            disabled={!audioUrl || isGenerating}
            aria-label="إعادة من البداية"
            className="w-10 h-10 rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-[#f3ead3] hover:bg-[#0e5c63] hover:border-[#e9cf8c]/65 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 min-w-0">
              <Volume2 className="w-4 h-4 text-[#e9cf8c] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#f3ead3] truncate">
                {isGenerating ? "جاري توليد القراءة الصوتية..." : title}
              </span>
              {subtitle && (
                <>
                  <span aria-hidden="true" className="text-[#d4af5f]/40 hidden sm:inline">
                    ·
                  </span>
                  <span className="text-xs text-[#b9b3a2] truncate hidden sm:inline">
                    {subtitle}
                  </span>
                </>
              )}
            </div>

            <div className="font-mono-nums text-xs text-[#e9cf8c] shrink-0" dir="ltr">
              {formatAudioTime(currentTime)} / {formatAudioTime(duration)}
            </div>
          </div>

          <div className="relative flex items-center" dir="ltr">
            <div className="w-full h-2 bg-[#042328] rounded-full overflow-hidden border border-[#d4af5f]/25">
              <div
                className="h-full bg-gradient-to-r from-[#c99a45] to-[#e9cf8c] transition-[width] duration-100"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 1}
              step={0.05}
              value={currentTime}
              disabled={!audioUrl || isGenerating}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="شريط تقدم الصوت"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={cycleSpeed}
            disabled={!audioUrl}
            aria-label="تغيير سرعة التشغيل"
            className="px-3 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-mono-nums font-medium text-[#e9cf8c] hover:bg-[#0e5c63] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            {playbackRate}x
          </button>

          <button
            type="button"
            onClick={() => audioUrl && downloadAudioUrl(audioUrl, title || "midad-mishkat-audio")}
            disabled={!audioUrl || isGenerating}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/40 bg-[#05292e]/85 text-xs font-semibold text-[#f3ead3] hover:bg-[#0e5c63] hover:border-[#e9cf8c]/70 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
            <span>تحميل WAV</span>
          </button>
        </div>
      </div>

      {playError && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200">
          <span>{playError}</span>
          {audioUrl && (
            <button
              type="button"
              onClick={() => void togglePlay()}
              className="px-3 py-1 rounded-md mk-gold-btn font-bold"
            >
              تشغيل الآن
            </button>
          )}
        </div>
      )}
    </div>
  );
}
