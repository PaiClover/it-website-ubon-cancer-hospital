"use client";

import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { ItLogo } from "@/components/ui/ItLogo";
import { SiteSearchModal } from "@/components/search/SiteSearchModal";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { CloseIcon, MenuIcon, SearchIcon } from "@/components/ui/Icons";

function isActiveRoute(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function subscribeWindowScroll(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("scroll", callback, { passive: true });
  return () => window.removeEventListener("scroll", callback);
}

function getScrolledSnapshot(): boolean {
  return window.scrollY > 36;
}

function getServerScrolledSnapshot(): boolean {
  return false;
}

export function NavbarClient() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const isScrolled = useSyncExternalStore(
    subscribeWindowScroll,
    getScrolledSnapshot,
    getServerScrolledSnapshot
  );

  const isHome = pathname === "/";
  const isTransparent = isHome && !isScrolled && !mobileMenuOpen;

  // ปิดเมนูมือถือและหน้าต่างค้นหาอัตโนมัติเมื่อซ่อนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => {
      setMobileMenuOpen(false);
      setSearchOpen(false);
    };
  }, []);

  // คีย์ลัด Ctrl + K / Cmd + K สำหรับเปิดหน้าต่างค้นหา และ Esc สำหรับปิดเมนูมือถือ
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (event.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`${
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
        } z-[42] w-full border-b transition-colors duration-300 ${
          isTransparent
            ? "border-transparent bg-transparent"
            : "border-slate-200 bg-canvas/95 backdrop-blur-sm dark:border-dark-border dark:bg-dark-canvas/95"
        }`}
      >
        {/* แถบเมนูนำทางหลักสไตล์หัวหนังสือนิตยสาร */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group min-w-0 shrink lg:shrink-0"
            onNavigate={() => setMobileMenuOpen(false)}
          >
            <ItLogo size="md" priority compactOnMobile inverted={isTransparent} />
          </Link>

          {/* เมนูหลักบน Desktop */}
          <nav
            aria-label="เมนูนำทางหลัก"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap py-2 text-sm tracking-wide transition-colors ${
                    isTransparent
                      ? active
                        ? "font-bold text-white"
                        : "font-medium text-white/85 hover:text-white"
                      : active
                        ? "font-bold text-medical-600 dark:text-medical-300"
                        : "font-medium text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-amber-glow-500"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* เครื่องมือด้านขวาแบบไร้กรอบ */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen(true);
              }}
              title="ค้นหาข้อมูลในเว็บไซต์ (Ctrl+K)"
              aria-label="เปิดหน้าต่างค้นหาข้อมูลในเว็บไซต์ (Ctrl+K)"
              className={`inline-flex h-9 items-center gap-2 border-b border-transparent py-1 text-sm transition-colors sm:h-10 ${
                isTransparent
                  ? "text-white/90 hover:border-amber-glow-500 hover:text-white sm:border-white/35"
                  : "text-slate-600 hover:border-medical-600 hover:text-navy-900 sm:border-slate-300 dark:text-slate-300 dark:sm:border-dark-border dark:hover:border-medical-300 dark:hover:text-white"
              }`}
            >
              <SearchIcon
                className={`h-4 w-4 shrink-0 ${
                  isTransparent
                    ? "text-amber-glow-500"
                    : "text-medical-600 dark:text-medical-400"
                }`}
              />
              <span className="hidden whitespace-nowrap sm:inline">ค้นหา</span>
              <span
                className={`hidden text-xs md:inline ${
                  isTransparent
                    ? "text-white/75"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                ⌘K
              </span>
            </button>

            <ThemeToggle inverted={isTransparent} />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "ปิดเมนูนำทาง" : "เปิดเมนูนำทาง"}
              className={`inline-flex h-9 w-9 items-center justify-center transition-colors sm:h-10 sm:w-10 lg:hidden ${
                isTransparent
                  ? "text-white hover:text-amber-glow-500"
                  : "text-navy-900 hover:text-medical-600 dark:text-slate-200 dark:hover:text-medical-300"
              }`}
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
        </div>
        </div>

        {/* เมนูแบบลิ้นชักสำหรับมือถือและแท็บเล็ต แบ่งรายการด้วยเส้นคั่นบาง */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="animate-drawer-in relative z-40 max-h-[calc(100svh-65px)] overflow-y-auto overscroll-contain border-t border-slate-200 bg-canvas px-4 pb-6 pt-2 sm:max-h-[calc(100svh-73px)] sm:px-6 lg:hidden dark:border-dark-border dark:bg-dark-canvas"
          >
            <div className="divide-y divide-slate-200 border-b border-slate-200 dark:divide-dark-border dark:border-dark-border">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="flex w-full items-center gap-2.5 py-3 text-sm text-slate-600 transition-colors hover:text-navy-900 dark:text-slate-200 dark:hover:text-white"
              >
                <SearchIcon className="h-4 w-4 shrink-0 text-medical-600 dark:text-medical-400" />
                <span>ค้นหาข้อมูลในเว็บไซต์...</span>
              </button>

              <ThemeToggle showLabel />
            </div>

            <nav
              aria-label="เมนูนำทางมือถือ"
              className="divide-y divide-slate-200/80 dark:divide-dark-border"
            >
              {PRIMARY_NAV_ITEMS.map((item, idx) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onNavigate={() => setMobileMenuOpen(false)}
                    className="flex items-baseline justify-between gap-4 py-3.5 transition-colors"
                  >
                    <div>
                      <span
                        className={`block text-base ${
                          active
                            ? "font-bold text-medical-600 dark:text-medical-300"
                            : "font-semibold text-navy-900 dark:text-slate-100"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                        {item.description}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      0{idx + 1}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* พื้นหลังสำหรับปิดเมนูมือถือเมื่อแตะด้านนอก */}
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="animate-backdrop fixed inset-0 z-[39] bg-navy-950/35 lg:hidden"
        />
      )}

      {/* หน้าต่างค้นหาแบบทันที (Instant Site Search Modal) */}
      <SiteSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}

/** Static fallback ระหว่าง prerender ภายใต้ Next.js 16 Cache Components */
export function NavbarFallback() {
  return (
    <header className="sticky top-0 z-[42] w-full border-b border-slate-200 bg-canvas/95 backdrop-blur-sm dark:border-dark-border dark:bg-dark-canvas/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <Link href="/" className="group min-w-0 shrink lg:shrink-0">
          <ItLogo size="md" priority compactOnMobile />
        </Link>
        <nav
          aria-label="เมนูนำทางหลัก"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {PRIMARY_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-2 text-sm font-medium text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <Link
            href="/search"
            aria-label="ค้นหาข้อมูลในเว็บไซต์"
            className="inline-flex h-9 items-center gap-2 text-sm text-slate-600 sm:h-10 dark:text-slate-300"
          >
            <SearchIcon className="h-4 w-4 shrink-0 text-medical-600 dark:text-medical-400" />
            <span className="hidden whitespace-nowrap sm:inline">ค้นหา</span>
          </Link>
          <span aria-hidden="true" className="inline-flex h-9 w-9 sm:h-10 sm:w-10" />
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 lg:hidden"
          />
      </div>
      </div>
    </header>
  );
}
