import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllStories, getStoryBySlug } from "@/lib/stories";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookCover } from "@/components/BookCover";
import { StoryActions } from "@/components/StoryActions";
import { ChapterList } from "@/components/ChapterList";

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
    return { title: "Không tìm thấy truyện — Góc Truyện" };
  }
  return {
    title: `${story.title} — ${story.author} | Góc Truyện`,
    description: story.synopsis,
  };
}

export default async function StoryDetailPage({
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

  return (
    <div className="min-h-full flex flex-col">
      <SiteHeader />

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Đường dẫn" className="text-xs text-[#6b655c] flex items-center gap-2">
          <Link href="/" className="hover:text-[#1f1d1a] transition-colors">
            Trang chủ
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#1f1d1a] font-medium truncate">
            {story.title}
          </span>
        </nav>

        {/* Book Header */}
        <section className="bg-white border border-[#e6e0d4] rounded-lg p-5 sm:p-7 flex flex-col sm:flex-row gap-6">
          <div className="mx-auto sm:mx-0">
            <BookCover story={story} size="lg" />
          </div>

          <div className="flex-1 min-w-0 space-y-3">
            <div>
              <span
                className={`inline-block px-2.5 py-0.5 rounded text-xs font-medium ${
                  story.status === "Hoàn thành"
                    ? "bg-[#245949]/10 text-[#245949]"
                    : "bg-[#f2efe8] text-[#57524b]"
                }`}
              >
                {story.status}
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1f1d1a] mt-2 leading-tight">
                {story.title}
              </h1>
              <p className="text-sm text-[#6b655c] mt-1">
                Tác giả: <span className="text-[#1f1d1a] font-medium">{story.author}</span> · Thể loại:{" "}
                <span className="text-[#1f1d1a] font-medium">{story.genre}</span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#3b3731] leading-relaxed">
              {story.synopsis}
            </p>

            <div className="text-xs text-[#6b655c] flex flex-wrap gap-x-4 gap-y-1">
              <span>{story.chapters.length} chương</span>
              <span>{story.views} lượt đọc</span>
              <span>Cập nhật {story.updatedAt}</span>
            </div>

            <StoryActions slug={story.slug} firstChapter={firstChapter} />
          </div>
        </section>

        {/* Chapter List */}
        <ChapterList slug={story.slug} chapters={story.chapters} />
      </main>

      <SiteFooter />
    </div>
  );
}
