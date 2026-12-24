import { useState } from "react";
import { useCloseOnBack } from "../utils/backNavigation";
import { Check, Copy, Download, Share, Smartphone, WifiOff, X } from "lucide-react";
import { useOnlineStatus, usePWAInstall } from "../hooks/usePWAInstall";

export function PWAInstallBanner() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const isOnline = useOnlineStatus();
  const [showGuide, setShowGuide] = useState(false);
  useCloseOnBack(showGuide, () => setShowGuide(false));
  const [copiedUrl, setCopiedUrl] = useState(false);

  const currentUrl = typeof window !== "undefined" ? window.location.origin : "";

  const handleCopyLink = async () => {
    if (!currentUrl) return;
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <>
      {!isOnline && (
        <div
          role="status"
          className="rounded-xl bg-amber-950/70 border border-amber-400/40 px-4 sm:px-5 py-2.5 text-xs text-amber-100"
        >
          <div className="flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>
              أنتِ في وضع عدم الاتصال: محرر التشكيل، النصوص المحفوظة، ومغيّر الصوت المحلي تعمل، بينما يتطلب توليد أصوات الذكاء الاصطناعي اتصالاً بالإنترنت.
            </span>
          </div>
        </div>
      )}

      {!isInstalled && (
        <section
          aria-label="تثبيت التطبيق على الهاتف والحاسب"
          className="mk-sector-emerald rounded-xl p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#042e27] border border-emerald-400/40 text-emerald-300 flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-emerald-300">
                تثبيت تطبيق مداد . كلمات على أندرويد وآيفون والحاسب
              </h2>
              <p className="text-xs text-[#b9b3a2] mt-0.5 leading-relaxed">
                {currentUrl ? (
                  <>
                    الرابط المباشر الحالي:{" "}
                    <span className="font-mono-nums text-[#f3ead3] select-all" dir="ltr">
                      {currentUrl}
                    </span>
                  </>
                ) : (
                  "افتحي الرابط في متصفح الهاتف لتثبيته كتطبيق مستقل على الشاشة الرئيسية."
                )}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {currentUrl && (
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/40 bg-[#05292e]/80 text-xs font-semibold text-[#f3ead3] hover:bg-[#0e5c63] hover:border-[#e9cf8c]/70 transition-colors whitespace-nowrap shrink-0"
              >
                {copiedUrl ? (
                  <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                )}
                <span>{copiedUrl ? "تم نسخ الرابط" : "نسخ رابط التطبيق"}</span>
              </button>
            )}

            <a
              href={`${import.meta.env.BASE_URL}mishkat-story.ico`}
              download="mishkat-story.ico"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#d4af5f]/40 bg-[#05292e]/80 text-xs font-semibold text-[#f3ead3] hover:bg-[#0e5c63] hover:border-[#e9cf8c]/70 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
              <span>تحميل الأيقونة (.ico)</span>
            </a>

            {isInstallable ? (
              <button
                type="button"
                onClick={() => void install()}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs font-bold mk-gold-btn transition-all whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>تثبيت التطبيق الآن</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowGuide((v) => !v)}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs font-bold mk-gold-btn transition-all whitespace-nowrap shrink-0"
              >
                <Share className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isIOS ? "طريقة التثبيت على آيفون" : "طريقة التثبيت على الهاتف"}
                </span>
              </button>
            )}
          </div>
        </section>
      )}

      {showGuide && !isInstalled && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#021417]/80 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-md rounded-xl bg-[#07363c] border border-[#d4af5f]/50 p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-3">
              <h3 id="install-guide-title" className="font-display text-xl font-bold text-[#e9cf8c]">
                تثبيت التطبيق على هاتفك
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="إغلاق"
                className="w-9 h-9 rounded-lg text-[#b9b3a2] hover:text-[#f3ead3] hover:bg-[#0c545a] flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-[#f3ead3] leading-relaxed">
              <div>
                <h4 className="font-display text-base font-bold text-[#e9cf8c] mb-1">
                  على آيفون وآيباد (Safari):
                </h4>
                <ol className="list-decimal list-inside space-y-1 text-[#b9b3a2]">
                  <li>افتحي رابط التطبيق عبر متصفح Safari.</li>
                  <li>اضغطي على زر المشاركة (Share) في شريط المتصفح بالأسفل.</li>
                  <li>اختاري «إضافة إلى الشاشة الرئيسية» (Add to Home Screen) ثم «إضافة».</li>
                </ol>
              </div>

              <div className="pt-3 border-t border-[#d4af5f]/25">
                <h4 className="font-display text-base font-bold text-[#e9cf8c] mb-1">
                  على أندرويد (Chrome):
                </h4>
                <ol className="list-decimal list-inside space-y-1 text-[#b9b3a2]">
                  <li>افتح رابط التطبيق عبر Google Chrome.</li>
                  <li>اضغط على زر «تثبيت التطبيق» أو افتح قائمة النقاط الثلاث (⋮).</li>
                  <li>اختر «تثبيت التطبيق» (Install app) أو «الإضافة إلى الشاشة الرئيسية».</li>
                </ol>
              </div>

              <div className="pt-3 border-t border-[#d4af5f]/25">
                <h4 className="font-display text-base font-bold text-[#e9cf8c] mb-1">
                  اختصار سطح المكتب على الحاسب (Windows / Mac):
                </h4>
                <ol className="list-decimal list-inside space-y-1 text-[#b9b3a2]">
                  <li>افتح رابط التطبيق المباشر (بعد النشر عبر Publish) في Chrome أو Edge.</li>
                  <li>من قائمة المتصفح (⋮) اختر «حفظ ومشاركة» ← «إنشاء اختصار» أو «تثبيت التطبيق».</li>
                  <li>سينزل الاختصار على سطح المكتب بأيقونة مداد . كلمات الذهبية.</li>
                </ol>
                <div className="flex flex-wrap gap-2 mt-3">
                  <a
                    href={`${import.meta.env.BASE_URL}mishkat-story.ico`}
                    download="mishkat-story.ico"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4af5f]/45 bg-[#05292e] text-xs font-semibold text-[#e9cf8c] hover:bg-[#0e5c63] whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>تحميل أيقونة ويندوز (.ico)</span>
                  </a>
                  <a
                    href={`${import.meta.env.BASE_URL}mishkat-story-256.png`}
                    download="mishkat-story-256.png"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4af5f]/45 bg-[#05292e] text-xs font-semibold text-[#f3ead3] hover:bg-[#0e5c63] whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 text-[#e9cf8c]" aria-hidden="true" />
                    <span>تحميل أيقونة شفافة (.png)</span>
                  </a>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full py-2.5 min-h-[42px] rounded-lg mk-gold-btn text-xs font-bold transition-all"
            >
              فهمت
            </button>
          </div>
        </div>
      )}
    </>
  );
}
