"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { GENRES, type Genre, type Story } from "@/lib/stories";
import { loadAllProgress, type ReadingProgress } from "@/lib/storage";
import { BookCover } from "@/components/BookCover";

function normalizeVi(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

interface HomeCatalogProps {
  stories: Story[];
}

export function HomeCatalog({ stories }: HomeCatalogProps) {
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<Genre | "Tất cả">("Tất cả");
  const [progressMap, setProgressMap] = useState<Record<string, ReadingProgress>>({});

  useEffect(() => {
    const sync = () => setProgressMap(loadAllProgress());
    sync();
    window.addEventListener("goctruyen:storage", sync);
    return () => window.removeEventListener("goctruyen:storage", sync);
  }, []);

  const recentReads = useMemo(() => {
    return Object.values(progressMap)
      .sort((a, b) => b.lastReadAt - a.lastReadAt)
      .slice(0, 3)
      .map((prog) => {
        const story = stories.find((s) => s.slug === prog.slug);
        return story ? { story, progress: prog } : null;
      })
      .filter((item): item is { story: Story; progress: ReadingProgress } => item !== null);
  }, [progressMap, stories]);

  const filteredStories = useMemo(() => {
    const q = normalizeVi(query);
    return stories.filter((story) => {
      if (selectedGenre !== "Tất cả" && story.genre !== selectedGenre) {
        return false;
      }
      if (!q) return true;
      return (
        normalizeVi(story.title).includes(q) ||
        normalizeVi(story.author).includes(q) ||
        normalizeVi(story.genre).includes(q)
      );
    });
  }, [stories, query, selectedGenre]);

  return (
    <div className="space-y-8">
      {/* Continue Reading Section (only visible when user has reading history) */}
      {recentReads.length > 0 && (
        <section aria-labelledby="continue-reading-heading">
          <div className="flex items-center justify-between mb-3">
            <h2
              id="continue-reading-heading"
              className="text-sm font-semibold uppercase tracking-wide text-[#6b655c]"
            >
              Đang đọc gần đây
            </h2>
            <Link
              href="/tu-sach"
              className="text-xs font-medium text-[#245949] hover:underline"
            >
              Xem tủ sách →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentReads.map(({ story, progress }) => (
              <Link
                key={story.slug}
                href={`/truyen/${story.slug}/${progress.chapterNumber}`}
                className="flex items-center gap-3 p-3 rounded-lg bg-white border border-[#e6e0d4] hover:border-[#245949]/50 transition-colors group"
              >
                <BookCover story={story} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="font-serif font-semibold text-sm text-[#1f1d1a] truncate group-hover:text-[#245949] transition-colors">
                    {story.title}
                  </p>
                  <p className="text-xs text-[#245949] font-medium mt-1 truncate">
                    Đọc tiếp: Chương {progress.chapterNumber}
                  </p>
                  <p className="text-xs text-[#6b655c] truncate mt-0.5">
                    {progress.chapterTitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Search & Genre Filter */}
      <section aria-label="Tìm kiếm và lọc truyện" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-[#1f1d1a]">
              Danh sách truyện
            </h1>
            <p className="text-sm text-[#6b655c] mt-0.5">
              Chọn một truyện bên dưới để bắt đầu đọc ngay.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <label htmlFor="story-search" className="sr-only">
              Tìm tên truyện hoặc tác giả
            </label>
            <svg
              aria-hidden="true"
              className="w-4 h-4 text-[#6b655c] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="story-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên truyện, tác giả..."
              className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-[#e6e0d4] rounded-lg text-[#1f1d1a] placeholder:text-[#8c857b] focus:border-[#245949] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Xóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6b655c] hover:text-[#1f1d1a] text-sm px-1"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Genre Tabs */}
        <div
          role="tablist"
          aria-label="Thể loại truyện"
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {(["Tất cả", ...GENRES] as const).map((genre) => {
            const active = selectedGenre === genre;
            return (
              <button
                key={genre}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`px-3 py-1.5 rounded-md text-sm whitespace-nowrap transition-colors ${
                  active
                    ? "bg-[#245949] text-white font-medium"
                    : "bg-[#f2efe8] text-[#57524b] hover:bg-[#e8e3d9] hover:text-[#1f1d1a]"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>
      </section>

      {/* Story Grid */}
      {filteredStories.length === 0 ? (
        <div className="bg-white border border-[#e6e0d4] rounded-lg p-8 text-center">
          <p className="text-[#1f1d1a] font-medium">
            Không tìm thấy truyện phù hợp.
          </p>
          <p className="text-sm text-[#6b655c] mt-1">
            Thử tìm với từ khóa khác hoặc chọn lại &ldquo;Tất cả&rdquo; thể loại.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedGenre("Tất cả");
            }}
            className="mt-4 px-4 py-2 text-sm font-medium rounded-md bg-[#245949] text-white hover:bg-[#1b4438] transition-colors"
          >
            Xem tất cả truyện
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredStories.map((story) => {
            const prog = progressMap[story.slug];
            return (
              <Link
                key={story.slug}
                href={`/truyen/${story.slug}`}
                className="flex gap-4 p-4 rounded-lg bg-white border border-[#e6e0d4] hover:border-[#bfb6a6] transition-colors group"
              >
                <BookCover story={story} size="md" />

                <div className="min-w-0 flex-1 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif font-semibold text-base sm:text-lg text-[#1f1d1a] leading-snug group-hover:text-[#245949] transition-colors">
                      {story.title}
                    </h3>
                  </div>

                  <p className="text-xs text-[#6b655c] mt-1">
                    {story.author} · {story.genre}
                  </p>

                  <p className="text-sm text-[#4a453e] line-clamp-2 mt-2 leading-relaxed">
                    {story.synopsis}
                  </p>

                  <div className="mt-auto pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6b655c]">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${
                        story.status === "Hoàn thành"
                          ? "bg-[#245949]/10 text-[#245949]"
                          : "bg-[#f2efe8] text-[#57524b]"
                      }`}
                    >
                      {story.status}
                    </span>
                    <span>{story.chapters.length} chương</span>
                    <span>Cập nhật {story.updatedAt}</span>
                    {prog && (
                      <span className="text-[#245949] font-medium">
                        · Đã đọc Ch.{prog.chapterNumber}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
