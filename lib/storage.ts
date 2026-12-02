export type ReaderTheme = "light" | "sepia" | "dark";
export type ReaderFont = "serif" | "sans";
export type ReaderLineHeight = "normal" | "relaxed";
export type SiteTheme = "light" | "dark";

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

export interface UserAccount {
  username: string;
  email: string;
}

const SETTINGS_KEY = "goctruyen_reader_settings";
const PROGRESS_KEY = "goctruyen_reading_progress";
const BOOKMARKS_KEY = "goctruyen_bookmarks";
const SITE_THEME_KEY = "goctruyen_site_theme";
const USER_KEY = "goctruyen_user";
const USERS_DB_KEY = "goctruyen_users_db";

export const DEFAULT_READER_SETTINGS: ReaderSettings = {
  fontSize: 19,
  fontFamily: "serif",
  theme: "sepia",
  lineHeight: "relaxed",
};

export function loadSiteTheme(): SiteTheme {
  if (typeof window === "undefined") return "light";
  try {
    const val = window.localStorage.getItem(SITE_THEME_KEY);
    return val === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function saveSiteTheme(theme: SiteTheme): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SITE_THEME_KEY, theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.dispatchEvent(new Event("goctruyen:theme"));
  } catch {
    // Ignore
  }
}

export function loadUser(): UserAccount | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as UserAccount) : null;
  } catch {
    return null;
  }
}

export function registerUser(
  username: string,
  email: string,
  password: string
): { ok: true; user: UserAccount } | { ok: false; error: string } {
  if (typeof window === "undefined") {
    return { ok: false, error: "Không hỗ trợ trên máy chủ." };
  }
  const cleanUser = username.trim();
  const cleanEmail = email.trim().toLowerCase();
  if (cleanUser.length < 2) {
    return { ok: false, error: "Tên hiển thị cần ít nhất 2 ký tự." };
  }
  if (!cleanEmail.includes("@")) {
    return { ok: false, error: "Email không hợp lệ." };
  }
  if (password.length < 4) {
    return { ok: false, error: "Mật khẩu cần ít nhất 4 ký tự." };
  }

  try {
    const rawDb = window.localStorage.getItem(USERS_DB_KEY);
    const db: Array<{ username: string; email: string; password: string }> = rawDb
      ? JSON.parse(rawDb)
      : [];

    if (db.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "Email này đã được đăng ký." };
    }

    db.push({ username: cleanUser, email: cleanEmail, password });
    window.localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));

    const user: UserAccount = { username: cleanUser, email: cleanEmail };
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    window.dispatchEvent(new Event("goctruyen:auth"));
    return { ok: true, user };
  } catch {
    return { ok: false, error: "Không thể lưu tài khoản." };
  }
}

export function loginUser(
  emailOrUsername: string,
  password: string
): { ok: true; user: UserAccount } | { ok: false; error: string } {
  if (typeof window === "undefined") {
    return { ok: false, error: "Không hỗ trợ trên máy chủ." };
  }
  const id = emailOrUsername.trim().toLowerCase();
  if (!id || !password) {
    return { ok: false, error: "Vui lòng nhập đầy đủ thông tin." };
  }

  try {
    const rawDb = window.localStorage.getItem(USERS_DB_KEY);
    const db: Array<{ username: string; email: string; password: string }> = rawDb
      ? JSON.parse(rawDb)
      : [];

    const found = db.find(
      (u) =>
        (u.email === id || u.username.toLowerCase() === id) &&
        u.password === password
    );

    if (!found) {
      return { ok: false, error: "Sai tên đăng nhập/email hoặc mật khẩu." };
    }

    const user: UserAccount = { username: found.username, email: found.email };
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    window.dispatchEvent(new Event("goctruyen:auth"));
    return { ok: true, user };
  } catch {
    return { ok: false, error: "Không thể đăng nhập." };
  }
}

export function logoutUser(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(USER_KEY);
    window.dispatchEvent(new Event("goctruyen:auth"));
  } catch {
    // Ignore
  }
}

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

export interface StoryCommentReply {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
  liked?: boolean;
  isOwn?: boolean;
}

export interface StoryComment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
  liked?: boolean;
  isOwn?: boolean;
  chapterNumber?: number;
  replies?: StoryCommentReply[];
}

const COMMENTS_PREFIX = "goctruyen_comments_";

const DEFAULT_SEED_COMMENTS: StoryComment[] = [
  {
    id: "seed-1",
    author: "Minh Quân",
    content: "Truyện dịch mượt, đọc cuốn thật sự. Mong nhóm dịch ra chương mới đều nha!",
    createdAt: "2 giờ trước",
    likes: 12,
    replies: [
      {
        id: "seed-1-r1",
        author: "Hải Yến",
        content: "Chuẩn luôn, đoạn đầu vào truyện rất tự nhiên.",
        createdAt: "1 giờ trước",
        likes: 4,
      },
    ],
  },
  {
    id: "seed-2",
    author: "Thảo Vy",
    content: "Cốt truyện mở đầu nhẹ nhàng nhưng càng đọc càng tò mò, rất đáng cày.",
    createdAt: "Hôm qua",
    likes: 7,
    replies: [],
  },
];

export function loadComments(slug: string): StoryComment[] {
  if (typeof window === "undefined") return DEFAULT_SEED_COMMENTS;
  try {
    const raw = window.localStorage.getItem(`${COMMENTS_PREFIX}${slug}`);
    if (!raw) return DEFAULT_SEED_COMMENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_SEED_COMMENTS;
  } catch {
    return DEFAULT_SEED_COMMENTS;
  }
}

export function saveComments(slug: string, comments: StoryComment[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      `${COMMENTS_PREFIX}${slug}`,
      JSON.stringify(comments)
    );
  } catch {
    // Ignore
  }
}
