import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border-warm)] bg-[var(--bg-surface)]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[var(--text-muted)]">
        <div>
          <p className="font-sans font-bold text-base text-[var(--text-main)]">
            Ổ của Bờ
          </p>
          <p className="text-sm mt-0.5">
            Nền tảng đọc truyện tối giản, tập trung vào nội dung và trải nghiệm đọc mượt mà.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-[var(--text-main)] transition-colors">
            Trang chủ
          </Link>
          <Link
            href="/bang-xep-hang"
            className="hover:text-[var(--text-main)] transition-colors"
          >
            Bảng xếp hạng
          </Link>
          <Link
            href="/tu-sach"
            className="hover:text-[var(--text-main)] transition-colors"
          >
            Tủ sách
          </Link>
        </div>
      </div>
    </footer>
  );
}
