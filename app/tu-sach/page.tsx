"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllStories, type Story } from "@/lib/stories";
import {
  loadAllProgress,
  loadBookmarks,
  toggleBookmark,
  type ReadingProgress,
} from "@/lib/storage";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookCover } from "@/components/BookCover";

export default function BookshelfPage() {
  const stories = getAllStories();
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [progressMap, setProgressMap] = useState<
    Record<string, ReadingProgress>
  >({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sync = () => {
      setBookmarks(loadBookmarks());
      setProgressMap(loadAllProgress());
      setLoaded(true);
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("goctruyen:storage", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("goctruyen:storage", sync);
    };
  }, []);

  const savedStories = bookmarks
    .map((slug) => stories.find((s) => s.slug === slug))
    .filter((s): s is Story => Boolean(s));

  const historyItems = Object.values(progressMap)
    .sort((a, b) => b.lastReadAt - a.lastReadAt)
    .map((prog) => {
      const story = stories.find((s) => s.slug === prog.slug);
      return story ? { story, progress: prog } : null;
    })
    .filter(
      (item): item is { story: Story; progress: ReadingProgress } =>
        item !== null,
    );

  return (
    <div className="min-h-full flex flex-col">
      <SiteHeader />

      <main className="flex-1 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-10">
        <div>
          <h1 className="font-sans text-2xl font-bold tracking-tight text-[var(--text-main)]">
            Tủ sách của bạn
          </h1>
          <p className="text-sm text-[var(--text-muted)] mt-1">
            Truyện bạn đã lưu và lịch sử đọc gần đây được ghi nhớ ngay trên
            trình duyệt này.
          </p>
        </div>

        {/* Saved Stories */}
        <section aria-labelledby="saved-heading" className="space-y-3">
          <h2
            id="saved-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Truyện đã lưu ({savedStories.length})
          </h2>

          {!loaded ? (
            <p className="text-sm text-[var(--text-muted)]">Đang tải...</p>
          ) : savedStories.length === 0 ? (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded-lg p-6 text-sm text-[var(--text-muted)]">
              Bạn chưa lưu truyện nào. Khi xem thông tin truyện, hãy bấm nút{" "}
              <strong className="text-[var(--text-main)]">Lưu vào tủ</strong> để
              tìm lại nhanh hơn.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {savedStories.map((story) => {
                const prog = progressMap[story.slug];
                return (
                  <div
                    key={story.slug}
                    className="flex gap-3.5 p-4 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-warm)]"
                  >
                    <Link href={`/truyen/${story.slug}`} className="shrink-0">
                      <BookCover story={story} size="sm" />
                    </Link>
                    <div className="min-w-0 flex-1 flex flex-col justify-between">
                      <div>
                        <Link
                          href={`/truyen/${story.slug}`}
                          className="font-serif font-semibold text-base text-[var(--text-main)] hover:text-[var(--accent)] transition-colors"
                        >
                          {story.title}
                        </Link>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">
                          {story.author} · {story.origin} · {story.genre}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2">
                        <Link
                          href={
                            prog
                              ? `/truyen/${story.slug}/${prog.chapterNumber}`
                              : `/truyen/${story.slug}/1`
                          }
                          className="text-xs font-medium text-[var(--accent)] hover:underline"
                        >
                          {prog
                            ? `Đọc tiếp Chương ${prog.chapterNumber} →`
                            : "Đọc từ Chương 1 →"}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(story.slug)}
                          className="text-xs text-[var(--text-muted)] hover:text-red-500 transition-colors"
                        >
                          Bỏ lưu
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Reading History */}
        <section aria-labelledby="history-heading" className="space-y-3">
          <h2
            id="history-heading"
            className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Lịch sử đọc ({historyItems.length})
          </h2>

          {!loaded ? (
            <p className="text-sm text-[var(--text-muted)]">Đang tải...</p>
          ) : historyItems.length === 0 ? (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded-lg p-6 text-sm text-[var(--text-muted)]">
              Chưa có lịch sử đọc.{" "}
              <Link
                href="/"
                className="text-[var(--accent)] font-medium hover:underline"
              >
                Khám phá danh sách truyện
              </Link>{" "}
              để bắt đầu.
            </div>
          ) : (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded-lg divide-y divide-[var(--border-warm)]">
              {historyItems.map(({ story, progress }) => (
                <Link
                  key={story.slug}
                  href={`/truyen/${story.slug}/${progress.chapterNumber}`}
                  className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-[var(--bg-paper)] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-serif font-medium text-sm sm:text-base text-[var(--text-main)] truncate">
                      {story.title}
                    </p>
                    <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                      Đang dừng ở Chương {progress.chapterNumber}:{" "}
                      {progress.chapterTitle}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[var(--accent)] shrink-0">
                    Đọc tiếp →
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
