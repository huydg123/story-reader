import { Suspense } from "react";
import { getAllStories } from "@/lib/stories";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HomeCatalog } from "@/components/HomeCatalog";

export default function HomePage() {
  const stories = getAllStories();

  return (
    <div className="min-h-full flex flex-col">
      <SiteHeader />
      <main className="flex-1 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
        <Suspense
          fallback={
            <p className="text-sm text-[var(--text-muted)]">Đang tải danh sách truyện...</p>
          }
        >
          <HomeCatalog stories={stories} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
