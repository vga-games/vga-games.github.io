import { useState } from "react";
import {
  AlertCircle,
  ArrowLeftRight,
  Loader2,
  MessagesSquare,
  Plus,
  Trash2,
  Volume2,
} from "lucide-react";
import {
  AGE_DIRECTION_OPTIONS,
  DIALOGUE_SAMPLES,
  MOOD_OPTIONS,
  PACE_OPTIONS,
  VOICE_PERSONAS,
} from "../data/voicesAndSamples";
import type {
  AgeDirectionId,
  DialogueSample,
  DialogueSpeakerConfig,
  DialogueTurn,
  MoodId,
  PaceId,
  PersonaId,
} from "../types/tts";
import { formatCountdown } from "../utils/audio";

interface DialogueStudioProps {
  isGenerating: boolean;
  cooldownRemaining: number;
  onGenerateDialogue: (payload: {
    title: string;
    speakerA: DialogueSpeakerConfig;
    speakerB: DialogueSpeakerConfig;
    paceId: PaceId;
    turns: Array<{ speaker: "A" | "B"; text: string }>;
  }) => Promise<void>;
}

function makeInitialTurns(): DialogueTurn[] {
  const sample = DIALOGUE_SAMPLES[0];
  return sample.turns.map((t, i) => ({
    id: `turn-${i + 1}`,
    speaker: t.speaker,
    text: t.text,
  }));
}

export function DialogueStudio({
  isGenerating,
  cooldownRemaining,
  onGenerateDialogue,
}: DialogueStudioProps) {
  const [speakerA, setSpeakerA] = useState<DialogueSpeakerConfig>(
    DIALOGUE_SAMPLES[0].speakerA
  );
  const [speakerB, setSpeakerB] = useState<DialogueSpeakerConfig>(
    DIALOGUE_SAMPLES[0].speakerB
  );
  const [paceId, setPaceId] = useState<PaceId>("normal");
  const [turns, setTurns] = useState<DialogueTurn[]>(makeInitialTurns);
  const [localError, setLocalError] = useState<string | null>(null);

  const personaName = (id: PersonaId) =>
    VOICE_PERSONAS.find((p) => p.id === id)?.name ?? id;

  const totalChars = turns.reduce((sum, t) => sum + t.text.trim().length, 0);

  const handleLoadSample = (sample: DialogueSample) => {
    setSpeakerA(sample.speakerA);
    setSpeakerB(sample.speakerB);
    setTurns(
      sample.turns.map((t, idx) => ({
        id: `turn-${Date.now()}-${idx}`,
        speaker: t.speaker,
        text: t.text,
      }))
    );
    setLocalError(null);
  };

  const handleAddTurn = () => {
    if (turns.length >= 30) return;
    const lastSpeaker = turns[turns.length - 1]?.speaker;
    const nextSpeaker: "A" | "B" = lastSpeaker === "A" ? "B" : "A";
    setTurns((prev) => [
      ...prev,
      { id: `turn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, speaker: nextSpeaker, text: "" },
    ]);
  };

  const handleSubmit = async () => {
    const cleanTurns = turns
      .map((t) => ({ speaker: t.speaker, text: t.text.trim() }))
      .filter((t) => t.text.length > 0);

    if (cleanTurns.length === 0) {
      setLocalError("يرجى كتابة جملة واحدة على الأقل في الحوار.");
      return;
    }
    if (totalChars > 3000) {
      setLocalError("إجمالي أحرف الحوار يتجاوز ٣٠٠٠ حرف.");
      return;
    }
    setLocalError(null);
    await onGenerateDialogue({
      title: `حوار: ${personaName(speakerA.personaId)} و${personaName(speakerB.personaId)}`,
      speakerA,
      speakerB,
      paceId,
      turns: cleanTurns,
    });
  };

  const renderSpeakerCard = (
    label: string,
    config: DialogueSpeakerConfig,
    onChange: (next: DialogueSpeakerConfig) => void
  ) => (
    <div className="p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-base font-bold text-[#e9cf8c]">{label}</h3>
        <span className="text-xs text-[#b9b3a2]">{personaName(config.personaId)}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-[11px] font-semibold text-[#b9b3a2] mb-1">
            الشخصية والصوت
          </label>
          <select
            value={config.personaId}
            onChange={(e) =>
              onChange({ ...config, personaId: e.target.value as PersonaId })
            }
            className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-xs text-[#f3ead3] focus:border-[#e9cf8c] focus:outline-none"
          >
            {VOICE_PERSONAS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.roleLabel} · {p.ageLabel})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#b9b3a2] mb-1">
            توجيه العمر
          </label>
          <select
            value={config.ageDirectionId}
            onChange={(e) =>
              onChange({ ...config, ageDirectionId: e.target.value as AgeDirectionId })
            }
            className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-xs text-[#f3ead3] focus:border-[#e9cf8c] focus:outline-none"
          >
            {AGE_DIRECTION_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#b9b3a2] mb-1">
            الأسلوب والنبرة
          </label>
          <select
            value={config.moodId}
            onChange={(e) => onChange({ ...config, moodId: e.target.value as MoodId })}
            className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-xs text-[#f3ead3] focus:border-[#e9cf8c] focus:outline-none"
          >
            {MOOD_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#b9b3a2] mb-1">
            توجيه إضافي (اختياري)
          </label>
          <input
            type="text"
            value={config.customDirection}
            onChange={(e) => onChange({ ...config, customDirection: e.target.value })}
            placeholder="مثال: مبتسم، همس، متفاجئ..."
            className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-xs text-[#f3ead3] placeholder:text-[#b9b3a2]/65 focus:border-[#e9cf8c] focus:outline-none"
          />
        </div>
      </div>
    </div>
  );

  return (
    <section id="dialogue" aria-labelledby="dialogue-heading" className="space-y-6">
      {/* Dialogue Header & Sample Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 id="dialogue-heading" className="font-display text-2xl font-bold text-rose-300">
            حوار ثنائي بين صوتين في مقطع واحد
          </h2>
          <p className="text-sm text-[#decad4] mt-1">
            اختاري صوتين (مثلاً طفلة ورجل وقور، أو مذيع ومذيعة أخبار) واكتبي الجمل المتبادلة لإخراجها في ملف صوتي واحد.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {DIALOGUE_SAMPLES.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => handleLoadSample(sample)}
              className="px-3 py-2 min-h-[38px] rounded-lg border border-rose-400/35 bg-[#2a0f1f]/85 hover:bg-[#491934] hover:border-rose-300/70 text-xs font-medium text-[#f3ead3] transition-colors whitespace-nowrap shrink-0"
            >
              {sample.title}
            </button>
          ))}
        </div>
      </div>

      {/* Two Speakers Configurator */}
      <div className="mk-sector-ruby rounded-xl grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-rose-400/25 overflow-hidden">
        {renderSpeakerCard("المتحدث الأول (أ)", speakerA, setSpeakerA)}
        {renderSpeakerCard("المتحدث الثاني (ب)", speakerB, setSpeakerB)}
      </div>

      {/* Turns Builder */}
      <div className="mk-sector-ruby rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 bg-[#240d1a]/75 border-b border-rose-400/25 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#decad4]">
            <MessagesSquare className="w-4 h-4 text-rose-300" aria-hidden="true" />
            <span className="font-semibold text-[#f3ead3]">سطور الحوار</span>
            <span aria-hidden="true" className="text-rose-300/40">
              ·
            </span>
            <span className="font-mono-nums">{turns.length} / 30 جملة</span>
            <span aria-hidden="true" className="text-rose-300/40">
              ·
            </span>
            <span
              className={`font-mono-nums ${
                totalChars > 3000 ? "text-rose-300 font-semibold" : "text-rose-200"
              }`}
            >
              {totalChars} / 3000 حرف
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#decad4]">السرعة:</span>
            <div className="inline-flex items-center gap-1 p-1 bg-[#240d1a]/85 border border-rose-400/30 rounded-lg">
              {PACE_OPTIONS.map((pace) => (
                <button
                  key={pace.id}
                  type="button"
                  onClick={() => setPaceId(pace.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    pace.id === paceId
                      ? "bg-rose-400 text-[#230916] font-bold"
                      : "text-[#decad4] hover:text-[#f3ead3]"
                  }`}
                >
                  {pace.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="divide-y divide-rose-400/20">
          {turns.map((turn, index) => {
            const isA = turn.speaker === "A";
            const currentName = isA
              ? personaName(speakerA.personaId)
              : personaName(speakerB.personaId);

            return (
              <div key={turn.id} className="p-4 flex flex-col sm:flex-row sm:items-start gap-3">
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono-nums text-xs text-[#b9b3a2] w-5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setTurns((prev) =>
                        prev.map((item) =>
                          item.id === turn.id
                            ? { ...item, speaker: item.speaker === "A" ? "B" : "A" }
                            : item
                        )
                      )
                    }
                    title="اضغطي للتبديل بين المتحدث الأول والثاني"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                      isA
                        ? "bg-[#e9cf8c]/15 border-[#e9cf8c]/60 text-[#e9cf8c] hover:bg-[#e9cf8c]/25"
                        : "bg-[#05292e] border-[#d4af5f]/35 text-[#f3ead3] hover:bg-[#0e5c63]"
                    }`}
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {isA ? "أ" : "ب"} · {currentName}
                    </span>
                  </button>
                </div>

                <textarea
                  dir="auto"
                  rows={2}
                  value={turn.text}
                  onChange={(e) =>
                    setTurns((prev) =>
                      prev.map((item) =>
                        item.id === turn.id ? { ...item, text: e.target.value } : item
                      )
                    )
                  }
                  placeholder={`اكتبي كلام ${currentName}... (يمكنك إضافة <laugh> أو <breath> للتعبير)`}
                  className="flex-1 rounded-lg border border-[#d4af5f]/30 bg-[#05292e]/85 px-3.5 py-2.5 text-sm text-[#f3ead3] placeholder:text-[#b9b3a2]/60 leading-relaxed focus:bg-[#042328] focus:border-[#e9cf8c] focus:outline-none resize-y"
                />

                <button
                  type="button"
                  disabled={turns.length <= 1}
                  onClick={() =>
                    setTurns((prev) => prev.filter((item) => item.id !== turn.id))
                  }
                  aria-label="حذف السطر"
                  className="w-10 h-10 rounded-lg text-[#b9b3a2] hover:text-rose-300 hover:bg-rose-950/50 disabled:opacity-30 flex items-center justify-center shrink-0 self-end sm:self-center"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="px-5 py-4 bg-[#240d1a]/75 border-t border-rose-400/25 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleAddTurn}
            disabled={turns.length >= 30}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-rose-400/35 bg-[#2a0f1f]/85 hover:bg-[#491934] text-xs font-semibold text-[#f3ead3] disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4 text-rose-300" aria-hidden="true" />
            <span>إضافة جملة جديدة</span>
          </button>

          <button
            type="button"
            onClick={() => void handleSubmit()}
            disabled={isGenerating || cooldownRemaining > 0 || totalChars === 0 || totalChars > 3000}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] rounded-lg text-sm font-bold mk-gold-btn disabled:bg-[#2a0f1f] disabled:bg-none disabled:text-[#b9b3a2]/60 disabled:border disabled:border-rose-400/20 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
            <span>
              {cooldownRemaining > 0
                ? `انتظار (${formatCountdown(cooldownRemaining)})`
                : isGenerating
                ? "جاري توليد الحوار..."
                : "توليد الحوار بصوتين"}
            </span>
          </button>
        </div>
      </div>

      {localError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-400/40 bg-rose-950/60 px-4 py-3 text-sm text-rose-200"
        >
          <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{localError}</span>
        </div>
      )}
    </section>
  );
}
