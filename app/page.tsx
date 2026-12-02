import { getAllStories } from "@/lib/stories";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HomeCatalog } from "@/components/HomeCatalog";

export default function HomePage() {
  const stories = getAllStories();

  return (
    <div className="min-h-full flex flex-col">
      <SiteHeader />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <HomeCatalog stories={stories} />
      </main>
      <SiteFooter />
    </div>
  );
}
