"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { getAllStories, ORIGINS, type Origin } from "@/lib/stories";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookCover } from "@/components/BookCover";

type RankTab = "views" | "votes" | "rating";

export default function RankingsPage() {
  const stories = getAllStories();
  const [tab, setTab] = useState<RankTab>("views");
  const [originFilter, setOriginFilter] = useState<Origin | "Tất cả">("Tất cả");

  const rankedStories = useMemo(() => {
    const filtered =
      originFilter === "Tất cả"
        ? stories
        : stories.filter((s) => s.origin === originFilter);

    return [...filtered].sort((a, b) => {
      if (tab === "views") return b.viewsCount - a.viewsCount;
      if (tab === "votes") return b.votes - a.votes;
      return b.rating - a.rating;
    });
  }, [stories, tab, originFilter]);

  return (
    <div className="min-h-full flex flex-col">
      <SiteHeader />

      <main className="flex-1 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-sans text-2xl font-bold tracking-tight text-[var(--text-main)]">
              Bảng xếp hạng truyện
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Xếp hạng các bộ truyện dịch được đọc và đề cử nhiều nhất.
            </p>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(["Tất cả", ...ORIGINS] as const).map((origin) => (
              <button
                key={origin}
                type="button"
                onClick={() => setOriginFilter(origin)}
                className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                  originFilter === origin
                    ? "bg-[var(--accent)] text-white"
                    : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {origin}
              </button>
            ))}
          </div>
        </div>

        {/* Ranking Criteria Tabs */}
        <div
          role="tablist"
          aria-label="Tiêu chí xếp hạng"
          className="flex items-center gap-2 border-b border-[var(--border-warm)] pb-3"
        >
          {(
            [
              { id: "views", label: "Đọc nhiều nhất" },
              { id: "votes", label: "Đề cử cao" },
              { id: "rating", label: "Đánh giá tốt" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={tab === item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors ${
                tab === item.id
                  ? "bg-[var(--accent)] text-white"
                  : "bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Ranked List */}
        <ol className="space-y-3">
          {rankedStories.map((story, idx) => (
            <li key={story.slug}>
              <Link
                href={`/truyen/${story.slug}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-warm)] hover:border-[var(--accent-text)]/50 hover:shadow-sm transition-all group"
              >
                <div
                  className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg font-sans font-bold text-base sm:text-lg flex items-center justify-center shrink-0 ${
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
                </div>

                <BookCover story={story} size="sm" />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-sans font-bold text-base sm:text-lg text-[var(--text-main)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                      {story.title}
                    </h2>
                    <span className="shrink-0 text-xs font-bold text-[var(--accent-text)]">
                      {tab === "views" && `${story.views} lượt đọc`}
                      {tab === "votes" &&
                        `${story.votes.toLocaleString("vi-VN")} đề cử`}
                      {tab === "rating" && `★ ${story.rating.toFixed(1)} / 5.0`}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {story.author} · {story.origin} · {story.genre} ·{" "}
                    {story.status}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] line-clamp-1 mt-1.5">
                    {story.synopsis}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </main>

      <SiteFooter />
    </div>
  );
}
