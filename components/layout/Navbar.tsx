"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { ItLogo } from "@/components/ui/ItLogo";
import { SiteSearchModal } from "@/components/search/SiteSearchModal";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import {
  CloseIcon,
  MenuIcon,
  SearchIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

function isActiveRoute(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavbarClient() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // ปิดเมนูมือถือและหน้าต่างค้นหาอัตโนมัติเมื่อซ่อนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => {
      setMobileMenuOpen(false);
      setSearchOpen(false);
    };
  }, []);

  // คีย์ลัด Ctrl + K / Cmd + K สำหรับเปิดหน้าต่างค้นหาทันทีจากทุกหน้า
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMobileMenuOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/85 bg-white/92 backdrop-blur-md transition-colors dark:border-dark-border dark:bg-dark-surface/92">
        {/* แถบข้อมูลหน่วยงานระดับบน (Institutional Utility Bar) */}
        <div className="bg-navy-900 text-slate-200 dark:bg-navy-950">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 truncate">
              <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0 text-medical-500 dark:text-medical-400" />
              <span className="truncate">
                {SITE_CONFIG.groupName} · {SITE_CONFIG.missionName}
              </span>
            </div>
            <div className="hidden items-center gap-4 sm:flex">
              <span className="text-slate-300">
                {SITE_CONFIG.departmentName}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-medical-200">
                <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-medical-400" />
                IT PORTAL
              </span>
            </div>
          </div>
        </div>

        {/* แถบเมนูนำทางหลัก */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* โลโก้และชื่อหน่วยงาน */}
          <Link
            href="/"
            className="group rounded-xl focus-visible:ring-2 focus-visible:ring-medical-600"
            onNavigate={() => setMobileMenuOpen(false)}
          >
            <ItLogo size="md" priority />
          </Link>

          {/* เมนูหลักบน Desktop */}
          <nav
            aria-label="เมนูนำทางหลัก"
            className="hidden items-center gap-1 lg:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isActiveRoute(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-navy-50 text-navy-900 dark:bg-dark-elevated dark:text-white"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-dark-elevated/70 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-[1px] h-0.5 rounded-full bg-medical-600 dark:bg-medical-400"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ปุ่มเครื่องมือด้านขวา (ค้นหาทันที + สลับธีม + ติดต่อ IT + เมนูมือถือ) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen(true);
              }}
              aria-label="เปิดหน้าต่างค้นหาข้อมูลในเว็บไซต์ (Ctrl+K)"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-2 text-sm text-slate-600 transition-colors hover:border-medical-500/50 hover:bg-medical-50/60 hover:text-navy-900 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300 dark:hover:border-medical-400/50 dark:hover:text-white"
            >
              <SearchIcon className="h-4 w-4 text-medical-700 dark:text-medical-400" />
              <span className="hidden sm:inline">ค้นหา...</span>
              <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-400 md:inline dark:border-dark-border dark:bg-dark-surface dark:text-slate-400">
                Ctrl K
              </kbd>
            </button>

            {/* ปุ่มสลับธีม สว่าง ↔ มืด */}
            <ThemeToggle />

            <Link
              href="/contact"
              className="hidden rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-navy-800 sm:inline-flex dark:bg-medical-600 dark:hover:bg-medical-500"
            >
              ติดต่อ IT
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "ปิดเมนูนำทาง" : "เปิดเมนูนำทาง"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:bg-navy-800"
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* เมนูแบบลิ้นชักสำหรับมือถือและแท็บเล็ต */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="animate-drawer-in border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden dark:border-dark-border dark:bg-dark-surface"
          >
            <div className="mb-3 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSearchOpen(true);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600 transition-colors hover:border-medical-500/50 hover:bg-medical-50/60 hover:text-navy-900 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-white"
              >
                <SearchIcon className="h-4 w-4 text-medical-700 dark:text-medical-400" />
                <span>ค้นหาข้อมูลในเว็บไซต์...</span>
              </button>

              <ThemeToggle showLabel />
            </div>

            <nav aria-label="เมนูนำทางมือถือ" className="flex flex-col gap-1">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = isActiveRoute(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onNavigate={() => setMobileMenuOpen(false)}
                    className={`flex flex-col rounded-xl px-3.5 py-2.5 transition-colors ${
                      active
                        ? "bg-medical-50 text-navy-900 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-white dark:ring-medical-500/35"
                        : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-dark-elevated"
                    }`}
                  >
                    <span className="text-sm font-semibold">{item.label}</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {item.description}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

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
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/85 bg-white/92 backdrop-blur-md dark:border-dark-border dark:bg-dark-surface/92">
      <div className="bg-navy-900 text-slate-200 dark:bg-navy-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 truncate">
            <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0 text-medical-500 dark:text-medical-400" />
            <span className="truncate">
              {SITE_CONFIG.groupName} · {SITE_CONFIG.missionName}
            </span>
          </div>
          <span className="hidden text-slate-300 sm:inline">
            {SITE_CONFIG.departmentName}
          </span>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <Link href="/" className="group rounded-xl">
          <ItLogo size="md" priority />
        </Link>
        <nav
          aria-label="เมนูนำทางหลัก"
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100/80 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-dark-elevated dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-2 text-sm text-slate-600 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300"
          >
            <SearchIcon className="h-4 w-4 text-medical-700 dark:text-medical-400" />
            <span className="hidden sm:inline">ค้นหา...</span>
          </Link>
          <Link
            href="/contact"
            className="hidden rounded-lg bg-navy-900 px-4 py-2 text-sm font-medium text-white sm:inline-flex dark:bg-medical-600"
          >
            ติดต่อ IT
          </Link>
        </div>
      </div>
    </header>
  );
}
