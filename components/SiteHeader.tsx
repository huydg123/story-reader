"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { GENRES } from "@/lib/stories";
import {
  loadSiteTheme,
  loadUser,
  logoutUser,
  saveSiteTheme,
  type SiteTheme,
  type UserAccount,
} from "@/lib/storage";
import { AuthModal } from "@/components/AuthModal";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const [theme, setTheme] = useState<SiteTheme>("light");
  const [user, setUser] = useState<UserAccount | null>(null);
  const [searchText, setSearchText] = useState("");
  const [genreOpen, setGenreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: "login" | "register";
  }>({ open: false, mode: "login" });

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setTheme(loadSiteTheme());
      setUser(loadUser());
    });

    const onTheme = () => setTheme(loadSiteTheme());
    const onAuth = () => setUser(loadUser());

    window.addEventListener("goctruyen:theme", onTheme);
    window.addEventListener("goctruyen:auth", onAuth);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("goctruyen:theme", onTheme);
      window.removeEventListener("goctruyen:auth", onAuth);
    };
  }, []);

  const toggleTheme = () => {
    const next: SiteTheme = theme === "dark" ? "light" : "dark";
    saveSiteTheme(next);
    setTheme(next);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchText.trim();
    if (q) {
      router.push(`/?q=${encodeURIComponent(q)}`);
    } else {
      router.push("/");
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="bg-[var(--bg-surface)] border-b border-[var(--border-warm)] sticky top-0 z-30">
        {/* Top Row: Brand, Search, Theme Toggle, Auth */}
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Mở menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-1.5 rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-main)]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {mobileMenuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[var(--text-main)] hover:opacity-85 transition-opacity shrink-0"
            >
              <span
                aria-hidden="true"
                className="w-7 h-7 rounded-md bg-[var(--accent)] text-white flex items-center justify-center shrink-0"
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
              <span className="font-sans font-bold text-lg tracking-tight">
                Ổ của Bờ
              </span>
            </Link>
          </div>

          {/* Header Search (Desktop) */}
          <form
            onSubmit={handleSearch}
            className="hidden sm:flex flex-1 max-w-sm relative mx-2"
          >
            <label htmlFor="header-search" className="sr-only">
              Tìm tên truyện hoặc tác giả
            </label>
            <input
              id="header-search"
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Tìm truyện, tác giả..."
              className="w-full pl-3.5 pr-9 py-1.5 text-sm rounded-md bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Tìm kiếm"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] p-1"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          </form>

          {/* Right Actions: Theme Toggle + Auth */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Chuyển sang giao diện sáng"
                  : "Chuyển sang giao diện tối"
              }
              title={theme === "dark" ? "Chế độ sáng" : "Chế độ tối"}
              className="p-2 rounded-md border border-[var(--border-warm)] bg-[var(--bg-paper)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              {theme === "dark" ? (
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
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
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
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-[var(--border-warm)] bg-[var(--bg-paper)] text-sm font-medium text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  <span className="w-5 h-5 rounded-full bg-[var(--accent)] text-white text-xs flex items-center justify-center uppercase">
                    {user.username.charAt(0)}
                  </span>
                  <span className="max-w-24 truncate hidden sm:inline">
                    {user.username}
                  </span>
                </button>

                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setUserMenuOpen(false)}
                      aria-hidden="true"
                    />
                    <div className="absolute right-0 mt-1.5 w-44 rounded-md bg-[var(--bg-surface)] border border-[var(--border-warm)] shadow-lg py-1 z-50 text-sm">
                      <div className="px-3 py-1.5 border-b border-[var(--border-warm)]">
                        <p className="font-medium truncate">{user.username}</p>
                        <p className="text-xs text-[var(--text-muted)] truncate">
                          {user.email}
                        </p>
                      </div>
                      <Link
                        href="/tu-sach"
                        onClick={() => setUserMenuOpen(false)}
                        className="block px-3 py-2 hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        Tủ sách của tôi
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          logoutUser();
                          setUserMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-red-600 dark:text-red-400 hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        Đăng xuất
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAuthModal({ open: true, mode: "login" })}
                  className="px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium border border-[var(--border-warm)] bg-[var(--bg-paper)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  Đăng nhập
                </button>
                <button
                  type="button"
                  onClick={() => setAuthModal({ open: true, mode: "register" })}
                  className="hidden sm:inline-flex px-3 py-1.5 rounded-md text-sm font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors"
                >
                  Đăng ký
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Menu Bar (Desktop) */}
        <nav
          aria-label="Thanh menu chính"
          className="hidden md:block border-t border-[var(--border-warm)] bg-[var(--bg-paper)]"
        >
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 h-10 flex items-center gap-1 text-sm">
            <Link
              href="/"
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                pathname === "/"
                  ? "text-[var(--accent-text)] bg-[var(--accent)]/10"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              Trang chủ
            </Link>

            {/* Genre Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setGenreOpen(true)}
              onMouseLeave={() => setGenreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setGenreOpen((prev) => !prev)}
                aria-expanded={genreOpen}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <span>Thể loại</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              {genreOpen && (
                <div className="absolute left-0 top-full pt-1 z-40">
                  <div className="w-72 rounded-md bg-[var(--bg-surface)] border border-[var(--border-warm)] shadow-lg p-2 grid grid-cols-2 gap-1">
                    {GENRES.map((genre) => (
                      <Link
                        key={genre}
                        href={`/?theloai=${encodeURIComponent(genre)}`}
                        onClick={() => setGenreOpen(false)}
                        className="px-2.5 py-1.5 rounded text-sm text-[var(--text-main)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent)] transition-colors"
                      >
                        {genre}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/bang-xep-hang"
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                pathname === "/bang-xep-hang"
                  ? "text-[var(--accent-text)] bg-[var(--accent)]/10"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              Bảng xếp hạng
            </Link>

            <Link
              href="/?trangthai=hoan-thanh"
              className="px-3 py-1.5 rounded-lg font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              Truyện hoàn thành
            </Link>

            <Link
              href="/tu-sach"
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                pathname === "/tu-sach"
                  ? "text-[var(--accent-text)] bg-[var(--accent)]/10"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              Tủ sách
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--border-warm)] bg-[var(--bg-paper)] px-4 py-3 space-y-3">
            <form onSubmit={handleSearch} className="relative sm:hidden">
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Tìm truyện, tác giả..."
                className="w-full pl-3 pr-9 py-2 text-sm rounded-md bg-[var(--bg-surface)] border border-[var(--border-warm)] text-[var(--text-main)]"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              >
                🔍
              </button>
            </form>

            <div className="flex flex-col gap-1 text-sm">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md font-medium hover:bg-[var(--bg-subtle)]"
              >
                Trang chủ
              </Link>
              <Link
                href="/bang-xep-hang"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md font-medium hover:bg-[var(--bg-subtle)]"
              >
                Bảng xếp hạng
              </Link>
              <Link
                href="/?trangthai=hoan-thanh"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md font-medium hover:bg-[var(--bg-subtle)]"
              >
                Truyện hoàn thành
              </Link>
              <Link
                href="/tu-sach"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md font-medium hover:bg-[var(--bg-subtle)]"
              >
                Tủ sách
              </Link>
            </div>

            <div className="pt-2 border-t border-[var(--border-warm)]">
              <p className="text-xs font-semibold text-[var(--text-muted)] mb-2 px-1">
                Thể loại
              </p>
              <div className="flex flex-wrap gap-1.5">
                {GENRES.map((genre) => (
                  <Link
                    key={genre}
                    href={`/?theloai=${encodeURIComponent(genre)}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-2.5 py-1 rounded text-xs bg-[var(--bg-surface)] border border-[var(--border-warm)] text-[var(--text-main)]"
                  >
                    {genre}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      <AuthModal
        key={`${authModal.open}-${authModal.mode}`}
        open={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />
    </>
  );
}
