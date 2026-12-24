import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { applyUpdateNow, isUpdateReady, onUpdateReady } from "../utils/appUpdate";

/** Small notice shown when a new version is downloaded while the user is busy. */
export function UpdateToast() {
  const [ready, setReady] = useState(isUpdateReady);

  useEffect(() => onUpdateReady(() => setReady(true)), []);

  if (!ready) return null;

  return (
    <div
      role="status"
      className="fixed bottom-24 inset-x-0 z-40 flex justify-center px-4 pointer-events-none"
    >
      <div className="pointer-events-auto flex items-center gap-3 rounded-xl border border-[#d4af5f]/50 bg-[#05292e]/95 backdrop-blur px-4 py-3 shadow-2xl text-sm text-[#efe9da]">
        <span>نسخة جديدة من التطبيق جاهزة، وستُطبَّق تلقائياً.</span>
        <button
          type="button"
          onClick={applyUpdateNow}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold mk-gold-btn whitespace-nowrap"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          تحديث الآن
        </button>
      </div>
    </div>
  );
}
