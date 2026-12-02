import type { Story } from "@/lib/stories";

interface BookCoverProps {
  story: Story;
  size?: "sm" | "md" | "lg";
}

export function BookCover({ story, size = "md" }: BookCoverProps) {
  const sizeClasses = {
    sm: "w-16 h-24",
    md: "w-24 h-36 sm:w-28 sm:h-40",
    lg: "w-36 h-52 sm:w-44 sm:h-64",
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
        className="w-full h-full object-cover"
        loading="lazy"
      />

      {/* Subtle book spine shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/25 via-black/5 to-transparent pointer-events-none"
      />

      {/* Origin tag on medium/large covers */}
      {size !== "sm" && (
        <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-black/65 text-white text-[9px] font-bold tracking-wider">
          {originCode}
        </span>
      )}
    </div>
  );
}
