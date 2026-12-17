"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Story } from "@/lib/stories";
import { BookCover } from "@/components/BookCover";

interface FeaturedComicProps {
  stories: Story[];
}

export function FeaturedComic({ stories }: FeaturedComicProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || stories.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % stories.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, stories.length]);

  if (stories.length === 0) return null;

  const current = stories[index];
  const latestChapter = current.chapters[current.chapters.length - 1];

  const prev = () =>
    setIndex((i) => (i - 1 + stories.length) % stories.length);
  const next = () => setIndex((i) => (i + 1) % stories.length);

  return (
    <section
      aria-label="Truyện đề cử"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded p-5 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {/* Compact Cover */}
        <Link
          href={`/truyen/${current.slug}`}
          className="shrink-0 mx-auto sm:mx-0 hover:opacity-95 transition-opacity"
        >
          <BookCover story={current} size="lg" />
        </Link>

        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2 py-0.5 rounded-sm bg-[var(--accent)]/12 text-[var(--accent-text)] font-semibold">
                  Đề cử
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-[var(--bg-subtle)] text-[var(--text-muted)] font-medium">
                  {current.genre}
                </span>
                <span className="px-2 py-0.5 rounded-sm bg-[var(--bg-subtle)] text-[var(--text-muted)] font-medium">
                  {current.origin}
                </span>
                <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {current.rating.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Truyện đề cử trước"
                  className="p-1 rounded border border-[var(--border-warm)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Truyện đề cử tiếp theo"
                  className="p-1 rounded border border-[var(--border-warm)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <Link href={`/truyen/${current.slug}`} className="group block mt-2.5">
              <h2 className="font-sans font-bold text-xl sm:text-2xl text-[var(--text-main)] group-hover:text-[var(--accent-text)] transition-colors line-clamp-1">
                {current.title}
              </h2>
            </Link>

            <p className="text-sm text-[var(--text-muted)] mt-1.5">
              Tác giả: <span className="text-[var(--text-main)] font-medium">{current.author}</span>
              {" · "}
              Mới nhất:{" "}
              <span className="text-[var(--text-main)] font-medium">
                Chương {latestChapter?.number ?? 1}
              </span>
              {" · "}
              {current.updatedAt}
            </p>

            <p className="text-sm sm:text-base text-[var(--text-muted)] line-clamp-3 mt-3 leading-relaxed">
              {current.synopsis}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-4 border-t border-[var(--border-warm)]">
            <div className="flex items-center gap-3">
              <Link
                href={`/truyen/${current.slug}/1`}
                className="inline-flex items-center gap-2 px-5 py-2 rounded bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Đọc ngay
              </Link>
              <Link
                href={`/truyen/${current.slug}`}
                className="px-4 py-2 rounded border border-[var(--border-warm)] text-sm font-medium text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
              >
                Chi tiết
              </Link>
            </div>

            {/* Pagination Indicators */}
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Chọn truyện đề cử">
              {stories.map((s, i) => (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Đề cử ${i + 1}: ${s.title}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index
                      ? "w-5 bg-[var(--accent)]"
                      : "w-1.5 bg-[var(--border-warm)] hover:bg-[var(--text-muted)]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
