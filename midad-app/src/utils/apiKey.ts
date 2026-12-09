// The Gemini API key lives only in this browser (localStorage). There is no
// server: the site is static on GitHub Pages and calls Gemini directly.

const STORAGE_KEY = "midad.geminiApiKey";
const CHANGE_EVENT = "midad:api-key-changed";
const OPEN_EVENT = "midad:open-api-key-dialog";

export function getApiKey(): string {
  try {
    return (localStorage.getItem(STORAGE_KEY) || "").trim();
  } catch {
    return "";
  }
}

export function setApiKey(value: string): void {
  const trimmed = value.trim();
  try {
    if (trimmed) {
      localStorage.setItem(STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Storage blocked (private mode): the key just won't persist.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function onApiKeyChange(listener: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

export function requestApiKeyDialog(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onApiKeyDialogRequest(listener: () => void): () => void {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
