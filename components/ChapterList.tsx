"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDownUp, Search } from "lucide-react";
import type { Chapter } from "@/lib/stories";
import { getStoryProgress } from "@/lib/storage";

interface ChapterListProps {
  slug: string;
  chapters: Chapter[];
}

export function ChapterList({ slug, chapters }: ChapterListProps) {
  const [newestFirst, setNewestFirst] = useState(true);
  const [search, setSearch] = useState("");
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

  const displayed = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = newestFirst ? [...chapters].reverse() : chapters;
    if (!q) return list;
    return list.filter(
      (ch) =>
        String(ch.number).includes(q) ||
        ch.title.toLowerCase().includes(q) ||
        `chương ${ch.number}`.includes(q),
    );
  }, [chapters, newestFirst, search]);

  return (
    <section aria-labelledby="chapter-list-heading" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="chapter-list-heading"
          className="font-sans text-base sm:text-lg font-bold text-[var(--text-main)]"
        >
          Danh sách chương ({chapters.length})
        </h2>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-52">
            <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm số chương..."
              aria-label="Tìm chương"
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded bg-[var(--bg-surface)] border border-[var(--border-warm)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setNewestFirst((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded border border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors shrink-0"
          >
            <ArrowDownUp className="w-3.5 h-3.5" />
            {newestFirst ? "Mới nhất" : "Cũ nhất"}
          </button>
        </div>
      </div>

      <div className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded divide-y divide-[var(--border-warm)]">
        {displayed.length === 0 ? (
          <p className="px-4 py-6 text-center text-xs text-[var(--text-muted)]">
            Không tìm thấy chương phù hợp với &ldquo;{search}&rdquo;.
          </p>
        ) : (
          displayed.map((ch) => {
            const isReading = currentChapter === ch.number;
            return (
              <Link
                key={ch.number}
                href={`/truyen/${slug}/${ch.number}`}
                className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-[var(--bg-paper)] transition-colors group"
              >
                <div className="min-w-0 flex items-center gap-2">
                  <span className="text-sm font-medium text-[var(--text-main)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                    Chương {ch.number}: {ch.title}
                  </span>
                  {isReading && (
                    <span className="shrink-0 px-1.5 py-0.5 rounded-sm text-[10px] font-semibold bg-[var(--accent)]/12 text-[var(--accent-text)]">
                      Đang đọc
                    </span>
                  )}
                </div>
                <span className="text-xs text-[var(--text-muted)] shrink-0">
                  {ch.updatedAt}
                </span>
              </Link>
            );
          })
        )}
      </div>
    </section>
  );
}
