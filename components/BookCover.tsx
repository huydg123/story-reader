import type { Story } from "@/lib/stories";

interface BookCoverProps {
  story: Story;
  size?: "sm" | "md" | "lg";
}

export function BookCover({ story, size = "md" }: BookCoverProps) {
  const sizeClasses = {
    sm: "w-16 h-24 p-2",
    md: "w-24 h-36 sm:w-28 sm:h-40 p-3",
    lg: "w-36 h-52 sm:w-44 sm:h-64 p-4",
  }[size];

  const titleClasses = {
    sm: "text-[10px] leading-tight line-clamp-3",
    md: "text-xs sm:text-sm leading-snug line-clamp-3",
    lg: "text-base sm:text-lg leading-snug line-clamp-4",
  }[size];

  const authorClasses = {
    sm: "text-[8px] truncate",
    md: "text-[10px] truncate",
    lg: "text-xs truncate",
  }[size];

  return (
    <div
      className={`${sizeClasses} relative shrink-0 rounded-r-md rounded-l-[2px] border border-black/10 shadow-xs flex flex-col justify-between select-none overflow-hidden`}
      style={{
        backgroundColor: story.coverTone.bg,
        color: story.coverTone.text,
      }}
    >
      {/* Subtle book spine crease */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/15 via-black/5 to-transparent"
      />
      {/* Top accent bar */}
      <div
        aria-hidden="true"
        className="w-6 h-0.5 rounded-full ml-1.5 opacity-80"
        style={{ backgroundColor: story.coverTone.accent }}
      />

      <div className="pl-1.5 my-auto">
        <p className={`font-serif font-semibold ${titleClasses}`}>
          {story.title}
        </p>
      </div>

      <p className={`pl-1.5 opacity-75 font-medium ${authorClasses}`}>
        {story.author}
      </p>
    </div>
  );
}
