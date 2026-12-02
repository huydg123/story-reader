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
  const [progressMap, setProgressMap] = useState<Record<string, ReadingProgress>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const sync = () => {
      setBookmarks(loadBookmarks());
      setProgressMap(loadAllProgress());
      setLoaded(true);
    };
    sync();
    window.addEventListener("goctruyen:storage", sync);
    return () => window.removeEventListener("goctruyen:storage", sync);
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
    .filter((item): item is { story: Story; progress: ReadingProgress } => item !== null);

  return (
    <div className="min-h-full flex flex-col">
      <SiteHeader />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-10">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-[#1f1d1a]">
            Tủ sách của bạn
          </h1>
          <p className="text-sm text-[#6b655c] mt-1">
            Truyện bạn đã lưu và lịch sử đọc gần đây được ghi nhớ ngay trên trình duyệt này.
          </p>
        </div>

        {/* Saved Stories */}
        <section aria-labelledby="saved-heading" className="space-y-3">
          <h2
            id="saved-heading"
            className="text-sm font-semibold uppercase tracking-wide text-[#6b655c]"
          >
            Truyện đã lưu ({savedStories.length})
          </h2>

          {!loaded ? (
            <p className="text-sm text-[#6b655c]">Đang tải...</p>
          ) : savedStories.length === 0 ? (
            <div className="bg-white border border-[#e6e0d4] rounded-lg p-6 text-sm text-[#6b655c]">
              Bạn chưa lưu truyện nào. Khi xem thông tin truyện, hãy bấm nút{" "}
              <strong className="text-[#1f1d1a]">Lưu vào tủ</strong> để tìm lại nhanh hơn.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {savedStories.map((story) => {
                const prog = progressMap[story.slug];
                return (
                  <div
                    key={story.slug}
                    className="flex gap-3.5 p-4 rounded-lg bg-white border border-[#e6e0d4]"
                  >
                    <Link href={`/truyen/${story.slug}`} className="shrink-0">
                      <BookCover story={story} size="sm" />
                    </Link>
                    <div className="min-w-0 flex-1 flex flex-col justify-between">
                      <div>
                        <Link
                          href={`/truyen/${story.slug}`}
                          className="font-serif font-semibold text-base text-[#1f1d1a] hover:text-[#245949] transition-colors"
                        >
                          {story.title}
                        </Link>
                        <p className="text-xs text-[#6b655c] mt-0.5">
                          {story.author} · {story.genre}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2">
                        <Link
                          href={
                            prog
                              ? `/truyen/${story.slug}/${prog.chapterNumber}`
                              : `/truyen/${story.slug}/1`
                          }
                          className="text-xs font-medium text-[#245949] hover:underline"
                        >
                          {prog
                            ? `Đọc tiếp Chương ${prog.chapterNumber} →`
                            : "Đọc từ Chương 1 →"}
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleBookmark(story.slug)}
                          className="text-xs text-[#6b655c] hover:text-[#9e3f33] transition-colors"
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
            className="text-sm font-semibold uppercase tracking-wide text-[#6b655c]"
          >
            Lịch sử đọc ({historyItems.length})
          </h2>

          {!loaded ? (
            <p className="text-sm text-[#6b655c]">Đang tải...</p>
          ) : historyItems.length === 0 ? (
            <div className="bg-white border border-[#e6e0d4] rounded-lg p-6 text-sm text-[#6b655c]">
              Chưa có lịch sử đọc.{" "}
              <Link href="/" className="text-[#245949] font-medium hover:underline">
                Khám phá danh sách truyện
              </Link>{" "}
              để bắt đầu.
            </div>
          ) : (
            <div className="bg-white border border-[#e6e0d4] rounded-lg divide-y divide-[#e6e0d4]">
              {historyItems.map(({ story, progress }) => (
                <Link
                  key={story.slug}
                  href={`/truyen/${story.slug}/${progress.chapterNumber}`}
                  className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-[#faf8f4] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-serif font-medium text-sm sm:text-base text-[#1f1d1a] truncate">
                      {story.title}
                    </p>
                    <p className="text-xs text-[#6b655c] truncate mt-0.5">
                      Đang dừng ở Chương {progress.chapterNumber}: {progress.chapterTitle}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#245949] shrink-0">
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
