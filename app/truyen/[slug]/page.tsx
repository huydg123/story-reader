import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllStories, getStoryBySlug } from "@/lib/stories";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookCover } from "@/components/BookCover";
import { StoryActions } from "@/components/StoryActions";
import { ChapterList } from "@/components/ChapterList";
import { CommentsSection } from "@/components/CommentsSection";

export function generateStaticParams() {
  return getAllStories().map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) {
    return { title: "Không tìm thấy truyện — Ổ của Bờ" };
  }
  return {
    title: `${story.title} — ${story.author} | Ổ của Bờ`,
    description: story.synopsis,
  };
}

async function StoryDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  const firstChapter = story.chapters[0]?.number ?? 1;
  const latestChapter =
    story.chapters[story.chapters.length - 1]?.number ?? firstChapter;

  return (
    <main className="flex-1 w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Đường dẫn"
        className="text-xs text-[var(--text-muted)] flex items-center gap-2"
      >
        <Link
          href="/"
          className="hover:text-[var(--text-main)] transition-colors"
        >
          Trang chủ
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/?theloai=${encodeURIComponent(story.genre)}`}
          className="hover:text-[var(--text-main)] transition-colors"
        >
          {story.genre}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--text-main)] font-medium truncate">
          {story.title}
        </span>
      </nav>

      {/* Book Header */}
      <section className="bg-[var(--bg-surface)] border border-[var(--border-warm)] rounded-lg p-5 sm:p-7 flex flex-col sm:flex-row gap-6">
        <div className="mx-auto sm:mx-0">
          <BookCover story={story} size="lg" />
        </div>

        <div className="flex-1 min-w-0 space-y-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-block px-2.5 py-0.5 rounded text-xs font-medium ${
                  story.status === "Hoàn thành"
                    ? "bg-[var(--accent)]/12 text-[var(--accent)]"
                    : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                }`}
              >
                {story.status}
              </span>
              <span className="inline-block px-2.5 py-0.5 rounded text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-main)]">
                {story.origin}
              </span>
              <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                ★ {story.rating.toFixed(1)} (
                {story.votes.toLocaleString("vi-VN")} đề cử)
              </span>
            </div>

            <h1 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-main)] mt-2 leading-tight">
              {story.title}
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Tác giả:{" "}
              <span className="text-[var(--text-main)] font-medium">
                {story.author}
              </span>{" "}
              · Nhóm dịch:{" "}
              <span className="text-[var(--text-main)] font-medium">
                {story.translator}
              </span>{" "}
              · Thể loại:{" "}
              <span className="text-[var(--text-main)] font-medium">
                {story.genre}
              </span>
            </p>
          </div>

          <p className="text-sm sm:text-base text-[var(--text-main)]/85 leading-relaxed">
            {story.synopsis}
          </p>

          <div className="text-xs text-[var(--text-muted)] flex flex-wrap gap-x-4 gap-y-1">
            <span>{story.chapters.length} chương</span>
            <span>{story.views} lượt đọc</span>
            <span>Cập nhật {story.updatedAt}</span>
          </div>

          <StoryActions
            slug={story.slug}
            firstChapter={firstChapter}
            latestChapter={latestChapter}
          />
        </div>
      </section>

      {/* Chapter List */}
      <ChapterList slug={story.slug} chapters={story.chapters} />

      {/* Comments */}
      <CommentsSection slug={story.slug} />
    </main>
  );
}

export default function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-full flex flex-col">
      <SiteHeader />
      <Suspense
        fallback={
          <main className="flex-1 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-8 text-sm text-[var(--text-muted)]">
            Đang tải thông tin truyện...
          </main>
        }
      >
        <StoryDetailContent params={params} />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
