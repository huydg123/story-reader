"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, BookOpen, Zap } from "lucide-react";
import {
  getStoryProgress,
  loadBookmarks,
  toggleBookmark,
  type ReadingProgress,
} from "@/lib/storage";

interface StoryActionsProps {
  slug: string;
  firstChapter: number;
  latestChapter?: number;
}

export function StoryActions({
  slug,
  firstChapter,
  latestChapter,
}: StoryActionsProps) {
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
  const lastChap = latestChapter ?? firstChapter;

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <Link
        href={`/truyen/${slug}/${targetChapter}`}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-sm font-medium transition-colors"
      >
        <BookOpen className="w-4 h-4" />
        {progress ? `Đọc tiếp Ch.${progress.chapterNumber}` : "Đọc từ đầu"}
      </Link>

      <Link
        href={`/truyen/${slug}/${lastChap}`}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[var(--border-warm)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)] text-sm font-medium transition-colors"
      >
        <Zap className="w-4 h-4 text-[var(--accent-text)]" />
        Đọc mới nhất (Ch.{lastChap})
      </Link>

      <button
        type="button"
        onClick={() => setSaved(toggleBookmark(slug))}
        aria-pressed={saved}
        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded text-sm font-medium border transition-colors ${
          saved
            ? "bg-[var(--accent)]/10 border-[var(--accent)]/40 text-[var(--accent-text)]"
            : "bg-[var(--bg-paper)] border-[var(--border-warm)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)]"
        }`}
      >
        <Bookmark className={`w-4 h-4 ${saved ? "fill-current" : ""}`} />
        {saved ? "Đang theo dõi" : "Theo dõi"}
      </button>
    </div>
  );
}
