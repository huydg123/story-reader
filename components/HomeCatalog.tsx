"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  GENRES,
  ORIGINS,
  type Genre,
  type Origin,
  type Story,
} from "@/lib/stories";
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

const ORIGIN_BADGE: Record<Origin, string> = {
  "Trung Quốc":
    "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20",
  "Nhật Bản":
    "bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20",
  "Hàn Quốc":
    "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20",
};

interface HomeCatalogProps {
  stories: Story[];
}

export function HomeCatalog({ stories }: HomeCatalogProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlQuery = searchParams.get("q") ?? "";
  const urlGenre = searchParams.get("theloai") ?? "Tất cả";
  const urlStatus = searchParams.get("trangthai") ?? "tat-ca";

  const [query, setQuery] = useState(urlQuery);
  const [selectedGenre, setSelectedGenre] = useState<string>(urlGenre);
  const [selectedOrigin, setSelectedOrigin] = useState<Origin | "Tất cả">("Tất cả");
  const [onlyCompleted, setOnlyCompleted] = useState(urlStatus === "hoan-thanh");
  const [progressMap, setProgressMap] = useState<Record<string, ReadingProgress>>({});

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setQuery(urlQuery);
      setSelectedGenre(urlGenre);
      setOnlyCompleted(urlStatus === "hoan-thanh");
    });
    return () => cancelAnimationFrame(frame);
  }, [urlQuery, urlGenre, urlStatus]);

  useEffect(() => {
    const sync = () => setProgressMap(loadAllProgress());
    const frame = requestAnimationFrame(sync);
    window.addEventListener("goctruyen:storage", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("goctruyen:storage", sync);
    };
  }, []);

  const recentReads = useMemo(() => {
    return Object.values(progressMap)
      .sort((a, b) => b.lastReadAt - a.lastReadAt)
      .slice(0, 3)
      .map((prog) => {
        const story = stories.find((s) => s.slug === prog.slug);
        return story ? { story, progress: prog } : null;
      })
      .filter(
        (item): item is { story: Story; progress: ReadingProgress } =>
          item !== null
      );
  }, [progressMap, stories]);

  const featuredStories = useMemo(() => {
    return [...stories].sort((a, b) => b.votes - a.votes).slice(0, 4);
  }, [stories]);

  const topRanked = useMemo(() => {
    return [...stories].sort((a, b) => b.viewsCount - a.viewsCount).slice(0, 5);
  }, [stories]);

  const filteredStories = useMemo(() => {
    const q = normalizeVi(query);
    return stories.filter((story) => {
      if (selectedGenre !== "Tất cả" && story.genre !== (selectedGenre as Genre)) {
        return false;
      }
      if (selectedOrigin !== "Tất cả" && story.origin !== selectedOrigin) {
        return false;
      }
      if (onlyCompleted && story.status !== "Hoàn thành") {
        return false;
      }
      if (!q) return true;
      return (
        normalizeVi(story.title).includes(q) ||
        normalizeVi(story.author).includes(q) ||
        normalizeVi(story.genre).includes(q) ||
        normalizeVi(story.origin).includes(q)
      );
    });
  }, [stories, query, selectedGenre, selectedOrigin, onlyCompleted]);

  const resetFilters = () => {
    setQuery("");
    setSelectedGenre("Tất cả");
    setSelectedOrigin("Tất cả");
    setOnlyCompleted(false);
    router.push("/");
  };

  const isDefaultView =
    !query &&
    selectedGenre === "Tất cả" &&
    selectedOrigin === "Tất cả" &&
    !onlyCompleted;

  return (
    <div className="space-y-8">
      {/* Continue Reading Section */}
      {recentReads.length > 0 && (
        <section aria-labelledby="continue-reading-heading">
          <div className="flex items-center justify-between mb-3">
            <h2
              id="continue-reading-heading"
              className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
            >
              Đang đọc dở
            </h2>
            <Link
              href="/tu-sach"
              className="text-xs font-semibold text-[var(--accent-text)] hover:underline"
            >
              Xem tủ sách →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {recentReads.map(({ story, progress }) => (
              <Link
                key={story.slug}
                href={`/truyen/${story.slug}/${progress.chapterNumber}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-warm)] hover:border-[var(--accent-text)]/50 hover:shadow-sm transition-all group"
              >
                <BookCover story={story} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="font-sans font-bold text-sm text-[var(--text-main)] truncate group-hover:text-[var(--accent-text)] transition-colors">
                    {story.title}
                  </p>
                  <p className="text-xs text-[var(--accent-text)] font-semibold mt-1 truncate">
                    Đọc tiếp: Chương {progress.chapterNumber}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                    {progress.chapterTitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured / Recommended Strip (on default home view) */}
      {isDefaultView && (
        <section aria-labelledby="featured-heading">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="inline-block w-1.5 h-5 rounded-full bg-orange-500" />
              <h2
                id="featured-heading"
                className="font-sans font-bold text-base sm:text-lg text-[var(--text-main)]"
              >
                Truyện đề cử nổi bật
              </h2>
            </div>
            <Link
              href="/bang-xep-hang"
              className="text-xs font-semibold text-[var(--accent-text)] hover:underline"
            >
              Bảng xếp hạng →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {featuredStories.map((story) => (
              <Link
                key={story.slug}
                href={`/truyen/${story.slug}`}
                className="group flex flex-col p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-warm)] hover:-translate-y-0.5 hover:shadow-md hover:border-[var(--accent-text)]/40 transition-all duration-200"
              >
                <div className="flex justify-center mb-3 relative">
                  <BookCover story={story} size="md" />
                  <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-orange-500 text-white shadow-xs">
                    HOT
                  </span>
                </div>
                <h3 className="font-sans font-bold text-sm text-[var(--text-main)] line-clamp-2 leading-snug group-hover:text-[var(--accent-text)] transition-colors">
                  {story.title}
                </h3>
                <div className="mt-auto pt-2 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span>{story.genre}</span>
                  <span className="font-semibold text-amber-500">
                    ★ {story.rating.toFixed(1)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Main 2-column Layout: Catalog + Rankings Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Main Column */}
        <div className="lg:col-span-9 space-y-5">
          {/* Header & Filters */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-block w-1.5 h-6 rounded-full bg-[var(--accent)]" />
                <div>
                  <h1 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-main)]">
                    {onlyCompleted ? "Truyện đã hoàn thành" : "Mới cập nhật"}
                  </h1>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {(["Tất cả", ...ORIGINS] as const).map((origin) => {
                  const active = selectedOrigin === origin;
                  return (
                    <button
                      key={origin}
                      type="button"
                      onClick={() => setSelectedOrigin(origin)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        active
                          ? "bg-[var(--accent)] text-white"
                          : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {origin}
                    </button>
                  );
                })}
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
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm whitespace-nowrap transition-colors ${
                      active
                        ? "bg-[var(--accent)] text-white font-semibold"
                        : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] font-medium"
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>

            {(query ||
              selectedGenre !== "Tất cả" ||
              selectedOrigin !== "Tất cả" ||
              onlyCompleted) && (
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)] bg-[var(--bg-subtle)] px-3.5 py-2 rounded-lg">
                <span>
                  Đang lọc:{" "}
                  <strong className="text-[var(--text-main)]">
                    {filteredStories.length}
                  </strong>{" "}
                  truyện
                  {query ? ` · từ khóa "${query}"` : ""}
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[var(--accent-text)] font-semibold hover:underline"
                >
                  Xóa bộ lọc
                </button>
              </div>
            )}
          </div>

          {/* Story List */}
          {filteredStories.length === 0 ? (
            <div className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded-xl p-8 text-center">
              <p className="text-[var(--text-main)] font-semibold">
                Không tìm thấy truyện phù hợp.
              </p>
              <p className="text-sm text-[var(--text-muted)] mt-1">
                Thử đổi từ khóa hoặc chọn lại bộ lọc thể loại / quốc gia.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors"
              >
                Xem tất cả truyện
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
              {filteredStories.map((story) => {
                const prog = progressMap[story.slug];
                return (
                  <Link
                    key={story.slug}
                    href={`/truyen/${story.slug}`}
                    className="flex gap-4 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-warm)] hover:border-[var(--accent-text)]/40 hover:shadow-sm transition-all group"
                  >
                    <BookCover story={story} size="md" />

                    <div className="min-w-0 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-sans font-bold text-base sm:text-lg text-[var(--text-main)] leading-snug group-hover:text-[var(--accent-text)] transition-colors">
                          {story.title}
                        </h3>
                        <span className="shrink-0 text-xs font-bold text-amber-500">
                          ★ {story.rating.toFixed(1)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${ORIGIN_BADGE[story.origin]}`}
                        >
                          {story.origin}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          {story.author} · {story.genre}
                        </span>
                      </div>

                      <p className="text-sm text-[var(--text-muted)] line-clamp-2 mt-2 leading-relaxed">
                        {story.synopsis}
                      </p>

                      <div className="mt-auto pt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                            story.status === "Hoàn thành"
                              ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                              : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                          }`}
                        >
                          {story.status === "Hoàn thành" ? "FULL" : "Đang ra"}
                        </span>
                        <span>{story.chapters.length} chương</span>
                        <span>{story.views} lượt đọc</span>
                        <span>Dịch: {story.translator}</span>
                        {prog && (
                          <span className="text-[var(--accent-text)] font-semibold">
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

        {/* Right Sidebar: Rankings & Quick Genres */}
        <aside className="lg:col-span-3 space-y-5">
          {/* Rankings Box */}
          <section
            aria-labelledby="sidebar-ranking-heading"
            className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded-xl p-4 space-y-3"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-warm)] pb-2.5">
              <h2
                id="sidebar-ranking-heading"
                className="font-sans font-bold text-base text-[var(--text-main)]"
              >
                Bảng xếp hạng
              </h2>
              <Link
                href="/bang-xep-hang"
                className="text-xs font-semibold text-[var(--accent-text)] hover:underline"
              >
                Xem tất cả →
              </Link>
            </div>

            <ol className="divide-y divide-[var(--border-warm)]">
              {topRanked.map((story, idx) => (
                <li key={story.slug} className="py-2.5 first:pt-1 last:pb-1">
                  <Link
                    href={`/truyen/${story.slug}`}
                    className="flex items-start gap-3 group"
                  >
                    <span
                      className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        idx === 0
                          ? "bg-amber-500 text-white"
                          : idx === 1
                          ? "bg-slate-400 text-white"
                          : idx === 2
                          ? "bg-orange-600 text-white"
                          : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-sans font-semibold text-sm text-[var(--text-main)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                        {story.title}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        {story.origin} · {story.genre} · {story.views}
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
          </section>

          {/* Popular Genres Box */}
          <section
            aria-labelledby="sidebar-genres-heading"
            className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded-xl p-4 space-y-3"
          >
            <h2
              id="sidebar-genres-heading"
              className="font-sans font-bold text-base text-[var(--text-main)] border-b border-[var(--border-warm)] pb-2.5"
            >
              Thể loại phổ biến
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                    selectedGenre === genre
                      ? "bg-[var(--accent)] text-white font-semibold"
                      : "bg-[var(--bg-subtle)] text-[var(--text-main)] hover:bg-[var(--accent)]/15"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
