"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Eye, Star } from "lucide-react";
import type { Story } from "@/lib/stories";

type Period = "daily" | "weekly" | "monthly";

interface RankingListProps {
  stories: Story[];
}

export function RankingList({ stories }: RankingListProps) {
  const [period, setPeriod] = useState<Period>("daily");

  const ranked = useMemo(() => {
    const copy = [...stories];
    if (period === "daily") {
      return copy.sort((a, b) => b.viewsCount - a.viewsCount).slice(0, 7);
    }
    if (period === "weekly") {
      return copy.sort((a, b) => b.votes - a.votes).slice(0, 7);
    }
    return copy
      .sort((a, b) => b.rating * b.viewsCount - a.rating * a.viewsCount)
      .slice(0, 7);
  }, [stories, period]);

  return (
    <section
      aria-labelledby="ranking-sidebar-heading"
      className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded p-5"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-warm)]">
        <h2
          id="ranking-sidebar-heading"
          className="font-sans font-bold text-base text-[var(--text-main)]"
        >
          Bảng xếp hạng
        </h2>
        <Link
          href="/bang-xep-hang"
          className="text-xs sm:text-sm font-medium text-[var(--accent-text)] hover:underline"
        >
          Xem thêm
        </Link>
      </div>

      {/* Daily / Weekly / Monthly Tabs */}
      <div
        role="tablist"
        aria-label="Kỳ xếp hạng"
        className="grid grid-cols-3 gap-1 my-3.5 p-1 rounded bg-[var(--bg-subtle)] text-sm"
      >
        {(
          [
            { id: "daily", label: "Ngày" },
            { id: "weekly", label: "Tuần" },
            { id: "monthly", label: "Tháng" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={period === tab.id}
            type="button"
            onClick={() => setPeriod(tab.id)}
            className={`py-1.5 rounded-sm font-medium transition-colors ${
              period === tab.id
                ? "bg-[var(--bg-surface)] text-[var(--text-main)] shadow-2xs"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <ol className="divide-y divide-[var(--border-warm)]">
        {ranked.map((story, idx) => (
          <li key={story.slug} className="py-3 first:pt-1 last:pb-0">
            <Link
              href={`/truyen/${story.slug}`}
              className="flex items-center gap-3 group"
            >
              <span
                className={`w-6 text-center font-sans font-bold text-base tabular-nums shrink-0 ${
                  idx === 0
                    ? "text-[var(--accent-text)]"
                    : idx === 1
                      ? "text-amber-600 dark:text-amber-400"
                      : idx === 2
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-[var(--text-muted)]"
                }`}
              >
                {idx + 1}
              </span>

              {/* Small Thumbnail */}
              <div
                className="w-12 h-16 shrink-0 overflow-hidden rounded-sm border border-black/10 dark:border-white/10"
                style={{ backgroundColor: story.coverTone.bg }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={story.coverImage}
                  alt={story.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-sans font-semibold text-sm sm:text-[15px] text-[var(--text-main)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                  {story.title}
                </p>
                <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">
                  {story.genre} · Ch.{story.chapters.length}
                </p>
                <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] mt-1">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    {story.views}
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {story.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
