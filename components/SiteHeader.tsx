"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-b border-[#e6e0d4] bg-[#faf8f4]/95 sticky top-0 z-30 backdrop-blur-xs">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[#1f1d1a] hover:opacity-80 transition-opacity"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-md bg-[#245949] text-[#faf8f4] flex items-center justify-center shrink-0"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
            </svg>
          </span>
          <span className="font-serif font-semibold text-lg tracking-tight">
            Góc Truyện
          </span>
        </Link>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              pathname === "/"
                ? "bg-[#245949]/10 text-[#245949]"
                : "text-[#57524b] hover:text-[#1f1d1a] hover:bg-[#f2efe8]"
            }`}
          >
            Trang chủ
          </Link>
          <Link
            href="/tu-sach"
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              pathname === "/tu-sach"
                ? "bg-[#245949]/10 text-[#245949]"
                : "text-[#57524b] hover:text-[#1f1d1a] hover:bg-[#f2efe8]"
            }`}
          >
            Tủ sách
          </Link>
        </nav>
      </div>
    </header>
  );
}
