"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  NEWS_CATEGORIES,
  type NewsCategory,
  type NewsItem,
} from "@/data/news";
import { countEmbeddedImages } from "@/data/media";
import { CoverArtwork } from "@/components/ui/CoverArtwork";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  CloseIcon,
  EyeIcon,
  ImageIcon,
  TagIcon,
} from "@/components/ui/Icons";

interface NewsBoardProps {
  items: readonly NewsItem[];
  showFilters?: boolean;
}

export function NewsBoard({ items, showFilters = false }: NewsBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    NewsCategory | "ทั้งหมด"
  >("ทั้งหมด");
  const [previewItem, setPreviewItem] = useState<NewsItem | null>(null);

  useLayoutEffect(() => {
    return () => setPreviewItem(null);
  }, []);

  useEffect(() => {
    if (!previewItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewItem(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewItem]);

  const filteredItems =
    selectedCategory === "ทั้งหมด"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
      {/* แถบตัวกรองหมวดหมู่ข่าว */}
      {showFilters && (
        <div
          role="tablist"
          aria-label="กรองข่าวตามหมวดหมู่"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {(["ทั้งหมด", ...NEWS_CATEGORIES] as const).map((category) => {
            const count =
              category === "ทั้งหมด"
                ? items.length
                : items.filter((item) => item.category === category).length;
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "bg-navy-900 text-white shadow-xs dark:bg-medical-600"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-medical-500/50 hover:text-navy-900 dark:border-dark-border dark:bg-dark-surface dark:text-slate-300 dark:hover:border-medical-400/50 dark:hover:text-white"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] ${
                    active
                      ? "bg-white/15 text-medical-200 dark:text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-dark-elevated dark:text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* ตารางการ์ดข่าวสาร */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-dark-border dark:bg-dark-surface dark:text-slate-400">
          ยังไม่มีข่าวสารในหมวดหมู่นี้
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const imageCount = countEmbeddedImages(item.content, item.gallery);
            return (
            <article
              key={item.slug}
              className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50"
            >
              <Link href={`/news/${item.slug}`} className="block">
                <CoverArtwork
                  src={item.coverImage}
                  alt={item.title}
                  badge={item.category}
                  code={item.isUrgent ? "ALERT" : undefined}
                  theme={item.accentTheme}
                />
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <CalendarIcon className="h-3.5 w-3.5 text-medical-600 dark:text-medical-400" />
                    <time dateTime={item.publishedAt}>
                      {item.publishedAtLabel}
                    </time>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5 text-slate-400" />
                    <span>{item.readTime}</span>
                  </span>
                  {imageCount > 0 && (
                    <span className="inline-flex items-center gap-1 text-medical-700 dark:text-medical-400">
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span>{imageCount} ภาพ</span>
                    </span>
                  )}
                  {item.isUrgent && (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/35">
                      สำคัญ
                    </span>
                  )}
                </div>

                <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                  <Link href={`/news/${item.slug}`}>{item.title}</Link>
                </h3>

                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-dark-border">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-medical-500/35 bg-medical-50/75 px-3 py-1.5 text-xs font-semibold text-medical-700 transition-colors hover:bg-medical-100/80 hover:text-navy-900 dark:border-medical-500/35 dark:bg-medical-600/15 dark:text-medical-300 dark:hover:bg-medical-600/25 dark:hover:text-white"
                  >
                    <EyeIcon className="h-3.5 w-3.5" />
                    <span>พรีวิวข่าว</span>
                  </button>

                  <Link
                    href={`/news/${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 transition-colors hover:text-medical-700 dark:text-slate-200 dark:hover:text-medical-300"
                  >
                    อ่านข่าวเต็ม
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      )}

      {/* หน้าต่างพรีวิวข่าวสารแบบรวดเร็ว (เรนเดอร์ผ่าน Portal บน document.body เพื่อกึ่งกลางหน้าจอเสมอ) */}
      {previewItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="news-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <div
              aria-hidden="true"
              onClick={() => setPreviewItem(null)}
              className="animate-backdrop fixed inset-0 bg-navy-950/70 backdrop-blur-xs"
            />

            <div className="animate-modal-panel relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-dark-border dark:bg-dark-surface">
              <div className="relative">
                <CoverArtwork
                  src={previewItem.coverImage}
                  alt={previewItem.title}
                  badge={previewItem.category}
                  code="QUICK PREVIEW"
                  theme={previewItem.accentTheme}
                  aspectClassName="aspect-[21/9]"
                />
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="ปิดหน้าต่างพรีวิวข่าว"
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-950/70 text-white backdrop-blur-xs transition-colors hover:bg-navy-900"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-y-auto p-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <CalendarIcon className="h-3.5 w-3.5 text-medical-600 dark:text-medical-400" />
                    <time dateTime={previewItem.publishedAt}>
                      {previewItem.publishedAtLabel}
                    </time>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ClockIcon className="h-3.5 w-3.5 text-slate-400" />
                    <span>เวลาอ่าน {previewItem.readTime}</span>
                  </span>
                  <span>โดย {previewItem.author}</span>
                </div>

                <h3
                  id="news-preview-title"
                  className="mt-3 text-xl font-bold leading-snug text-navy-900 dark:text-slate-100"
                >
                  {previewItem.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {previewItem.excerpt}
                </p>

                <div className="mt-5 rounded-xl border border-medical-200/80 bg-medical-50/60 p-4 dark:border-medical-500/30 dark:bg-medical-600/12">
                  <p className="text-xs font-semibold text-navy-900 dark:text-medical-300">
                    สรุปประเด็นสำคัญ
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {previewItem.previewHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-medical-600 dark:text-medical-400" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  <TagIcon className="mr-1 h-3.5 w-3.5 text-slate-400" />
                  {previewItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:bg-dark-elevated dark:text-slate-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-6 py-4 dark:border-dark-border dark:bg-dark-elevated/70">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-dark-border dark:bg-dark-surface dark:text-slate-300 dark:hover:bg-navy-800"
                >
                  ปิดหน้าต่าง
                </button>
                <Link
                  href={`/news/${previewItem.slug}`}
                  onNavigate={() => setPreviewItem(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-medical-600 dark:hover:bg-medical-500"
                >
                  เปิดอ่านข่าวฉบับเต็ม
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
