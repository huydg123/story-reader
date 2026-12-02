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
    sync();
    window.addEventListener("goctruyen:storage", sync);
    return () => window.removeEventListener("goctruyen:storage", sync);
  }, [slug]);

  const displayed = newestFirst ? [...chapters].reverse() : chapters;

  return (
    <section aria-labelledby="chapter-list-heading" className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2
          id="chapter-list-heading"
          className="font-serif text-lg font-semibold text-[#1f1d1a]"
        >
          Danh sách chương ({chapters.length})
        </h2>

        <button
          type="button"
          onClick={() => setNewestFirst((prev) => !prev)}
          className="text-xs font-medium px-3 py-1.5 rounded-md bg-[#f2efe8] text-[#57524b] hover:text-[#1f1d1a] hover:bg-[#e8e3d9] transition-colors"
        >
          {newestFirst ? "Mới nhất trước ↓" : "Từ chương đầu ↑"}
        </button>
      </div>

      <div className="bg-white border border-[#e6e0d4] rounded-lg divide-y divide-[#e6e0d4]">
        {displayed.map((ch) => {
          const isReading = currentChapter === ch.number;
          return (
            <Link
              key={ch.number}
              href={`/truyen/${slug}/${ch.number}`}
              className="flex items-center justify-between gap-4 px-4 py-3.5 hover:bg-[#faf8f4] transition-colors group"
            >
              <div className="min-w-0 flex items-center gap-2.5">
                <span className="text-sm font-medium text-[#1f1d1a] group-hover:text-[#245949] transition-colors truncate">
                  Chương {ch.number}: {ch.title}
                </span>
                {isReading && (
                  <span className="shrink-0 px-2 py-0.5 rounded text-[11px] font-medium bg-[#245949]/10 text-[#245949]">
                    Đang đọc
                  </span>
                )}
              </div>
              <span className="text-xs text-[#6b655c] shrink-0">
                {ch.updatedAt}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
