import { useState } from "react";
import { AlertCircle, Check, Loader2, Play, Square, UserRound, Volume2 } from "lucide-react";
import type { PersonaId, VoiceCategory, VoicePersona } from "../types/tts";

interface PersonaSelectorProps {
  personas: VoicePersona[];
  selectedId: PersonaId;
  previewingId: PersonaId | null;
  activePreviewId: PersonaId | null;
  isPlayingPreview: boolean;
  previewBlocked: boolean;
  previewError: string | null;
  cooldownRemaining: number;
  onSelect: (id: PersonaId) => void;
  onPreview: (persona: VoicePersona) => void;
  onStopPreview: () => void;
  onResumePreview: () => void;
}

const CATEGORY_TABS: Array<{ id: "all" | VoiceCategory; label: string }> = [
  { id: "all", label: "الكل" },
  { id: "children", label: "أطفال وبنات" },
  { id: "women", label: "نساء" },
  { id: "men", label: "رجال" },
];

const MONOGRAM_STYLES: Record<VoicePersona["accentTone"], string> = {
  rose: "bg-rose-950/70 text-rose-200 border-rose-400/40",
  indigo: "bg-sky-950/70 text-sky-200 border-sky-400/40",
  slate: "bg-[#05292e] text-[#e9cf8c] border-[#d4af5f]/40",
  amber: "bg-amber-950/70 text-[#e9cf8c] border-[#d4af5f]/50",
  emerald: "bg-emerald-950/70 text-emerald-200 border-emerald-400/40",
};

export function PersonaSelector({
  personas,
  selectedId,
  previewingId,
  activePreviewId,
  isPlayingPreview,
  previewBlocked,
  previewError,
  cooldownRemaining,
  onSelect,
  onPreview,
  onStopPreview,
  onResumePreview,
}: PersonaSelectorProps) {
  const [filter, setFilter] = useState<"all" | VoiceCategory>("all");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visiblePersonas =
    filter === "all" ? personas : personas.filter((p) => p.category === filter);

  const activePreviewPersona = activePreviewId
    ? personas.find((p) => p.id === activePreviewId)
    : null;

  return (
    <section id="voices" aria-labelledby="voices-heading">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h2 id="voices-heading" className="font-display text-xl font-bold text-sky-300">
            اختيار الصوت
          </h2>
          <p className="text-xs text-[#c5d0e6] mt-0.5">
            أصوات أطفال وبنات ونساء ورجال قابلة للتوجيه
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#0e1a36]/85 border border-sky-400/30 rounded-lg">
          {CATEGORY_TABS.map((tab) => {
            const active = tab.id === filter;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? "bg-sky-400 text-[#0b152b] font-bold"
                    : "text-[#c5d0e6] hover:text-[#f3ead3]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mk-sector-indigo rounded-xl divide-y divide-sky-400/20 overflow-hidden max-h-[500px] overflow-y-auto">
        {previewError && (
          <div
            role="alert"
            className="px-4 py-3 bg-rose-950/65 text-xs text-rose-200 flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{previewError}</span>
          </div>
        )}

        {!previewError && activePreviewPersona && (isPlayingPreview || previewBlocked) && (
          <div className="px-4 py-2.5 bg-[#031e22]/75 flex items-center justify-between gap-3 text-xs">
            <span className="text-[#e9cf8c] font-semibold truncate">
              {previewBlocked
                ? `العينة جاهزة لصوت ${activePreviewPersona.name}`
                : `يتم تشغيل عينة صوت ${activePreviewPersona.name}`}
            </span>
            {previewBlocked ? (
              <button
                type="button"
                onClick={onResumePreview}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg mk-gold-btn font-bold whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>تشغيل العينة</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onStopPreview}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4af5f]/40 bg-[#05292e] text-[#f3ead3] hover:bg-[#0e5c63] font-semibold whitespace-nowrap shrink-0"
              >
                <Square className="w-3 h-3" aria-hidden="true" />
                <span>إيقاف</span>
              </button>
            )}
          </div>
        )}

        {visiblePersonas.map((persona) => {
          const isSelected = persona.id === selectedId;
          const isPreviewing = previewingId === persona.id;
          const isPlayingThis = activePreviewId === persona.id && isPlayingPreview;
          const imgFailed = Boolean(failedImages[persona.id]);

          return (
            <div
              key={persona.id}
              className={`p-3.5 transition-colors flex items-center gap-3.5 ${
                isSelected ? "bg-[#e9cf8c]/12" : "hover:bg-[#0e5f66]/45"
              }`}
            >
              <button
                type="button"
                onClick={() => onSelect(persona.id)}
                className="flex items-center gap-3 flex-1 min-w-0 text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9cf8c] rounded-lg"
                aria-pressed={isSelected}
              >
                {persona.imageSrc ? (
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#05292e] shrink-0 border border-[#d4af5f]/40 flex items-center justify-center">
                    {imgFailed ? (
                      <UserRound className="w-5 h-5 text-[#e9cf8c]" aria-hidden="true" />
                    ) : (
                      <img
                        src={persona.imageSrc}
                        alt={persona.imageAlt || persona.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [persona.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                ) : (
                  <div
                    className={`w-12 h-12 rounded-lg border shrink-0 flex items-center justify-center font-display text-lg font-bold ${
                      MONOGRAM_STYLES[persona.accentTone]
                    }`}
                    aria-hidden="true"
                  >
                    {persona.monogram}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap text-sm">
                    <span className="font-display text-base font-bold text-[#f3ead3]">
                      {persona.name}
                    </span>
                    <span aria-hidden="true" className="text-[#d4af5f]/45">
                      ·
                    </span>
                    <span className="text-xs text-[#b9b3a2]">{persona.roleLabel}</span>
                    <span aria-hidden="true" className="text-[#d4af5f]/45">
                      ·
                    </span>
                    <span className="text-xs text-[#b9b3a2]">{persona.ageLabel}</span>
                    {isSelected && (
                      <>
                        <span aria-hidden="true" className="text-[#d4af5f]/45">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#e9cf8c]">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          مفعّل
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-[#b9b3a2] mt-0.5 leading-relaxed line-clamp-1">
                    {persona.toneSummary}
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => (isPlayingThis ? onStopPreview() : onPreview(persona))}
                disabled={
                  !isPlayingThis && (previewingId !== null || cooldownRemaining > 0)
                }
                aria-label={
                  isPlayingThis
                    ? `إيقاف عينة ${persona.name}`
                    : `استماع لنبرة ${persona.name}`
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9cf8c] ${
                  isPlayingThis
                    ? "mk-gold-btn"
                    : "text-[#f3ead3] border border-[#d4af5f]/35 bg-[#05292e]/85 hover:bg-[#0e5c63] hover:border-[#e9cf8c]/65 disabled:opacity-50 disabled:cursor-not-allowed"
                }`}
              >
                {isPreviewing ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#e9cf8c]" aria-hidden="true" />
                ) : isPlayingThis ? (
                  <Square className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                )}
                <span>
                  {isPreviewing ? "جاري..." : isPlayingThis ? "إيقاف" : "تجربة"}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
