import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#e6e0d4] bg-[#f5f2eb]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[#6b655c]">
        <div>
          <p className="font-serif font-semibold text-[#1f1d1a]">Góc Truyện</p>
          <p className="text-xs mt-0.5">
            Không gian đọc truyện chữ gọn gàng, chữ rõ và dễ thao tác.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <Link href="/" className="hover:text-[#1f1d1a] transition-colors">
            Danh sách truyện
          </Link>
          <Link
            href="/tu-sach"
            className="hover:text-[#1f1d1a] transition-colors"
          >
            Tủ sách của bạn
          </Link>
        </div>
      </div>
    </footer>
  );
}
