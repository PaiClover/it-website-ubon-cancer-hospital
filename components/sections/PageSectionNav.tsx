"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ListIcon,
} from "@/components/ui/Icons";

export interface SectionJumpItem {
  id: string;
  label: string;
  badge?: string;
}

interface PageSectionNavProps {
  items: readonly SectionJumpItem[];
  /** คำนำหน้า ID ขององค์ประกอบสำหรับ accessibility เช่น "home" หรือ "about" */
  idPrefix: string;
  /** ชื่อ aria-label ของสารบัญในหน้านั้นๆ */
  ariaLabel?: string;
}

/**
 * ระบบสารบัญหัวข้อข้ามส่วนภายในหน้าเว็บ (ใช้ร่วมกันทั้งหน้าแรกและหน้าเกี่ยวกับหน่วยงาน)
 * - บนคอมพิวเตอร์ (lg+): Sidebar แบบปุ่มลอยพับเปิด–ปิดได้ ชิดขอบขวาของหน้าจอ (ไม่เบียดความกว้างเนื้อหาหลัก)
 * - บนมือถือ/แท็บเล็ต (< lg): ปุ่มพับเปิด–ปิดแบบ Dropdown ยึดติดใต้ Navbar พร้อมแสดงหัวข้อที่กำลังอ่านอยู่
 * - ไฮไลต์หัวข้ออัตโนมัติขณะเลื่อนหน้า (Scroll Spy) ด้วย IntersectionObserver
 */
export function PageSectionNav({
  items,
  idPrefix,
  ariaLabel = "สารบัญหัวข้อในหน้านี้",
}: PageSectionNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobileDropdownOpen, setIsMobileDropdownOpen] = useState(false);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const desktopSidebarRef = useRef<HTMLDivElement>(null);

  const mobileMenuId = `${idPrefix}-mobile-toc-menu`;
  const sidebarId = `${idPrefix}-floating-sidebar`;

  // ปิดเมนูพับอัตโนมัติเมื่อเปลี่ยนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => {
      setIsSidebarOpen(false);
      setIsMobileDropdownOpen(false);
    };
  }, []);

  // ติดตามหัวข้อที่กำลังอ่านอยู่ด้วย IntersectionObserver + ตรวจจับเมื่อเลื่อนถึงท้ายหน้า
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-130px 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const handleScrollEdge = () => {
      const lastItem = items[items.length - 1];
      if (!lastItem) return;
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (reachedBottom) {
        setActiveId(lastItem.id);
      }
    };

    window.addEventListener("scroll", handleScrollEdge, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollEdge);
    };
  }, [items]);

  // ปิดด้วยปุ่ม Esc และคลิกนอกพื้นที่สำหรับทั้ง Dropdown มือถือและ Floating Sidebar
  useEffect(() => {
    if (!isSidebarOpen && !isMobileDropdownOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSidebarOpen(false);
        setIsMobileDropdownOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        isMobileDropdownOpen &&
        mobileDropdownRef.current &&
        !mobileDropdownRef.current.contains(target)
      ) {
        setIsMobileDropdownOpen(false);
      }
      if (
        isSidebarOpen &&
        desktopSidebarRef.current &&
        !desktopSidebarRef.current.contains(target)
      ) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [isSidebarOpen, isMobileDropdownOpen]);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[activeIndex] ?? items[0];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMobileDropdownOpen(false);
    setIsSidebarOpen(false);
  };

  return (
    <>
      {/* ================================================================
          1) มือถือและแท็บเล็ต (< lg): แถบปุ่มพับเปิด–ปิด (Dropdown) ยึดติดใต้ Navbar
         ================================================================ */}
      <div
        ref={mobileDropdownRef}
        className="sticky top-[65px] z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors sm:top-[73px] lg:hidden dark:border-dark-border dark:bg-dark-surface/95"
      >
        <div className="relative mx-auto max-w-7xl px-4 py-2.5 sm:px-6">
          <button
            type="button"
            onClick={() => setIsMobileDropdownOpen((prev) => !prev)}
            aria-expanded={isMobileDropdownOpen}
            aria-controls={mobileMenuId}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 text-left transition-colors hover:border-medical-500/50 hover:bg-white dark:border-dark-border dark:bg-dark-elevated/90 dark:hover:border-medical-400/50"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/20 dark:text-medical-300 dark:ring-medical-500/35">
                <ListIcon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                  สารบัญหัวข้อ · {activeIndex + 1}/{items.length}
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-semibold text-navy-900 dark:text-slate-100">
                    {activeItem?.label}
                  </span>
                  {activeItem?.badge && (
                    <span className="shrink-0 rounded-full bg-medical-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-medical-700 dark:bg-medical-600/25 dark:text-medical-300">
                      {activeItem.badge}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <ChevronDownIcon
              className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-300 ${
                isMobileDropdownOpen
                  ? "rotate-180 text-medical-600 dark:text-medical-400"
                  : ""
              }`}
            />
          </button>

          {/* รายการหัวข้อแบบ Dropdown ที่กางทับลงมาโดยไม่ดันเนื้อหาด้านล่าง */}
          {isMobileDropdownOpen && (
            <nav
              id={mobileMenuId}
              aria-label={ariaLabel}
              className="animate-modal-panel absolute inset-x-4 top-full mt-1.5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl sm:inset-x-6 dark:border-dark-border dark:bg-dark-surface"
            >
              <ul className="space-y-1">
                {items.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => {
                          setActiveId(item.id);
                          setIsMobileDropdownOpen(false);
                        }}
                        aria-current={isActive ? "true" : undefined}
                        className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-navy-900 font-semibold text-white shadow-xs dark:bg-medical-600"
                            : "text-slate-700 hover:bg-slate-100 hover:text-navy-900 dark:text-slate-200 dark:hover:bg-dark-elevated dark:hover:text-white"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              isActive
                                ? "text-medical-200 dark:text-white/90"
                                : "text-slate-400 dark:text-slate-500"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {item.badge && (
                          <span
                            className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
                              isActive
                                ? "bg-white/15 text-medical-100"
                                : "bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-dark-elevated dark:text-medical-300 dark:ring-dark-border"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-2 border-t border-slate-100 pt-2 dark:border-dark-border">
                <button
                  type="button"
                  onClick={handleScrollToTop}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-dark-elevated dark:hover:text-white"
                >
                  <ArrowUpIcon className="h-3.5 w-3.5" />
                  <span>กลับขึ้นด้านบน</span>
                </button>
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* ================================================================
          2) คอมพิวเตอร์ (lg+): Floating Collapsible Sidebar ชิดขอบขวาหน้าจอ
         ================================================================ */}
      <div ref={desktopSidebarRef} className="hidden lg:block">
        {/* ปุ่มแท็บลอยตอนพับเก็บ (Collapsed Floating Tab) */}
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          aria-expanded={isSidebarOpen}
          aria-controls={sidebarId}
          aria-label="เปิดแถบสารบัญหัวข้อ"
          tabIndex={isSidebarOpen ? -1 : 0}
          className={`group fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2 rounded-l-2xl border border-r-0 border-slate-200/90 bg-white/95 px-2.5 py-3.5 text-navy-900 shadow-lg backdrop-blur-md transition-all duration-300 ease-out hover:border-medical-500/60 hover:bg-white hover:pr-3.5 dark:border-dark-border dark:bg-dark-surface/95 dark:text-slate-100 dark:hover:border-medical-400/60 ${
            isSidebarOpen
              ? "pointer-events-none translate-x-full opacity-0"
              : "pointer-events-auto translate-x-0 opacity-100"
          }`}
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-navy-900 text-white transition-colors group-hover:bg-medical-600 dark:bg-medical-600 dark:group-hover:bg-medical-500">
            <ChevronLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          </span>

          <span className="text-[11px] font-bold tracking-wide text-navy-900 dark:text-slate-100">
            สารบัญ
          </span>

          {/* จุดบอกตำแหน่งหัวข้อปัจจุบัน */}
          <span
            aria-hidden="true"
            className="flex flex-col items-center gap-1 py-0.5"
          >
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <span
                  key={item.id}
                  className={`rounded-full transition-all duration-200 ${
                    isActive
                      ? "h-3 w-1.5 bg-medical-600 dark:bg-medical-400"
                      : "h-1.5 w-1.5 bg-slate-300 dark:bg-slate-600"
                  }`}
                />
              );
            })}
          </span>

          <span className="font-mono text-[10px] font-semibold text-medical-700 dark:text-medical-400">
            {activeIndex + 1}/{items.length}
          </span>
        </button>

        {/* แผง Sidebar ลอยตอนกางออก (Expanded Floating Sidebar) */}
        <aside
          id={sidebarId}
          aria-label={ariaLabel}
          aria-hidden={!isSidebarOpen}
          className={`fixed right-0 top-1/2 z-40 w-64 -translate-y-1/2 overflow-hidden rounded-l-2xl border border-r-0 border-slate-200/90 bg-white/95 shadow-2xl backdrop-blur-md transition-all duration-300 ease-out dark:border-dark-border dark:bg-dark-surface/95 ${
            isSidebarOpen
              ? "pointer-events-auto translate-x-0 opacity-100"
              : "pointer-events-none translate-x-full opacity-0"
          }`}
        >
          {/* แถบสีเน้นด้านบน */}
          <div
            aria-hidden="true"
            className="h-1 w-full bg-gradient-to-r from-navy-900 via-medical-600 to-cyber-500"
          />

          {/* ส่วนหัว Sidebar พร้อมปุ่มพับเก็บ */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 dark:border-dark-border">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/20 dark:text-medical-300 dark:ring-medical-500/35">
                <ListIcon className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-medical-700 dark:text-medical-400">
                  On This Page
                </p>
                <p className="text-xs font-bold text-navy-900 dark:text-slate-100">
                  สารบัญหัวข้อ
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              aria-label="พับเก็บแถบสารบัญ"
              title="พับเก็บแถบสารบัญ (Esc)"
              tabIndex={isSidebarOpen ? 0 : -1}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-medical-500/50 hover:bg-medical-50 hover:text-medical-700 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          {/* รายการลิงก์ข้ามหัวข้อ */}
          <nav className="p-2.5">
            <ul className="space-y-1">
              {items.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => {
                        setActiveId(item.id);
                        setIsSidebarOpen(false);
                      }}
                      aria-current={isActive ? "true" : undefined}
                      tabIndex={isSidebarOpen ? 0 : -1}
                      className={`group relative flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${
                        isActive
                          ? "bg-navy-900 font-semibold text-white shadow-xs dark:bg-medical-600"
                          : "font-medium text-slate-600 hover:bg-slate-100 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-dark-elevated dark:hover:text-white"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            isActive
                              ? "text-medical-200 dark:text-white/90"
                              : "text-slate-400 group-hover:text-medical-600 dark:text-slate-500 dark:group-hover:text-medical-400"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </span>

                      {item.badge && (
                        <span
                          className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                            isActive
                              ? "bg-white/15 text-medical-100"
                              : "bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-dark-elevated dark:text-medical-300 dark:ring-dark-border"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ปุ่มกลับขึ้นด้านบน */}
          <div className="border-t border-slate-100 p-2.5 dark:border-dark-border">
            <button
              type="button"
              onClick={handleScrollToTop}
              tabIndex={isSidebarOpen ? 0 : -1}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-medical-500/40 hover:bg-medical-50/70 hover:text-medical-700 dark:border-dark-border dark:bg-dark-elevated/80 dark:text-slate-300 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
            >
              <ArrowUpIcon className="h-3.5 w-3.5" />
              <span>กลับขึ้นด้านบน</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
