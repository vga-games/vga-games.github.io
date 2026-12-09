import { useState } from "react";
import { Check, Copy, Download, FolderOpen, Save, Trash2 } from "lucide-react";
import type { SavedDocument } from "../types/tts";
import { downloadPlainText, formatExportScript } from "../utils/arabicEditor";

interface SavedAndExportPanelProps {
  editorText: string;
  editorTitle: string;
  documents: SavedDocument[];
  activeDocId: string | null;
  onSaveCurrent: () => void;
  onLoadDocument: (doc: SavedDocument) => void;
  onDeleteDocument: (id: string) => void;
}

export function SavedAndExportPanel({
  editorText,
  editorTitle,
  documents,
  activeDocId,
  onSaveCurrent,
  onLoadDocument,
  onDeleteDocument,
}: SavedAndExportPanelProps) {
  const [selectedId, setSelectedId] = useState<string>(activeDocId || "");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [exportMode, setExportMode] = useState<"plain" | "ssml">("plain");
  const [copied, setCopied] = useState(false);

  const effectiveSelectedId =
    selectedId && documents.some((d) => d.id === selectedId)
      ? selectedId
      : activeDocId && documents.some((d) => d.id === activeDocId)
      ? activeDocId
      : documents[0]?.id ?? "";

  const selectedDoc = documents.find((d) => d.id === effectiveSelectedId);
  const formattedOutput = formatExportScript(editorText, exportMode);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="saved-scripts"
      aria-labelledby="saved-scripts-heading"
      className="grid grid-cols-1 lg:grid-cols-2 gap-6"
    >
      {/* Saved Scripts Panel */}
      <div className="mk-sector-ochre rounded-xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 id="saved-scripts-heading" className="font-display text-xl font-bold text-amber-200">
            النصوص المحفوظة محلياً
          </h2>
          <button
            type="button"
            onClick={onSaveCurrent}
            disabled={!editorText.trim()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-bold mk-gold-btn disabled:bg-[#0a3d43] disabled:bg-none disabled:text-[#b9b3a2]/60 disabled:border disabled:border-[#d4af5f]/20 disabled:cursor-not-allowed transition-all whitespace-nowrap shrink-0"
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            <span>حفظ النص الحالي</span>
          </button>
        </div>

        <p className="text-xs text-[#b9b3a2] leading-relaxed mb-4">
          تُحفظ النصوص داخل متصفحك الحالي مع الحركات وعلامات الوقفة. نزّلي نسخة للاحتفاظ بها على جهازك.
        </p>

        {documents.length === 0 ? (
          <div className="rounded-lg border border-dashed border-[#d4af5f]/35 bg-[#05292e]/65 p-6 text-center text-xs text-[#b9b3a2]">
            لا توجد نصوص محفوظة بعد. اضغطي على «حفظ النص الحالي» لحفظ مسودتك الأولى.
          </div>
        ) : (
          <div className="space-y-3">
            <select
              aria-label="قائمة النصوص المحفوظة"
              value={effectiveSelectedId}
              onChange={(e) => {
                setSelectedId(e.target.value);
                setConfirmDeleteId(null);
              }}
              className="w-full min-h-[42px] px-3 py-2 rounded-lg border border-[#d4af5f]/35 bg-[#05292e] text-sm text-[#f3ead3] focus:border-[#e9cf8c] focus:outline-none"
            >
              {documents.map((doc) => (
                <option key={doc.id} value={doc.id}>
                  {doc.title}
                </option>
              ))}
            </select>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!selectedDoc}
                onClick={() => selectedDoc && onLoadDocument(selectedDoc)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-semibold text-[#f3ead3] hover:bg-[#0e5c63] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
              >
                <FolderOpen className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                <span>فتح في المحرر</span>
              </button>

              {confirmDeleteId === effectiveSelectedId ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      if (effectiveSelectedId) {
                        onDeleteDocument(effectiveSelectedId);
                        setConfirmDeleteId(null);
                      }
                    }}
                    className="px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 transition-colors whitespace-nowrap shrink-0"
                  >
                    تأكيد الحذف
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium text-[#b9b3a2] hover:bg-[#05292e] transition-colors whitespace-nowrap shrink-0"
                  >
                    إلغاء
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={!selectedDoc}
                  onClick={() => setConfirmDeleteId(effectiveSelectedId)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium text-[#b9b3a2] hover:text-rose-200 hover:bg-rose-950/50 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>حذف</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Recording Script Export Panel (Plain / SSML) */}
      <div className="mk-sector-bronze rounded-xl p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="font-display text-xl font-bold text-orange-300">
            نسخة التسجيل والتصدير
          </h2>

          <div className="inline-flex items-center gap-1 p-1 bg-[#28180e]/85 border border-orange-400/30 rounded-lg">
            <button
              type="button"
              onClick={() => setExportMode("plain")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                exportMode === "plain"
                  ? "bg-orange-400 text-[#281307] font-bold"
                  : "text-[#d9c3b4] hover:text-[#f3ead3]"
              }`}
            >
              نص عادي
            </button>
            <button
              type="button"
              onClick={() => setExportMode("ssml")}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                exportMode === "ssml"
                  ? "bg-orange-400 text-[#281307] font-bold"
                  : "text-[#d9c3b4] hover:text-[#f3ead3]"
              }`}
            >
              SSML
            </button>
          </div>
        </div>

        <p className="text-xs text-[#b9b3a2] leading-relaxed mb-3">
          {exportMode === "ssml"
            ? "تُصدّر الوقفات بوسوم <break> لمحركات النطق المتوافقة مع SSML."
            : "تُحوّل الوقفات إلى فواصل وتُحذف شرطات التطويل لتجهيز النص للقراءة."}
        </p>

        <textarea
          readOnly
          dir={exportMode === "ssml" ? "ltr" : "auto"}
          rows={3}
          value={formattedOutput}
          aria-label="النص المجهز للتسجيل"
          className="w-full rounded-lg border border-[#d4af5f]/30 bg-[#05292e]/85 px-3 py-2.5 text-sm text-[#f3ead3] leading-relaxed focus:outline-none resize-none"
        />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={!editorText.trim()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-semibold text-[#f3ead3] hover:bg-[#0e5c63] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
            )}
            <span>{copied ? "تم النسخ" : "نسخ النسخة"}</span>
          </button>

          <button
            type="button"
            onClick={() =>
              downloadPlainText(
                formattedOutput,
                editorTitle,
                exportMode === "ssml" ? ".ssml" : "-تسجيل.txt"
              )
            }
            disabled={!editorText.trim()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/35 bg-[#05292e]/85 text-xs font-semibold text-[#f3ead3] hover:bg-[#0e5c63] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
            <span>تنزيل الملف</span>
          </button>
        </div>
      </div>
    </section>
  );
}
