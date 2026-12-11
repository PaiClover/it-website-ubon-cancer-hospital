"use client";

import { useEffect, useState } from "react";

export interface AboutJumpItem {
  id: string;
  label: string;
  badge?: string;
}

interface AboutSectionNavProps {
  items: readonly AboutJumpItem[];
}

/**
 * แถบปุ่มทางลัดข้ามหัวข้อสำหรับหน้า "เกี่ยวกับหน่วยงาน"
 * - รองรับการกดกระโดดไปยังแต่ละหัวข้อทันที
 * - ไฮไลต์หัวข้อที่กำลังอ่านอยู่อัตโนมัติด้วย IntersectionObserver
 * - ยึดติดด้านบนใต้ Navbar เฉพาะหน้าจอขนาดกลางขึ้นไปเพื่อไม่กินพื้นที่จอมือถือ
 */
export function AboutSectionNav({ items }: AboutSectionNavProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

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
        rootMargin: "-140px 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="border-b border-slate-200/90 bg-white/95 backdrop-blur-md transition-colors md:sticky md:top-[101px] md:z-30 dark:border-dark-border dark:bg-dark-surface/95">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="ทางลัดข้ามหัวข้อในหน้าเกี่ยวกับหน่วยงาน"
          className="flex items-center gap-2 overflow-x-auto py-3"
        >
          <span className="hidden shrink-0 pr-1 text-xs font-semibold text-slate-400 lg:inline">
            ข้ามไปยัง:
          </span>

          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                aria-current={isActive ? "true" : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? "bg-navy-900 text-white shadow-xs dark:bg-medical-600"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-medical-500/50 hover:bg-medical-50/70 hover:text-navy-900 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300 dark:hover:border-medical-400/50 dark:hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      isActive
                        ? "bg-white/15 text-medical-200 dark:text-white"
                        : "bg-white text-medical-700 ring-1 ring-slate-200 dark:bg-dark-surface dark:text-medical-300 dark:ring-dark-border"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
