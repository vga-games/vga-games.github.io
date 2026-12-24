import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, KeyRound, ShieldCheck, Trash2, X } from "lucide-react";
import {
  getApiKey,
  onApiKeyChange,
  onApiKeyDialogRequest,
  setApiKey,
} from "../utils/apiKey";
import { useCloseOnBack } from "../utils/backNavigation";

/** Header button plus the dialog where visitors paste their own Gemini key. */
export function ApiKeyButton() {
  const [open, setOpen] = useState(false);
  const [hasKey, setHasKey] = useState(() => Boolean(getApiKey()));

  useEffect(() => onApiKeyChange(() => setHasKey(Boolean(getApiKey()))), []);
  useEffect(() => onApiKeyDialogRequest(() => setOpen(true)), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={hasKey ? "إعدادات مفتاح Gemini (مضبوط)" : "أضف مفتاح Gemini"}
        title={hasKey ? "مفتاح Gemini مضبوط" : "أضف مفتاح Gemini لتفعيل القراءة بالصوت"}
        className="relative inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-sm font-bold border border-[#d4af5f]/40 text-[#e9cf8c] bg-[#0a3d43]/70 hover:bg-[#0a3d43] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e9cf8c]"
      >
        <KeyRound className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{hasKey ? "المفتاح" : "أضف المفتاح"}</span>
        {!hasKey && (
          <span
            className="absolute -top-1 -left-1 w-2.5 h-2.5 rounded-full bg-rose-400 ring-2 ring-[#05292e]"
            aria-hidden="true"
          />
        )}
      </button>
      {/* Portal: the sticky header uses backdrop-filter, which would trap a fixed overlay. */}
      {open && createPortal(<ApiKeyDialog onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function ApiKeyDialog({ onClose }: { onClose: () => void }) {
  const [value, setValue] = useState(() => getApiKey());
  const [saved, setSaved] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const hadKey = Boolean(getApiKey());
  useCloseOnBack(true, onClose);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const save = () => {
    setApiKey(value);
    setSaved(true);
    window.setTimeout(onClose, 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="api-key-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-[#d4af5f]/40 bg-[#05292e] text-[#efe9da] shadow-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="api-key-title" className="font-display text-xl font-bold text-[#e9cf8c] flex items-center gap-2">
            <KeyRound className="w-5 h-5" aria-hidden="true" />
            مفتاح Gemini API
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="p-1.5 rounded-lg text-[#b9b3a2] hover:text-[#e9cf8c] hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm leading-7 text-[#b9b3a2]">
          القراءة بالأصوات تعمل عبر Gemini باستخدام مفتاحك الخاص. المحرر ومغيّر الصوت يعملان من دون مفتاح.
        </p>

        <ol className="text-sm leading-7 text-[#b9b3a2] list-decimal pr-5 space-y-1">
          <li>
            افتح{" "}
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e9cf8c] underline underline-offset-4 inline-flex items-center gap-1"
            >
              صفحة مفاتيح Google AI Studio
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>{" "}
            وأنشئ مفتاحاً.
          </li>
          <li>انسخه والصقه هنا ثم اضغط حفظ.</li>
        </ol>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          className="space-y-3"
        >
          <input
            ref={inputRef}
            type="password"
            dir="ltr"
            autoComplete="off"
            spellCheck={false}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setSaved(false);
            }}
            placeholder="AIza..."
            aria-label="مفتاح Gemini API"
            className="w-full rounded-lg bg-[#042328] border border-[#d4af5f]/30 px-3 py-2.5 font-mono-nums text-sm text-[#efe9da] placeholder:text-[#b9b3a2]/50 focus:outline-none focus:border-[#e9cf8c]"
          />

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={!value.trim() && !hadKey}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold mk-gold-btn disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saved ? "تم الحفظ ✓" : "حفظ"}
            </button>
            {hadKey && (
              <button
                type="button"
                onClick={() => {
                  setApiKey("");
                  setValue("");
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-sm font-bold border border-rose-300/40 text-rose-200 hover:bg-rose-300/10"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                حذف
              </button>
            )}
          </div>
        </form>

        <p className="text-xs leading-6 text-[#b9b3a2]/80 flex gap-2">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-1 text-emerald-300" aria-hidden="true" />
          يُحفظ المفتاح في متصفحك على هذا الجهاز فقط، ويُرسل مباشرة إلى Google عند التوليد. لا يمرّ بأي خادم آخر.
        </p>
      </div>
    </div>
  );
}
