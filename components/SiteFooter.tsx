import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border-warm)] bg-[var(--bg-subtle)]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[var(--text-muted)]">
        <div>
          <p className="font-sans font-bold text-[var(--text-main)]">
            Ổ của Bờ
          </p>
          <p className="text-xs mt-0.5">
            Kho truyện dịch Trung, Nhật, Hàn gọn gàng, dễ đọc trên mọi thiết bị.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs">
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
