"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Chapter } from "@/lib/stories";
import { getStoryProgress } from "@/lib/storage";

interface ChapterListProps {
  slug: string;
  chapters: Chapter[];
}

export function ChapterList({ slug, chapters }: ChapterListProps) {
  const [newestFirst, setNewestFirst] = useState(false);
  const [currentChapter, setCurrentChapter] = useState<number | null>(null);

  useEffect(() => {
    const sync = () => {
      const prog = getStoryProgress(slug);
      setCurrentChapter(prog ? prog.chapterNumber : null);
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("goctruyen:storage", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("goctruyen:storage", sync);
    };
  }, [slug]);

  const displayed = newestFirst ? [...chapters].reverse() : chapters;

  return (
    <section aria-labelledby="chapter-list-heading" className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2
          id="chapter-list-heading"
          className="font-sans text-lg font-bold text-[var(--text-main)]"
        >
          Danh sách chương ({chapters.length})
        </h2>

        <button
          type="button"
          onClick={() => setNewestFirst((prev) => !prev)}
          className="text-xs font-medium px-3 py-1.5 rounded-md bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
        >
          {newestFirst ? "Mới nhất trước ↓" : "Từ chương đầu ↑"}
        </button>
      </div>

      <div className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded-lg divide-y divide-[var(--border-warm)]">
        {displayed.map((ch) => {
          const isReading = currentChapter === ch.number;
          return (
            <Link
              key={ch.number}
              href={`/truyen/${slug}/${ch.number}`}
              className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-[var(--bg-paper)] transition-colors group"
            >
              <div className="min-w-0 flex items-center gap-2.5">
                <span className="text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent)] transition-colors truncate">
                  Chương {ch.number}: {ch.title}
                </span>
                {isReading && (
                  <span className="shrink-0 px-2 py-0.5 rounded text-[11px] font-medium bg-[var(--accent)]/12 text-[var(--accent)]">
                    Đang đọc
                  </span>
                )}
              </div>
              <span className="text-xs text-[var(--text-muted)] shrink-0">
                {ch.updatedAt}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
