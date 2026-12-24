// Keeps the editor's current title and text in sessionStorage, so a reload
// (for example, when an update is applied) brings the user back to the same
// draft. sessionStorage is per tab and is cleared when the app is closed.

const DRAFT_KEY = "midad:draft:v1";

export interface Draft {
  title: string;
  text: string;
}

export function loadDraft(): Draft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Draft>;
    if (typeof parsed.text !== "string" || typeof parsed.title !== "string") return null;
    return { title: parsed.title, text: parsed.text };
  } catch {
    return null;
  }
}

export function saveDraft(draft: Draft): void {
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Storage full or blocked: nothing to do.
  }
}
