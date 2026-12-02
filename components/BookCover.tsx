import type { Story } from "@/lib/stories";

interface BookCoverProps {
  story: Story;
  size?: "sm" | "md" | "lg" | "fill";
}

export function BookCover({ story, size = "md" }: BookCoverProps) {
  const sizeClasses = {
    sm: "w-20 h-28",
    md: "w-32 h-48 sm:w-36 sm:h-52",
    lg: "w-44 h-64 sm:w-52 sm:h-76",
    fill: "w-full aspect-[2/3]",
  }[size];

  const originCode =
    story.origin === "Trung Quốc"
      ? "TQ"
      : story.origin === "Nhật Bản"
      ? "JP"
      : "KR";

  return (
    <div
      className={`${sizeClasses} relative shrink-0 border border-black/15 dark:border-white/15 shadow-sm select-none overflow-hidden`}
      style={{ backgroundColor: story.coverTone.bg }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={story.coverImage}
        alt={`Bìa truyện ${story.title}`}
        draggable={false}
        className="w-full h-full object-cover pointer-events-none"
        loading="lazy"
      />

      {/* Subtle book spine shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/25 via-black/5 to-transparent pointer-events-none"
      />

      {/* Origin tag on medium/large covers */}
      {size !== "sm" && size !== "fill" && (
        <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-black/65 text-white text-[10px] font-bold tracking-wider">
          {originCode}
        </span>
      )}
    </div>
  );
}
