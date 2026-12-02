"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getStoryProgress,
  loadBookmarks,
  toggleBookmark,
  type ReadingProgress,
} from "@/lib/storage";

interface StoryActionsProps {
  slug: string;
  firstChapter: number;
}

export function StoryActions({ slug, firstChapter }: StoryActionsProps) {
  const [progress, setProgress] = useState<ReadingProgress | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const sync = () => {
      setProgress(getStoryProgress(slug));
      setSaved(loadBookmarks().includes(slug));
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("goctruyen:storage", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("goctruyen:storage", sync);
    };
  }, [slug]);

  const targetChapter = progress ? progress.chapterNumber : firstChapter;

  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <Link
        href={`/truyen/${slug}/${targetChapter}`}
        className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-[var(--accent)] text-white text-sm font-medium hover:bg-[var(--accent-hover)] transition-colors"
      >
        {progress ? `Đọc tiếp Chương ${progress.chapterNumber}` : "Đọc từ đầu"}
      </Link>

      <button
        type="button"
        onClick={() => setSaved(toggleBookmark(slug))}
        aria-pressed={saved}
        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium border transition-colors ${
          saved
            ? "bg-[var(--accent)]/12 border-[var(--accent)]/40 text-[var(--accent)]"
            : "bg-[var(--bg-paper)] border-[var(--border-warm)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)]"
        }`}
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill={saved ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
        </svg>
        {saved ? "Đã lưu vào tủ" : "Lưu vào tủ"}
      </button>
    </div>
  );
}
