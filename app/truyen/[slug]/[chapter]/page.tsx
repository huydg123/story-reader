import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllStories,
  getChapterByNumber,
  getStoryBySlug,
} from "@/lib/stories";
import { ChapterReader } from "@/components/ChapterReader";

export function generateStaticParams() {
  return getAllStories().flatMap((story) =>
    story.chapters.map((chapter) => ({
      slug: story.slug,
      chapter: String(chapter.number),
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>;
}): Promise<Metadata> {
  const { slug, chapter: chapterParam } = await params;
  const story = getStoryBySlug(slug);
  const chapterNum = Number(chapterParam);
  const chapter = story ? getChapterByNumber(story, chapterNum) : undefined;

  if (!story || !chapter) {
    return { title: "Không tìm thấy chương — Ổ của Bờ" };
  }

  return {
    title: `Chương ${chapter.number}: ${chapter.title} — ${story.title}`,
    description: chapter.content[0]?.slice(0, 150),
  };
}

async function ChapterContent({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>;
}) {
  const { slug, chapter: chapterParam } = await params;
  const story = getStoryBySlug(slug);
  const chapterNum = Number(chapterParam);

  if (!story || Number.isNaN(chapterNum)) {
    notFound();
  }

  const chapterIndex = story.chapters.findIndex((c) => c.number === chapterNum);
  if (chapterIndex === -1) {
    notFound();
  }

  const chapter = story.chapters[chapterIndex];
  const prevChapter =
    chapterIndex > 0 ? story.chapters[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < story.chapters.length - 1
      ? story.chapters[chapterIndex + 1]
      : null;

  return (
    <ChapterReader
      story={story}
      chapter={chapter}
      prevChapter={prevChapter}
      nextChapter={nextChapter}
    />
  );
}

export default function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string; chapter: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-[var(--text-muted)]">
          Đang tải nội dung chương...
        </div>
      }
    >
      <ChapterContent params={params} />
    </Suspense>
  );
}
