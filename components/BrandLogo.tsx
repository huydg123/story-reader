import Link from "next/link";

interface BrandLogoProps {
  showAvatar?: boolean;
  size?: "sm" | "md";
}

export function BrandLogo({ showAvatar = true, size = "md" }: BrandLogoProps) {
  const isSm = size === "sm";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 shrink-0 select-none"
      aria-label="Ổ của Bờ — Trang chủ"
    >
      {showAvatar && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src="/logo.jpg"
          alt="Logo Ổ của Bờ"
          className={`${
            isSm ? "w-8 h-8" : "w-11 h-11"
          } rounded-full object-cover bg-white border border-[var(--border-warm)] group-hover:scale-105 transition-transform duration-200 shrink-0`}
        />
      )}

      <span className="inline-flex flex-col leading-none">
        <span
          style={{ fontFamily: "var(--font-display), var(--font-sans)" }}
          className={`tracking-normal leading-none ${
            isSm ? "text-xl" : "text-[26px] sm:text-[30px]"
          }`}
        >
          <span className="text-[var(--text-main)]">Ổ của </span>
          <span className="text-[var(--accent)]">Bờ</span>
        </span>
        {!isSm && (
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--text-muted)] mt-0.5 pl-0.5">
            góc đọc truyện
          </span>
        )}
      </span>
    </Link>
  );
}
