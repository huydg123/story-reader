"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Chapter, Story } from "@/lib/stories";
import { CommentsSection } from "@/components/CommentsSection";
import {
  DEFAULT_READER_SETTINGS,
  loadReaderSettings,
  saveReaderSettings,
  saveStoryProgress,
  type ReaderSettings,
  type ReaderTheme,
} from "@/lib/storage";

interface ChapterReaderProps {
  story: Story;
  chapter: Chapter;
  prevChapter: Chapter | null;
  nextChapter: Chapter | null;
}

const THEME_STYLES: Record<
  ReaderTheme,
  {
    page: string;
    topbar: string;
    panel: string;
    border: string;
    muted: string;
    btn: string;
  }
> = {
  light: {
    page: "bg-[#ffffff] text-[#1f1d1a]",
    topbar: "bg-[#faf8f4]/95 text-[#1f1d1a]",
    panel: "bg-[#ffffff] text-[#1f1d1a]",
    border: "border-[#e6e0d4]",
    muted: "text-[#6b655c]",
    btn: "bg-[#f2efe8] hover:bg-[#e6e0d4] text-[#1f1d1a]",
  },
  sepia: {
    page: "bg-[#f4ecd8] text-[#2b241b]",
    topbar: "bg-[#efe5cd]/95 text-[#2b241b]",
    panel: "bg-[#faf3e3] text-[#2b241b]",
    border: "border-[#dfd2b9]",
    muted: "text-[#6e6253]",
    btn: "bg-[#e7dbc2] hover:bg-[#dccca9] text-[#2b241b]",
  },
  dark: {
    page: "bg-[#1a1917] text-[#d6d1c7]",
    topbar: "bg-[#21201d]/95 text-[#d6d1c7]",
    panel: "bg-[#252420] text-[#d6d1c7]",
    border: "border-[#34322d]",
    muted: "text-[#948e84]",
    btn: "bg-[#2d2b26] hover:bg-[#38352f] text-[#d6d1c7]",
  },
};

export function ChapterReader({
  story,
  chapter,
  prevChapter,
  nextChapter,
}: ChapterReaderProps) {
  const router = useRouter();
  const [settings, setSettings] = useState<ReaderSettings>(DEFAULT_READER_SETTINGS);
  const [showSettings, setShowSettings] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  // Load saved reader settings & save current reading progress
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setSettings(loadReaderSettings());
    });
    saveStoryProgress({
      slug: story.slug,
      chapterNumber: chapter.number,
      chapterTitle: chapter.title,
      lastReadAt: Date.now(),
    });
    return () => cancelAnimationFrame(frame);
  }, [story.slug, chapter.number, chapter.title]);

  // Track scroll progress
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setScrollPercent(0);
        return;
      }
      setScrollPercent(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keyboard navigation (Left/Right arrows & Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Escape") {
        setShowSettings(false);
      } else if (e.key === "ArrowLeft" && prevChapter) {
        router.push(`/truyen/${story.slug}/${prevChapter.number}`);
      } else if (e.key === "ArrowRight" && nextChapter) {
        router.push(`/truyen/${story.slug}/${nextChapter.number}`);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prevChapter, nextChapter, router, story.slug]);

  const updateSettings = (patch: Partial<ReaderSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveReaderSettings(next);
      return next;
    });
  };

  const t = THEME_STYLES[settings.theme];

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${t.page}`}>
      {/* Thin reading progress bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#245949] transition-[width] duration-100"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Reader Top Bar */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-xs transition-colors ${t.topbar} ${t.border}`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 h-13 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href={`/truyen/${story.slug}`}
              className={`inline-flex items-center gap-1.5 text-sm font-medium px-2.5 py-1.5 rounded-md transition-colors shrink-0 ${t.btn}`}
            >
              <span aria-hidden="true">←</span>
              <span>Mục lục</span>
            </Link>
            <span className={`text-sm truncate hidden sm:inline ${t.muted}`}>
              {story.title}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Chapter Jump Select */}
            <label htmlFor="chapter-jump" className="sr-only">
              Chọn chương
            </label>
            <select
              id="chapter-jump"
              value={chapter.number}
              onChange={(e) =>
                router.push(`/truyen/${story.slug}/${e.target.value}`)
              }
              className={`text-xs sm:text-sm px-2.5 py-1.5 rounded-md border max-w-36 sm:max-w-52 truncate cursor-pointer ${t.panel} ${t.border}`}
            >
              {story.chapters.map((ch) => (
                <option key={ch.number} value={ch.number}>
                  Ch.{ch.number}: {ch.title}
                </option>
              ))}
            </select>

            {/* Reader Settings Toggle */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowSettings((prev) => !prev)}
                aria-expanded={showSettings}
                aria-label="Tùy chỉnh giao diện đọc"
                className={`px-3 py-1.5 rounded-md text-sm font-semibold transition-colors ${t.btn}`}
              >
                Aa
              </button>

              {showSettings && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setShowSettings(false)}
                    aria-hidden="true"
                  />
                  <div
                    role="dialog"
                    aria-label="Tùy chỉnh đọc truyện"
                    className={`absolute right-0 mt-2 w-72 rounded-lg border shadow-lg p-4 z-50 space-y-4 ${t.panel} ${t.border}`}
                  >
                    {/* Theme */}
                    <div className="space-y-1.5">
                      <p className={`text-xs font-medium ${t.muted}`}>Nền đọc</p>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "light", label: "Sáng", swatch: "bg-white text-[#1f1d1a]" },
                            { id: "sepia", label: "Giấy", swatch: "bg-[#f4ecd8] text-[#2b241b]" },
                            { id: "dark", label: "Tối", swatch: "bg-[#1a1917] text-[#d6d1c7]" },
                          ] as const
                        ).map((item) => {
                          const active = settings.theme === item.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => updateSettings({ theme: item.id })}
                              className={`py-2 px-2 rounded-md text-xs font-medium border transition-all ${
                                item.swatch
                              } ${
                                active
                                  ? "ring-2 ring-[#245949] border-[#245949]"
                                  : "border-black/15"
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Font Size */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <p className={`text-xs font-medium ${t.muted}`}>Cỡ chữ</p>
                        <span className="text-xs font-medium">
                          {settings.fontSize}px
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateSettings({
                              fontSize: Math.max(15, settings.fontSize - 1),
                            })
                          }
                          disabled={settings.fontSize <= 15}
                          className={`py-1.5 rounded-md text-sm font-medium disabled:opacity-40 ${t.btn}`}
                        >
                          A-
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSettings({
                              fontSize: Math.min(26, settings.fontSize + 1),
                            })
                          }
                          disabled={settings.fontSize >= 26}
                          className={`py-1.5 rounded-md text-sm font-medium disabled:opacity-40 ${t.btn}`}
                        >
                          A+
                        </button>
                      </div>
                    </div>

                    {/* Font Family */}
                    <div className="space-y-1.5">
                      <p className={`text-xs font-medium ${t.muted}`}>Phông chữ</p>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => updateSettings({ fontFamily: "serif" })}
                          className={`py-1.5 px-2 rounded-md text-xs font-serif font-medium border ${
                            settings.fontFamily === "serif"
                              ? "border-[#245949] bg-[#245949]/15"
                              : `${t.border} ${t.btn}`
                          }`}
                        >
                          Có chân (Lora)
                        </button>
                        <button
                          type="button"
                          onClick={() => updateSettings({ fontFamily: "sans" })}
                          className={`py-1.5 px-2 rounded-md text-xs font-sans font-medium border ${
                            settings.fontFamily === "sans"
                              ? "border-[#245949] bg-[#245949]/15"
                              : `${t.border} ${t.btn}`
                          }`}
                        >
                          Không chân
                        </button>
                      </div>
                    </div>

                    {/* Line Height */}
                    <div className="space-y-1.5">
                      <p className={`text-xs font-medium ${t.muted}`}>Giãn dòng</p>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => updateSettings({ lineHeight: "normal" })}
                          className={`py-1.5 px-2 rounded-md text-xs font-medium border ${
                            settings.lineHeight === "normal"
                              ? "border-[#245949] bg-[#245949]/15"
                              : `${t.border} ${t.btn}`
                          }`}
                        >
                          Vừa
                        </button>
                        <button
                          type="button"
                          onClick={() => updateSettings({ lineHeight: "relaxed" })}
                          className={`py-1.5 px-2 rounded-md text-xs font-medium border ${
                            settings.lineHeight === "relaxed"
                              ? "border-[#245949] bg-[#245949]/15"
                              : `${t.border} ${t.btn}`
                          }`}
                        >
                          Thoáng
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Reading Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
        <header className={`pb-6 mb-8 border-b ${t.border}`}>
          <p className={`text-xs uppercase tracking-wider font-medium ${t.muted}`}>
            {story.title} · {story.author}
          </p>
          <h1
            className={`mt-2 text-2xl sm:text-3xl font-semibold leading-snug ${
              settings.fontFamily === "serif" ? "font-serif" : "font-sans"
            }`}
          >
            Chương {chapter.number}: {chapter.title}
          </h1>
        </header>

        <article
          className={settings.fontFamily === "serif" ? "font-serif" : "font-sans"}
          style={{
            fontSize: `${settings.fontSize}px`,
            lineHeight: settings.lineHeight === "relaxed" ? 1.9 : 1.65,
          }}
        >
          {chapter.content.map((paragraph, index) => (
            <p key={index} className="mb-5 last:mb-0">
              {paragraph}
            </p>
          ))}
        </article>

        {/* Bottom Chapter Navigation */}
        <nav
          aria-label="Chuyển chương"
          className={`mt-12 pt-6 border-t flex items-center justify-between gap-3 ${t.border}`}
        >
          {prevChapter ? (
            <Link
              href={`/truyen/${story.slug}/${prevChapter.number}`}
              className={`px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${t.btn}`}
            >
              ← Chương trước
            </Link>
          ) : (
            <span className={`px-4 py-2.5 rounded-md text-sm opacity-40 ${t.muted}`}>
              ← Chương đầu
            </span>
          )}

          <Link
            href={`/truyen/${story.slug}`}
            className={`px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${t.btn}`}
          >
            Mục lục
          </Link>

          {nextChapter ? (
            <Link
              href={`/truyen/${story.slug}/${nextChapter.number}`}
              className="px-4 py-2.5 rounded-md text-sm font-medium bg-[#245949] text-white hover:bg-[#1b4438] transition-colors"
            >
              Chương sau →
            </Link>
          ) : (
            <Link
              href="/"
              className="px-4 py-2.5 rounded-md text-sm font-medium bg-[#245949] text-white hover:bg-[#1b4438] transition-colors"
            >
              Đọc truyện khác →
            </Link>
          )}
        </nav>

        <p className={`text-center text-xs mt-4 hidden sm:block ${t.muted}`}>
          Mẹo: Dùng phím mũi tên ← / → trên bàn phím để chuyển chương nhanh.
        </p>

        {/* Chapter Comments */}
        <div className="mt-10">
          <CommentsSection
            slug={story.slug}
            chapterNumber={chapter.number}
            variant="reader"
          />
        </div>
      </main>
    </div>
  );
}
