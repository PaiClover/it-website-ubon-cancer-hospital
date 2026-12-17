"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowUpIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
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
 * ระบบสารบัญหัวข้อข้ามส่วนสไตล์นิตยสารมินิมอล (ไร้การ์ด ไร้เงา แบ่งด้วยเส้นคั่นบาง)
 * - มือถือ/แท็บเล็ต (< lg): แถบยึดติดใต้ Navbar แบบเส้นคั่นเดี่ยว พร้อม Dropdown เต็มความกว้าง
 * - คอมพิวเตอร์ (lg+): แถบสารบัญชิดขอบขวาแบบพับเปิด–ปิดได้ ไร้เงาและไร้ขอบมน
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

  // ปิดด้วยปุ่ม Esc และคลิกนอกพื้นที่สำหรับทั้ง Dropdown มือถือและแถบสารบัญขวา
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
      {/* 1) มือถือและแท็บเล็ต (< lg): แถบสารบัญเต็มความกว้างคั่นด้วยเส้นแนวนอนบาง */}
      <div
        ref={mobileDropdownRef}
        className="sticky top-[65px] z-30 border-b border-slate-200 bg-canvas/95 backdrop-blur-sm transition-colors sm:top-[73px] lg:hidden dark:border-dark-border dark:bg-dark-canvas/95"
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setIsMobileDropdownOpen((prev) => !prev)}
            aria-expanded={isMobileDropdownOpen}
            aria-controls={mobileMenuId}
            className="flex w-full items-center justify-between gap-3 py-3 text-left"
          >
            <div className="flex min-w-0 items-baseline gap-2.5">
              <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-medical-600 dark:text-medical-400">
                สารบัญ {activeIndex + 1}/{items.length}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                ·
              </span>
              <span className="truncate text-sm font-bold text-navy-900 dark:text-slate-100">
                {activeItem?.label}
              </span>
              {activeItem?.badge && (
                <span className="shrink-0 font-mono text-[11px] text-slate-400">
                  ({activeItem.badge})
                </span>
              )}
            </div>

            <ChevronDownIcon
              className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-slate-300 ${
                isMobileDropdownOpen
                  ? "rotate-180 text-medical-600 dark:text-medical-300"
                  : ""
              }`}
            />
          </button>

          {isMobileDropdownOpen && (
            <nav
              id={mobileMenuId}
              aria-label={ariaLabel}
              className="animate-drawer-in absolute inset-x-0 top-full border-b border-t border-slate-200 bg-canvas px-4 py-2 sm:px-6 dark:border-dark-border dark:bg-dark-canvas"
            >
              <ul className="divide-y divide-slate-200/80 dark:divide-dark-border">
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
                        className={`flex items-baseline justify-between gap-3 py-3 text-sm transition-colors ${
                          isActive
                            ? "font-bold text-medical-600 dark:text-medical-300"
                            : "font-medium text-slate-700 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="font-mono text-[11px] text-slate-400">
                            0{idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </span>
                        {item.badge && (
                          <span className="font-mono text-[11px] text-slate-400">
                            ({item.badge})
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-slate-200 py-3 dark:border-dark-border">
                <button
                  type="button"
                  onClick={handleScrollToTop}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-medical-600 dark:text-slate-400 dark:hover:text-medical-300"
                >
                  <ArrowUpIcon className="h-3.5 w-3.5" />
                  <span>กลับขึ้นด้านบน</span>
                </button>
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* 2) คอมพิวเตอร์ (lg+): แถบสารบัญชิดขอบขวาแบบเรียบ ไร้เงา ไร้ขอบมน */}
      <div ref={desktopSidebarRef} className="hidden lg:block">
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          aria-expanded={isSidebarOpen}
          aria-controls={sidebarId}
          aria-label="เปิดแถบสารบัญหัวข้อ"
          tabIndex={isSidebarOpen ? -1 : 0}
          className={`group fixed right-0 top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-2.5 border-y border-l border-slate-300 bg-canvas/95 px-2.5 py-4 text-navy-900 backdrop-blur-sm transition-all duration-300 ease-out hover:border-medical-600 hover:pr-3.5 dark:border-dark-border dark:bg-dark-canvas/95 dark:text-slate-100 dark:hover:border-medical-300 ${
            isSidebarOpen
              ? "pointer-events-none translate-x-full opacity-0"
              : "pointer-events-auto translate-x-0 opacity-100"
          }`}
        >
          <ChevronLeftIcon className="h-4 w-4 text-medical-600 transition-transform duration-200 group-hover:-translate-x-0.5 dark:text-medical-300" />

          <span className="text-[11px] font-bold tracking-wider">สารบัญ</span>

          <span
            aria-hidden="true"
            className="flex flex-col items-center gap-1.5 py-0.5"
          >
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <span
                  key={item.id}
                  className={`transition-all duration-200 ${
                    isActive
                      ? "h-3.5 w-[2px] bg-medical-600 dark:bg-medical-300"
                      : "h-1.5 w-[2px] bg-slate-300 dark:bg-slate-600"
                  }`}
                />
              );
            })}
          </span>

          <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
            {activeIndex + 1}/{items.length}
          </span>
        </button>

        <aside
          id={sidebarId}
          aria-label={ariaLabel}
          aria-hidden={!isSidebarOpen}
          className={`fixed right-0 top-1/2 z-40 w-64 -translate-y-1/2 border-y border-l border-slate-300 bg-canvas/98 backdrop-blur-sm transition-all duration-300 ease-out dark:border-dark-border dark:bg-dark-canvas/98 ${
            isSidebarOpen
              ? "pointer-events-auto translate-x-0 opacity-100"
              : "pointer-events-none translate-x-full opacity-0"
          }`}
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 dark:border-dark-border">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                On This Page
              </p>
              <p className="mt-0.5 text-sm font-bold text-navy-900 dark:text-slate-100">
                สารบัญหัวข้อ
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              aria-label="พับเก็บแถบสารบัญ"
              title="พับเก็บแถบสารบัญ (Esc)"
              tabIndex={isSidebarOpen ? 0 : -1}
              className="inline-flex h-8 w-8 items-center justify-center text-slate-500 transition-colors hover:text-medical-600 dark:text-slate-400 dark:hover:text-medical-300"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <nav className="px-5 py-2">
            <ul className="divide-y divide-slate-200/70 dark:divide-dark-border">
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
                      className={`group flex items-baseline justify-between gap-2 py-3 text-sm transition-colors ${
                        isActive
                          ? "font-bold text-medical-600 dark:text-medical-300"
                          : "font-medium text-slate-600 hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                      }`}
                    >
                      <span className="flex min-w-0 items-baseline gap-2.5">
                        <span
                          className={`font-mono text-[11px] ${
                            isActive
                              ? "font-bold text-medical-600 dark:text-medical-300"
                              : "text-slate-400"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </span>

                      {item.badge && (
                        <span className="shrink-0 font-mono text-[11px] text-slate-400">
                          ({item.badge})
                        </span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-slate-200 px-5 py-3.5 dark:border-dark-border">
            <button
              type="button"
              onClick={handleScrollToTop}
              tabIndex={isSidebarOpen ? 0 : -1}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-medical-600 dark:text-slate-400 dark:hover:text-medical-300"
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
