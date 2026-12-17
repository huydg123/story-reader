"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Star } from "lucide-react";
import { ORIGINS, type Genre, type Origin, type Story } from "@/lib/stories";
import { loadAllProgress, type ReadingProgress } from "@/lib/storage";
import { BookCover } from "@/components/BookCover";
import { FeaturedCarousel } from "@/components/FeaturedCarousel";
import { CategoryTags } from "@/components/CategoryTags";
import { ComicCard } from "@/components/ComicCard";
import { RankingList } from "@/components/RankingList";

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
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlQuery = searchParams.get("q") ?? "";
  const urlGenre = searchParams.get("theloai") ?? "Tất cả";
  const urlStatus = searchParams.get("trangthai") ?? "tat-ca";

  const [query, setQuery] = useState(urlQuery);
  const [selectedGenre, setSelectedGenre] = useState<string>(urlGenre);
  const [selectedOrigin, setSelectedOrigin] = useState<Origin | "Tất cả">(
    "Tất cả",
  );
  const [onlyCompleted, setOnlyCompleted] = useState(
    urlStatus === "hoan-thanh",
  );
  const [progressMap, setProgressMap] = useState<
    Record<string, ReadingProgress>
  >({});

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
          item !== null,
      );
  }, [progressMap, stories]);

  const featuredStories = useMemo(() => {
    return [...stories].sort((a, b) => b.votes - a.votes).slice(0, 10);
  }, [stories]);

  const popularStories = useMemo(() => {
    return [...stories].sort((a, b) => b.rating - a.rating).slice(0, 4);
  }, [stories]);

  const filteredStories = useMemo(() => {
    const q = normalizeVi(query);
    return stories.filter((story) => {
      if (
        selectedGenre !== "Tất cả" &&
        story.genre !== (selectedGenre as Genre)
      ) {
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
    <div className="space-y-6">
      {/* Swipeable Featured Carousel */}
      {isDefaultView && <FeaturedCarousel stories={featuredStories} />}

      {/* Popular Categories */}
      <section aria-label="Thể loại phổ biến" className="space-y-2">
        <CategoryTags selected={selectedGenre} onSelect={setSelectedGenre} />
      </section>

      {/* Main Content + Right Ranking Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left Main Content */}
        <div className="lg:col-span-9 space-y-9">
          {/* Continue Reading (if any) */}
          {recentReads.length > 0 && (
            <section
              aria-labelledby="continue-reading-heading"
              className="space-y-3.5"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="continue-reading-heading"
                  className="font-sans font-bold text-lg sm:text-xl text-[var(--text-main)]"
                >
                  Đang đọc
                </h2>
                <Link
                  href="/tu-sach"
                  className="text-sm font-medium text-[var(--accent-text)] hover:underline"
                >
                  Xem tủ sách →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {recentReads.map(({ story, progress }) => (
                  <Link
                    key={story.slug}
                    href={`/truyen/${story.slug}/${progress.chapterNumber}`}
                    className="flex items-center gap-3.5 p-3 rounded bg-[var(--bg-surface)] border border-[var(--border-warm)] hover:border-[var(--accent)]/50 transition-colors group"
                  >
                    <BookCover story={story} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="font-sans font-semibold text-base text-[var(--text-main)] truncate group-hover:text-[var(--accent-text)] transition-colors">
                        {story.title}
                      </p>
                      <p className="text-sm text-[var(--accent-text)] font-medium mt-1 truncate">
                        Chương {progress.chapterNumber}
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

          {/* Recently Updated (Primary 5-col Desktop / 3-col Tablet / 2-col Mobile Grid) */}
          <section
            id="moi-cap-nhat"
            aria-labelledby="recently-updated-heading"
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-warm)] pb-3">
              <h1
                id="recently-updated-heading"
                className="font-sans font-bold text-xl sm:text-2xl text-[var(--text-main)]"
              >
                {onlyCompleted ? "Truyện đã hoàn thành" : "Mới cập nhật"}
              </h1>

              <div className="flex items-center gap-1.5">
                {(["Tất cả", ...ORIGINS] as const).map((origin) => {
                  const active = selectedOrigin === origin;
                  return (
                    <button
                      key={origin}
                      type="button"
                      onClick={() => setSelectedOrigin(origin)}
                      className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                        active
                          ? "bg-[var(--text-main)] text-[var(--bg-surface)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      {origin}
                    </button>
                  );
                })}
              </div>
            </div>

            {(query ||
              selectedGenre !== "Tất cả" ||
              selectedOrigin !== "Tất cả" ||
              onlyCompleted) && (
              <div className="flex items-center justify-between text-xs text-[var(--text-muted)] bg-[var(--bg-surface)] border border-[var(--border-warm)] px-3.5 py-2 rounded">
                <span>
                  Tìm thấy{" "}
                  <strong className="text-[var(--text-main)]">
                    {filteredStories.length}
                  </strong>{" "}
                  truyện
                  {query ? ` cho "${query}"` : ""}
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

            {filteredStories.length === 0 ? (
              <div className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded p-10 text-center">
                <p className="text-sm font-semibold text-[var(--text-main)]">
                  Không tìm thấy truyện phù hợp.
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-1">
                  Thử đổi từ khóa hoặc chọn lại thể loại khác.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 px-4 py-1.5 rounded text-xs font-medium bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)] transition-colors"
                >
                  Xem tất cả truyện
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-x-5 gap-y-7">
                {filteredStories.map((story) => (
                  <ComicCard
                    key={story.slug}
                    story={story}
                    progress={progressMap[story.slug]}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Popular Comics (Horizontal Cards) */}
          {isDefaultView && (
            <section
              aria-labelledby="popular-comics-heading"
              className="space-y-5 pt-2"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-warm)] pb-3">
                <h2
                  id="popular-comics-heading"
                  className="font-sans font-bold text-xl sm:text-2xl text-[var(--text-main)]"
                >
                  Truyện phổ biến
                </h2>
                <Link
                  href="/bang-xep-hang"
                  className="text-sm font-medium text-[var(--accent-text)] hover:underline"
                >
                  Xem tất cả →
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {popularStories.map((story) => (
                  <Link
                    key={story.slug}
                    href={`/truyen/${story.slug}`}
                    className="flex gap-4 p-4 rounded bg-[var(--bg-surface)] border border-[var(--border-warm)] hover:border-[var(--accent)]/50 transition-colors group"
                  >
                    <BookCover story={story} size="sm" />
                    <div className="min-w-0 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-sans font-semibold text-base text-[var(--text-main)] group-hover:text-[var(--accent-text)] transition-colors line-clamp-1">
                          {story.title}
                        </h3>
                        <span className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-amber-600 dark:text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          {story.rating.toFixed(1)}
                        </span>
                      </div>

                      <p className="text-xs text-[var(--text-muted)] mt-1">
                        {story.genre} · {story.origin} · {story.chapters.length}{" "}
                        chương
                      </p>

                      <p className="text-sm text-[var(--text-muted)] line-clamp-2 mt-2 leading-relaxed">
                        {story.synopsis}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Ranking Sidebar */}
        <aside className="lg:col-span-3 lg:sticky lg:top-20">
          <RankingList stories={stories} />
        </aside>
      </div>
    </div>
  );
}
