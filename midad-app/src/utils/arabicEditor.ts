import type { SpellIssue } from "../types/tts";

export interface DiacriticKey {
  name: string;
  value: string;
  isMark: boolean;
}

export const ARABIC_MARKS: DiacriticKey[] = [
  { name: "فتحة", value: "\u064E", isMark: true },
  { name: "ضمة", value: "\u064F", isMark: true },
  { name: "كسرة", value: "\u0650", isMark: true },
  { name: "سكون", value: "\u0652", isMark: true },
  { name: "شدّة", value: "\u0651", isMark: true },
  { name: "تنوين فتح", value: "\u064B", isMark: true },
  { name: "تنوين ضم", value: "\u064C", isMark: true },
  { name: "تنوين كسر", value: "\u064D", isMark: true },
  { name: "ألف خنجرية", value: "\u0670", isMark: true },
  { name: "مدّة علوية", value: "\u0653", isMark: true },
  { name: "همزة فوق", value: "\u0654", isMark: true },
  { name: "همزة تحت", value: "\u0655", isMark: true },
];

export const ARABIC_SYMBOLS: DiacriticKey[] = [
  { name: "ألف المدّ", value: "ا", isMark: false },
  { name: "واو المدّ", value: "و", isMark: false },
  { name: "ياء المدّ", value: "ي", isMark: false },
  { name: "ألف ممدودة", value: "آ", isMark: false },
  { name: "تطويل", value: "ـ", isMark: false },
  { name: "فاصلة", value: "،", isMark: false },
  { name: "فاصلة منقوطة", value: "؛", isMark: false },
  { name: "استفهام", value: "؟", isMark: false },
  { name: "نقطة", value: ".", isMark: false },
  { name: "تعجّب", value: "!", isMark: false },
  { name: "نقاط حذف", value: "…", isMark: false },
];

export const DIACRITICS_REGEX = /[\u064B-\u0655\u0670]/gu;
export const PAUSE_REGEX = /\{\{pause:(250|500|1000)\}\}/g;
const CLUSTER_REGEX = /\p{Script=Arabic}\p{M}*$/u;

const SPELLING_CORRECTIONS = new Map<string, string>(
  Object.entries({
    هاذا: "هذا",
    هاذه: "هذه",
    هاذان: "هذان",
    ذالك: "ذلك",
    اللذي: "الذي",
    اللتي: "التي",
    الذى: "الذي",
    هاؤلاء: "هؤلاء",
    هأولاء: "هؤلاء",
    اولئك: "أولئك",
    لاكن: "لكن",
    لاكنه: "لكنه",
    لاكنها: "لكنها",
    الاخر: "الآخر",
    الان: "الآن",
    انشاء: "إنشاء",
    إستعمال: "استعمال",
    إستخدام: "استخدام",
    إستقبال: "استقبال",
    إستمرار: "استمرار",
    إجتماع: "اجتماع",
    إختبار: "اختبار",
    إختيار: "اختيار",
    إنتباه: "انتباه",
    إنتظار: "انتظار",
    الئ: "إلى",
    الى: "إلى",
    ايضا: "أيضًا",
    لان: "لأن",
    مسؤلية: "مسؤولية",
    املاء: "إملاء",
    الاملاء: "الإملاء",
    اللغه: "اللغة",
    العربيه: "العربية",
    شيئ: "شيء",
    بدايه: "بداية",
    نهايه: "نهاية",
  })
);

export function letterAtSelection(
  text: string,
  start: number,
  end: number
): { start: number; end: number; letter: string } | null {
  let s = start;
  let e = end;

  if (s === e) {
    const left = text.slice(0, s).match(CLUSTER_REGEX);
    if (!left || !/\p{L}/u.test(left[0][0])) return null;
    s -= left[0].length;
  }

  while (e < text.length && /\p{M}/u.test(text[e])) {
    e++;
  }

  const letter = text.slice(s, e);
  return /^\p{Script=Arabic}\p{M}*$/u.test(letter) && /\p{L}/u.test(letter[0])
    ? { start: s, end: e, letter }
    : null;
}

export function applyDiacriticMark(
  text: string,
  start: number,
  end: number,
  mark: string
): { start: number; end: number; replacement: string } | null {
  const target = letterAtSelection(text, start, end);
  if (!target) return null;

  const vowels = /[\u064B-\u0650\u0652]/u;
  const existing = [...target.letter.slice(1)].filter(
    (old) =>
      old !== mark &&
      !(vowels.test(mark) && vowels.test(old)) &&
      !(/[\u0654\u0655]/u.test(mark) && /[\u0654\u0655]/u.test(old))
  );

  return {
    start: target.start,
    end: target.end,
    replacement: (target.letter[0] + existing.join("") + mark).normalize("NFC"),
  };
}

export function removeDiacriticsInRange(
  text: string,
  start: number,
  end: number
): { start: number; end: number; replacement: string } | null {
  const target = letterAtSelection(text, start, end);
  if (target) {
    return {
      start: target.start,
      end: target.end,
      replacement: target.letter
        .normalize("NFD")
        .replace(/[\u064B-\u0653\u0670]/gu, "")
        .normalize("NFC"),
    };
  }
  if (start !== end) {
    return {
      start,
      end,
      replacement: text.slice(start, end).replace(/[\u064B-\u0653\u0670]/gu, ""),
    };
  }
  return null;
}

export function reviewArabicText(text: string): SpellIssue[] {
  const issues: SpellIssue[] = [];

  for (const word of text.matchAll(
    /[\u0621-\u063A\u0641-\u064A][\u0621-\u063A\u0640-\u0655\u0670]*/gu
  )) {
    const original = word[0];
    const normalized = original
      .normalize("NFC")
      .replace(DIACRITICS_REGEX, "")
      .replace(/ـ/g, "");
    const fix = SPELLING_CORRECTIONS.get(normalized);
    if (fix) {
      issues.push({
        start: word.index ?? 0,
        original,
        fix,
        label: `راجع تهجئة «${original}»`,
      });
    }
  }

  for (const match of text.matchAll(
    /(^|[^\p{L}\p{M}])([\u064B-\u0655\u0670]+)|([\u064B-\u0650\u0652])(?:\u0651)?([\u064B-\u0650\u0652])/gmu
  )) {
    const original = match[2] || match[0];
    const idx = (match.index ?? 0) + (match[2] ? match[1].length : 0);
    issues.push({
      start: idx,
      original,
      label: match[2] ? "حركة غير مرتبطة بحرف" : "حركتان على حرف واحد",
    });
  }

  return issues.sort((a, b) => a.start - b.start);
}

function escapeXml(text: string): string {
  return text.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c] ?? c));
}

export function formatExportScript(text: string, mode: "plain" | "ssml"): string {
  if (mode === "ssml") {
    return (
      '<speak xml:lang="ar">' +
      escapeXml(text.replace(/ـ/g, "")).replace(
        PAUSE_REGEX,
        (_, ms: string) => `<break time="${ms}ms"/>`
      ) +
      "</speak>"
    );
  }
  return text
    .replace(/ـ/g, "")
    .replace(/[ \t]*\{\{pause:(250|500|1000)\}\}[ \t]*/g, "، ")
    .replace(/([،؛.!؟])،/g, "$1");
}

export function stripForStats(text: string): {
  cleanText: string;
  wordCount: number;
  charCount: number;
  pauseMsTotal: number;
  estimatedSeconds: number;
} {
  let pauseMsTotal = 0;
  const withoutPauses = text.replace(PAUSE_REGEX, (_, ms: string) => {
    pauseMsTotal += Number(ms);
    return " ";
  });
  const cleanText = withoutPauses.trim();
  const wordCount = cleanText ? cleanText.split(/\s+/).length : 0;
  const charCount = [...cleanText].length;
  // ~130 words/min (~2.15 words/sec) for expressive child reading + pauses
  const speechSeconds = wordCount > 0 ? Math.max(1, Math.round(wordCount / 2.15)) : 0;
  const estimatedSeconds = speechSeconds + Math.round(pauseMsTotal / 1000);
  return { cleanText, wordCount, charCount, pauseMsTotal, estimatedSeconds };
}

export function splitLongTextSmartly(rawText: string, maxChars = 2500): string[] {
  const trimmed = rawText.trim();
  if (!trimmed) return [];
  if (stripForStats(trimmed).charCount <= maxChars) return [trimmed];

  const atomicUnits: string[] = [];
  const paragraphs = trimmed.split(/\n+/).map((p) => p.trim()).filter(Boolean);

  for (const para of paragraphs) {
    if (stripForStats(para).charCount <= maxChars) {
      atomicUnits.push(para);
      continue;
    }

    const sentences = para.split(/(?<=[.!؟؛])\s+/).filter(Boolean);
    for (const sentence of sentences) {
      if (stripForStats(sentence).charCount <= maxChars) {
        atomicUnits.push(sentence);
        continue;
      }

      const words = sentence.split(/\s+/).filter(Boolean);
      let current = "";
      for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (stripForStats(candidate).charCount <= maxChars) {
          current = candidate;
        } else {
          if (current) atomicUnits.push(current);
          current = word;
        }
      }
      if (current) atomicUnits.push(current);
    }
  }

  const chunks: string[] = [];
  let buffer = "";
  for (const unit of atomicUnits) {
    if (stripForStats(unit).charCount === 0) continue;
    const candidate = buffer ? `${buffer}\n${unit}` : unit;
    if (stripForStats(candidate).charCount <= maxChars) {
      buffer = candidate;
    } else {
      if (buffer) chunks.push(buffer);
      buffer = unit;
    }
  }
  if (buffer) chunks.push(buffer);

  return chunks;
}

export async function readTextFile(file: File): Promise<string> {
  const data = new Uint8Array(await file.arrayBuffer());
  if (data[0] === 255 && data[1] === 254) return new TextDecoder("utf-16le").decode(data);
  if (data[0] === 254 && data[1] === 255) return new TextDecoder("utf-16be").decode(data);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(data);
  } catch {
    return new TextDecoder("windows-1256").decode(data);
  }
}

export async function readDocxFile(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(bytes.buffer);
  let tail = bytes.length - 22;
  const limit = Math.max(0, tail - 65535);
  while (tail >= limit && view.getUint32(tail, true) !== 0x06054b50) tail--;
  if (tail < limit) throw new Error("ZIP");

  let entry = view.getUint32(tail + 16, true);
  const entries = view.getUint16(tail + 10, true);

  for (let index = 0; index < entries; index++) {
    if (view.getUint32(entry, true) !== 0x02014b50) throw new Error("ZIP");
    const nameLength = view.getUint16(entry + 28, true);
    const name = new TextDecoder().decode(bytes.subarray(entry + 46, entry + 46 + nameLength));

    if (name === "word/document.xml") {
      const size = view.getUint32(entry + 20, true);
      if (view.getUint32(entry + 24, true) > 12_000_000) throw new Error("Size");
      const offset = view.getUint32(entry + 42, true);
      const start =
        offset + 30 + view.getUint16(offset + 26, true) + view.getUint16(offset + 28, true);
      const data = bytes.subarray(start, start + size);
      const method = view.getUint16(entry + 10, true);
      if (method !== 0 && method !== 8) throw new Error("Compression");

      const xml =
        method === 0
          ? new TextDecoder().decode(data)
          : await new Response(
              new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))
            ).text();

      const dom = new DOMParser().parseFromString(xml, "application/xml");
      const namespace = dom.documentElement.namespaceURI;
      const body = namespace
        ? dom.getElementsByTagNameNS(namespace, "body")[0]
        : dom.getElementsByTagName("body")[0];
      if (!body) throw new Error("DOCX");

      const paragraphs = namespace
        ? [...body.getElementsByTagNameNS(namespace, "p")]
        : [...body.getElementsByTagName("p")];

      const lines: string[] = [];
      for (const p of paragraphs) {
        // Skip nested paragraphs inside drawing textboxes if already iterated directly
        const parentPara = p.parentElement?.closest("p");
        if (parentPara && body.contains(parentPara)) continue;

        const nodes = namespace
          ? [...p.getElementsByTagNameNS(namespace, "*")]
          : [...p.getElementsByTagName("*")];

        const line = nodes
          .map(
            (node) =>
              ({
                t: node.textContent ?? "",
                br: "\n",
                cr: "\n",
                tab: "\t",
              })[node.localName] ?? ""
          )
          .join("");
        lines.push(line);
      }

      return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
    }

    entry +=
      46 + nameLength + view.getUint16(entry + 30, true) + view.getUint16(entry + 32, true);
  }

  throw new Error("DOCX");
}

export async function readRtfFile(file: File): Promise<string> {
  const raw = await file.text();
  // Decode RTF Unicode escapes (\uN?) and Windows-1256 hex bytes (\'xx)
  const cp1256Decoder = new TextDecoder("windows-1256");
  const withoutGroups = raw
    .replace(/\{\\\*(?:[^{}]|\{[^{}]*\})*\}/g, "")
    .replace(/\{\\(?:fonttbl|colortbl|stylesheet|info|pict|object)(?:[^{}]|\{[^{}]*\})*\}/g, "");

  const withUnicode = withoutGroups
    .replace(/\\par[d]?|\\line/g, "\n")
    .replace(/\\tab/g, "\t")
    .replace(/\\u(-?\d+)\??/g, (_, numStr: string) => {
      const code = Number(numStr);
      const uint16 = code < 0 ? code + 65536 : code;
      return String.fromCharCode(uint16);
    })
    .replace(/(?:\\'[0-9a-fA-F]{2})+/g, (hexSeq) => {
      const hexMatches = hexSeq.match(/[0-9a-fA-F]{2}/g) ?? [];
      const bytes = new Uint8Array(hexMatches.map((h) => parseInt(h, 16)));
      return cp1256Decoder.decode(bytes);
    });

  return withUnicode
    .replace(/\\[a-zA-Z]+-?\d*\s?/g, "")
    .replace(/[{}]/g, "")
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function extractTextFromDocumentFile(file: File): Promise<string> {
  const lower = file.name.toLowerCase();
  if (lower.endsWith(".doc")) {
    throw new Error("LEGACY_DOC");
  }
  if (lower.endsWith(".docx")) {
    return readDocxFile(file);
  }
  if (lower.endsWith(".rtf")) {
    return readRtfFile(file);
  }
  if (/\.(txt|md|csv|srt|vtt)$/i.test(lower)) {
    return readTextFile(file);
  }
  throw new Error("UNSUPPORTED_FILE");
}

export function downloadPlainText(text: string, baseTitle: string, ext: string): void {
  const safeName = (baseTitle.trim() || "مِداد").replace(/[\\/:*?"<>|]/g, "_");
  const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = safeName + ext;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
