// Phone back button / back gesture: never leave the app.
//
// We keep one extra "guard" history entry on top of the page. When the user
// presses back, the browser pops that entry and fires popstate; we then
//   1. close the top-most open dialog or panel, if any, otherwise
//   2. return to the home view (the app registers that handler),
// and push the guard again so the next back press is caught too.
//
// Android Chrome skips history entries that were added without a user
// gesture, so the guard is also re-armed on the next tap or key press.

import { useEffect, useRef } from "react";

type Closer = () => void;

const GUARD_KEY = "midadBackGuard";
const closers: Array<{ id: number; close: Closer }> = [];
let nextId = 1;
let homeHandler: (() => void) | null = null;
let installed = false;

function guardIsOnTop(): boolean {
  return Boolean((history.state as Record<string, unknown> | null)?.[GUARD_KEY]);
}

function armGuard(): void {
  if (guardIsOnTop()) return;
  // Keep any state the page already had; only mark it as our guard entry.
  const base = (history.state as Record<string, unknown> | null) ?? {};
  history.pushState({ ...base, [GUARD_KEY]: true }, "", location.href);
}

function onPopState(): void {
  const top = closers[closers.length - 1];
  if (top) {
    top.close();
  } else {
    homeHandler?.();
  }
  armGuard();
}

function install(): void {
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener("popstate", onPopState);
  const rearm = () => armGuard();
  window.addEventListener("pointerdown", rearm, { capture: true, passive: true });
  window.addEventListener("keydown", rearm, { capture: true });
  armGuard();
}

/** The app's home action, run when back is pressed with nothing open. */
export function useBackToHome(onHome: () => void): void {
  const ref = useRef(onHome);
  ref.current = onHome;
  useEffect(() => {
    install();
    homeHandler = () => ref.current();
    return () => {
      homeHandler = null;
    };
  }, []);
}

/** While `open` is true, the back button calls `onClose` instead of going home. */
export function useCloseOnBack(open: boolean, onClose: () => void): void {
  const ref = useRef(onClose);
  ref.current = onClose;
  useEffect(() => {
    if (!open) return;
    install();
    const id = nextId++;
    closers.push({ id, close: () => ref.current() });
    return () => {
      const i = closers.findIndex((c) => c.id === id);
      if (i >= 0) closers.splice(i, 1);
    };
  }, [open]);
}
