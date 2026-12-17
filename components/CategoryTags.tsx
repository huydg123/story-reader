"use client";

import { GENRES } from "@/lib/stories";

interface CategoryTagsProps {
  selected: string;
  onSelect: (genre: string) => void;
}

export function CategoryTags({ selected, onSelect }: CategoryTagsProps) {
  return (
    <div
      role="tablist"
      aria-label="Thể loại phổ biến"
      className="flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {(["Tất cả", ...GENRES] as const).map((genre) => {
        const active = selected === genre;
        return (
          <button
            key={genre}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onSelect(genre)}
            className={`px-3.5 py-1.5 rounded text-sm font-medium whitespace-nowrap border transition-colors ${
              active
                ? "bg-[var(--accent)] border-[var(--accent)] text-white"
                : "bg-[var(--bg-surface)] border-[var(--border-warm)] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--text-muted)]"
            }`}
          >
            {genre}
          </button>
        );
      })}
    </div>
  );
}
