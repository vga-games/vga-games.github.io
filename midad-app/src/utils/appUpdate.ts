// Automatic updates for the installed app (PWA).
//
// - Looks for a new version at launch, every 30 minutes, and whenever the
//   app comes back to the foreground.
// - A new version found before the user has touched the page is applied at
//   once (one quick reload). Otherwise it waits so nothing is cut off: it is
//   applied the next time the app goes to the background (unless audio is
//   playing), or right away if the user taps "تحديث الآن".
// - The editor draft survives the reload (see draft.ts).

import { registerSW } from "virtual:pwa-register";

const CHECK_EVERY_MS = 30 * 60 * 1000;
const READY_EVENT = "midad:update-ready";

let userInteracted = false;
let pending = false;
let applying = false;
let updateSW: ((reload?: boolean) => Promise<void>) | null = null;

function audioIsPlaying(): boolean {
  return Array.from(document.querySelectorAll("audio")).some((a) => !a.paused && !a.ended);
}

export function applyUpdateNow(): void {
  if (applying || !updateSW) return;
  applying = true;
  // Reload once the new version takes over. workbox-window only does this by
  // itself when the page was already controlled at launch, so handle it here
  // too (e.g. the very first visit); the flag keeps it to a single reload.
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloaded) return;
    reloaded = true;
    window.location.reload();
  });
  void updateSW(true);
}

export function isUpdateReady(): boolean {
  return pending;
}

export function onUpdateReady(listener: () => void): () => void {
  window.addEventListener(READY_EVENT, listener);
  return () => window.removeEventListener(READY_EVENT, listener);
}

export function startAutoUpdate(): void {
  if (!("serviceWorker" in navigator)) return;

  const markInteracted = () => {
    userInteracted = true;
  };
  window.addEventListener("pointerdown", markInteracted, { capture: true, once: true });
  window.addEventListener("keydown", markInteracted, { capture: true, once: true });

  updateSW = registerSW({
    immediate: true,
    onNeedReload() {
      // Reload is done by applyUpdateNow's controllerchange listener.
    },
    onNeedRefresh() {
      pending = true;
      if (!userInteracted || document.visibilityState === "hidden") {
        applyUpdateNow();
      } else {
        window.dispatchEvent(new Event(READY_EVENT));
      }
    },
    onRegisteredSW(_url, registration) {
      if (!registration) return;
      const check = () => {
        if (registration.installing || !navigator.onLine) return;
        registration.update().catch(() => {
          // Offline or GitHub Pages hiccup: try again next time.
        });
      };
      window.setInterval(check, CHECK_EVERY_MS);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          check();
        } else if (pending && !audioIsPlaying()) {
          applyUpdateNow();
        }
      });
    },
  });
}
