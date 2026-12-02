export type ReaderTheme = "light" | "sepia" | "dark";
export type ReaderFont = "serif" | "sans";
export type ReaderLineHeight = "normal" | "relaxed";

export interface ReaderSettings {
  fontSize: number;
  fontFamily: ReaderFont;
  theme: ReaderTheme;
  lineHeight: ReaderLineHeight;
}

export interface ReadingProgress {
  slug: string;
  chapterNumber: number;
  chapterTitle: string;
  lastReadAt: number;
}

const SETTINGS_KEY = "goctruyen_reader_settings";
const PROGRESS_KEY = "goctruyen_reading_progress";
const BOOKMARKS_KEY = "goctruyen_bookmarks";

export const DEFAULT_READER_SETTINGS: ReaderSettings = {
  fontSize: 19,
  fontFamily: "serif",
  theme: "sepia",
  lineHeight: "relaxed",
};

export function loadReaderSettings(): ReaderSettings {
  if (typeof window === "undefined") return DEFAULT_READER_SETTINGS;
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_READER_SETTINGS;
    return { ...DEFAULT_READER_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_READER_SETTINGS;
  }
}

export function saveReaderSettings(settings: ReaderSettings): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadAllProgress(): Record<string, ReadingProgress> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function getStoryProgress(slug: string): ReadingProgress | null {
  const all = loadAllProgress();
  return all[slug] ?? null;
}

export function saveStoryProgress(progress: ReadingProgress): void {
  if (typeof window === "undefined") return;
  try {
    const all = loadAllProgress();
    all[progress.slug] = progress;
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
    window.dispatchEvent(new Event("goctruyen:storage"));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadBookmarks(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleBookmark(slug: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    const current = loadBookmarks();
    const exists = current.includes(slug);
    const next = exists
      ? current.filter((item) => item !== slug)
      : [slug, ...current];
    window.localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("goctruyen:storage"));
    return !exists;
  } catch {
    return false;
  }
}
