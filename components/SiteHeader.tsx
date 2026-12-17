"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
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
import { BrandLogo } from "@/components/BrandLogo";

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const [theme, setTheme] = useState<SiteTheme>("light");
  const [user, setUser] = useState<UserAccount | null>(null);
  const [searchText, setSearchText] = useState("");
  const [genreOpen, setGenreOpen] = useState(false);
  const [mobileGenreOpen, setMobileGenreOpen] = useState(false);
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
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Row: Logo, Search, Theme Toggle, Login / Register */}
          <div className="h-[68px] flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Mở menu"
                aria-expanded={mobileMenuOpen}
                className="md:hidden p-2 text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>

              <BrandLogo />
            </div>

            {/* Search Bar (Centered on Desktop) */}
            <form
              onSubmit={handleSearch}
              className="hidden sm:flex flex-1 max-w-md mx-2 relative"
            >
              <label htmlFor="header-search" className="sr-only">
                Tìm truyện hoặc tác giả
              </label>
              <input
                id="header-search"
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Tìm truyện, tác giả..."
                className="w-full pl-4 pr-10 py-2.5 text-[15px] rounded bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Right: Theme Toggle + Auth */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Chuyển sang giao diện sáng"
                    : "Chuyển sang giao diện tối"
                }
                title={theme === "dark" ? "Chế độ sáng" : "Chế độ tối"}
                className="p-2.5 rounded border border-[var(--border-warm)] bg-[var(--bg-paper)] text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>

              {user ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded border border-[var(--border-warm)] bg-[var(--bg-paper)] text-sm font-bold text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
                  >
                    <span className="w-5 h-5 rounded-sm bg-[var(--accent)] text-white text-xs font-bold flex items-center justify-center uppercase">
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
                      <div className="absolute right-0 mt-1.5 w-48 rounded bg-[var(--bg-surface)] border border-[var(--border-warm)] shadow-sm py-1 z-50 text-sm">
                        <div className="px-3 py-2 border-b border-[var(--border-warm)]">
                          <p className="font-bold truncate">{user.username}</p>
                          <p className="text-xs text-[var(--text-muted)] truncate">
                            {user.email}
                          </p>
                        </div>
                        <Link
                          href="/tu-sach"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-3 py-2 font-medium hover:bg-[var(--bg-subtle)] transition-colors"
                        >
                          Tủ sách của tôi
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            logoutUser();
                            setUserMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 font-medium text-red-600 dark:text-red-400 hover:bg-[var(--bg-subtle)] transition-colors"
                        >
                          Đăng xuất
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAuthModal({ open: true, mode: "login" })}
                    className="px-4 py-2 rounded text-[15px] font-bold whitespace-nowrap border border-[var(--border-warm)] bg-[var(--bg-paper)] text-[var(--text-main)] hover:bg-[var(--bg-subtle)] transition-colors"
                  >
                    Đăng nhập
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setAuthModal({ open: true, mode: "register" })
                    }
                    className="hidden sm:inline-flex px-4 py-2 rounded text-[15px] font-bold whitespace-nowrap bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white transition-colors"
                  >
                    Đăng ký
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Row: Main Navigation Links inside the same header container */}
          <nav
            aria-label="Thanh menu chính"
            className="hidden md:flex items-center gap-2 lg:gap-4 h-11 pb-1.5 -ml-3 text-base font-bold"
          >
            <Link
              href="/"
              className={`px-3 py-1.5 rounded whitespace-nowrap transition-colors ${
                pathname === "/"
                  ? "text-[var(--accent-text)]"
                  : "text-[var(--text-main)]/85 hover:text-[var(--accent-text)]"
              }`}
            >
              Trang chủ
            </Link>

            <Link
              href="/#moi-cap-nhat"
              className="px-3 py-1.5 rounded whitespace-nowrap text-[var(--text-main)]/85 hover:text-[var(--accent-text)] transition-colors"
            >
              Mới cập nhật
            </Link>

            <Link
              href="/?sapxep=hot"
              className="px-3 py-1.5 rounded whitespace-nowrap text-[var(--text-main)]/85 hover:text-[var(--accent-text)] transition-colors"
            >
              Truyện Hot
            </Link>

            <Link
              href="/?trangthai=hoan-thanh"
              className="px-3 py-1.5 rounded whitespace-nowrap text-[var(--text-main)]/85 hover:text-[var(--accent-text)] transition-colors"
            >
              Hoàn thành
            </Link>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setGenreOpen(true)}
              onMouseLeave={() => setGenreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setGenreOpen((prev) => !prev)}
                aria-expanded={genreOpen}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded whitespace-nowrap text-[var(--text-main)]/85 hover:text-[var(--accent-text)] transition-colors"
              >
                <span>Thể loại</span>
                <ChevronDown className="w-4 h-4 shrink-0" />
              </button>

              {genreOpen && (
                <div className="absolute left-0 top-full pt-1.5 z-40">
                  <div className="w-52 max-h-80 overflow-y-auto rounded bg-[var(--bg-surface)] border border-[var(--border-warm)] shadow-sm py-1.5 flex flex-col">
                    {GENRES.map((genre) => (
                      <Link
                        key={genre}
                        href={`/?theloai=${encodeURIComponent(genre)}`}
                        onClick={() => setGenreOpen(false)}
                        className="px-4 py-2.5 text-[15px] font-bold text-[var(--text-main)] hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-text)] transition-colors"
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
              className={`px-3 py-1.5 rounded whitespace-nowrap transition-colors ${
                pathname === "/bang-xep-hang"
                  ? "text-[var(--accent-text)]"
                  : "text-[var(--text-main)]/85 hover:text-[var(--accent-text)]"
              }`}
            >
              Xếp hạng
            </Link>

            <Link
              href="/tu-sach"
              className={`px-3 py-1.5 rounded whitespace-nowrap transition-colors ${
                pathname === "/tu-sach"
                  ? "text-[var(--accent-text)]"
                  : "text-[var(--text-main)]/85 hover:text-[var(--accent-text)]"
              }`}
            >
              Tủ sách
            </Link>
          </nav>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[var(--border-warm)] bg-[var(--bg-surface)] px-4 py-3 space-y-3">
            <form onSubmit={handleSearch} className="relative sm:hidden">
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Tìm truyện, tác giả..."
                className="w-full pl-3 pr-9 py-2 text-sm rounded bg-[var(--bg-paper)] border border-[var(--border-warm)] text-[var(--text-main)]"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            <div className="flex flex-col gap-1 text-base font-bold">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2.5 py-2 rounded hover:bg-[var(--bg-subtle)]"
              >
                Trang chủ
              </Link>
              <Link
                href="/#moi-cap-nhat"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2.5 py-2 rounded hover:bg-[var(--bg-subtle)]"
              >
                Mới cập nhật
              </Link>
              <Link
                href="/?sapxep=hot"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2.5 py-2 rounded hover:bg-[var(--bg-subtle)]"
              >
                Truyện Hot
              </Link>
              <Link
                href="/?trangthai=hoan-thanh"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2.5 py-2 rounded hover:bg-[var(--bg-subtle)]"
              >
                Hoàn thành
              </Link>

              {/* Mobile Collapsible Categories Dropdown */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileGenreOpen((prev) => !prev)}
                  aria-expanded={mobileGenreOpen}
                  className="w-full flex items-center justify-between px-2.5 py-2 rounded hover:bg-[var(--bg-subtle)] transition-colors"
                >
                  <span>Thể loại</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-200 ${
                      mobileGenreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileGenreOpen && (
                  <div className="mt-1 ml-2 pl-2.5 border-l border-[var(--border-warm)] max-h-64 overflow-y-auto flex flex-col py-1">
                    {GENRES.map((genre) => (
                      <Link
                        key={genre}
                        href={`/?theloai=${encodeURIComponent(genre)}`}
                        onClick={() => {
                          setMobileGenreOpen(false);
                          setMobileMenuOpen(false);
                        }}
                        className="px-2.5 py-2 rounded text-sm font-bold text-[var(--text-main)]/80 hover:text-[var(--accent-text)] hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        {genre}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/bang-xep-hang"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2.5 py-2 rounded hover:bg-[var(--bg-subtle)]"
              >
                Xếp hạng
              </Link>
              <Link
                href="/tu-sach"
                onClick={() => setMobileMenuOpen(false)}
                className="px-2.5 py-2 rounded hover:bg-[var(--bg-subtle)]"
              >
                Tủ sách
              </Link>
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
