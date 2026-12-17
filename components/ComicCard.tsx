import Link from "next/link";
import { Clock, Eye } from "lucide-react";
import type { Story } from "@/lib/stories";
import type { ReadingProgress } from "@/lib/storage";
import { BookCover } from "@/components/BookCover";

interface ComicCardProps {
  story: Story;
  progress?: ReadingProgress;
}

export function ComicCard({ story, progress }: ComicCardProps) {
  const latestChapter = story.chapters[story.chapters.length - 1];

  return (
    <article className="group flex flex-col">
      <Link
        href={`/truyen/${story.slug}`}
        className="relative block overflow-hidden rounded-sm bg-[var(--bg-subtle)]"
      >
        <div className="transition-transform duration-200 group-hover:scale-[1.02]">
          <BookCover story={story} size="fill" />
        </div>

        {/* Status badge */}
        <span
          className={`absolute top-2 left-2 px-2 py-0.5 rounded-sm text-[11px] font-semibold leading-none ${
            story.status === "Hoàn thành"
              ? "bg-emerald-700/90 text-white"
              : "bg-black/75 text-white"
          }`}
        >
          {story.status === "Hoàn thành" ? "Hoàn thành" : "Đang ra"}
        </span>

        {/* Views overlay */}
        <div className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-end text-white text-xs font-medium">
          <span className="inline-flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {story.views}
          </span>
        </div>
      </Link>

      <div className="pt-2.5 flex flex-col flex-1">
        <Link href={`/truyen/${story.slug}`}>
          <h3 className="font-sans font-semibold text-[15px] sm:text-base text-[var(--text-main)] leading-snug line-clamp-2 group-hover:text-[var(--accent-text)] transition-colors">
            {story.title}
          </h3>
        </Link>

        <div className="mt-auto pt-1.5 flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <Link
            href={`/truyen/${story.slug}/${latestChapter?.number ?? 1}`}
            className="font-medium text-[var(--text-main)]/80 hover:text-[var(--accent-text)] truncate"
          >
            {progress
              ? `Đọc tiếp Ch.${progress.chapterNumber}`
              : `Chương ${latestChapter?.number ?? 1}`}
          </Link>
          <span className="inline-flex items-center gap-0.5 shrink-0">
            <Clock className="w-3 h-3" />
            {story.updatedAt}
          </span>
        </div>
      </div>
    </article>
  );
}
