"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";
import { CoverArtwork } from "@/components/ui/CoverArtwork";
import { CategoryFilterTabs } from "@/components/ui/CategoryFilterTabs";
import { EditorialPagination } from "@/components/ui/EditorialPagination";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import {
  ArrowRightIcon,
  CloseIcon,
  EyeIcon,
} from "@/components/ui/Icons";

interface PortfolioBoardProps {
  items: readonly PortfolioItem[];
  showFilters?: boolean;
  /** รูปแบบการจัดวาง: ตารางคอลัมน์ (grid) หรือแถบสไลเดอร์เลื่อนซ้าย-ขวา (slider) */
  layout?: "grid" | "slider";
  /** จำนวนผลงานต่อหน้าในโหมดตาราง (grid) */
  pageSize?: number;
}

export function PortfolioBoard({
  items,
  showFilters = false,
  layout = "grid",
  pageSize = 6,
}: PortfolioBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    PortfolioCategory | "ทั้งหมด"
  >("ทั้งหมด");
  const [currentPage, setCurrentPage] = useState(1);
  const [previewItem, setPreviewItem] = useState<PortfolioItem | null>(null);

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

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const visibleGridItems = filteredItems.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    boardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={boardRef} className="scroll-mt-24">
      {/* แถบตัวกรองหมวดหมู่ผลงานแบบเส้นคั่นแนวนอน พร้อมลูกศรเลื่อนซ้าย-ขวาและลากเมาส์ */}
      {showFilters && (
        <CategoryFilterTabs
          ariaLabel="กรองผลงานตามหมวดหมู่"
          selected={selectedCategory}
          onSelect={(category) => {
            setSelectedCategory(category);
            setCurrentPage(1);
          }}
          options={(["ทั้งหมด", ...PORTFOLIO_CATEGORIES] as const).map(
            (category) => ({
              value: category,
              label: category,
              count:
                category === "ทั้งหมด"
                  ? items.length
                  : items.filter((item) => item.category === category).length,
            })
          )}
        />
      )}

      {/* รายการผลงานสไตล์คอลัมน์นิตยสารเดียวกับข่าวสาร (ไร้การ์ด ไร้เงา แบ่งด้วยพื้นที่ว่างและเส้นคั่นบาง) */}
      {filteredItems.length === 0 ? (
        <p className="border-y border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
          ยังไม่มีรายการผลงานในหมวดหมู่นี้
        </p>
      ) : layout === "slider" ? (
        <EditorialSlider
          key={selectedCategory}
          ariaLabel="สไลเดอร์ผลงานและนวัตกรรม"
        >
          {filteredItems.map((project) => (
            <article
              key={project.slug}
              className="group flex h-full flex-col border-b border-slate-200 pb-5 sm:pb-8 dark:border-dark-border"
            >
              <Link
                href={`/portfolio/${project.slug}`}
                className="group/cover block rounded-lg sm:rounded-xl"
              >
                <CoverArtwork
                  src={project.coverImage}
                  alt={project.title}
                  badge={project.category}
                  theme={project.accentTheme}
                  hoverLabel="อ่านรายละเอียด"
                />
              </Link>

              <div className="mt-3 flex flex-1 flex-col sm:mt-5">
                <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500 sm:gap-x-2.5 sm:gap-y-1 sm:text-[13px] dark:text-slate-400">
                  <span className="font-semibold text-medical-600 dark:text-medical-400">
                    {project.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={project.publishedAt}>
                    {project.publishedAtLabel}
                  </time>
                  {project.status && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-amber-glow-300 dark:text-amber-glow-500">
                        {project.status}
                      </span>
                    </>
                  )}
                </div>

                <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-3 sm:text-lg md:text-xl dark:text-slate-100 dark:group-hover:text-medical-300">
                  <Link href={`/portfolio/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-relaxed text-slate-600 sm:mt-2.5 sm:line-clamp-3 sm:text-sm dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pt-1 sm:mt-5 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(project)}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline sm:gap-1.5 sm:text-[13px] dark:text-slate-300 dark:hover:text-medical-300"
                  >
                    <EyeIcon className="h-3.5 w-3.5" />
                    <span>
                      พรีวิว<span className="hidden sm:inline">ผลงาน</span>
                    </span>
                  </button>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 transition-colors hover:text-medical-600 sm:gap-1.5 sm:text-[13px] dark:text-slate-100 dark:hover:text-medical-300"
                  >
                    <span>
                      ดู<span className="hidden sm:inline">ผลงานเต็ม</span>
                    </span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </EditorialSlider>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-x-7 gap-y-9 sm:grid-cols-2 sm:gap-y-11 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
            {visibleGridItems.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col border-b border-slate-200 pb-6 sm:pb-8 dark:border-dark-border"
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group/cover block rounded-lg sm:rounded-xl"
                >
                  <CoverArtwork
                    src={project.coverImage}
                    alt={project.title}
                    badge={project.category}
                    theme={project.accentTheme}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    hoverLabel="อ่านรายละเอียด"
                  />
                </Link>

                <div className="mt-4 flex flex-1 flex-col sm:mt-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 sm:gap-x-2.5 sm:text-[13px] dark:text-slate-400">
                    <span className="font-semibold text-medical-600 dark:text-medical-400">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={project.publishedAt}>
                      {project.publishedAtLabel}
                    </time>
                    {project.status && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-amber-glow-300 dark:text-amber-glow-500">
                          {project.status}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2.5 line-clamp-2 text-base font-semibold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-3 sm:text-lg lg:text-xl dark:text-slate-100 dark:group-hover:text-medical-300">
                    <Link href={`/portfolio/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 line-clamp-2 flex-1 text-[13px] leading-relaxed text-slate-600 sm:mt-2.5 sm:line-clamp-3 sm:text-sm dark:text-slate-300">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 pt-1 sm:mt-6">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline sm:text-[13px] dark:text-slate-300 dark:hover:text-medical-300"
                    >
                      <EyeIcon className="h-3.5 w-3.5" />
                      <span>พรีวิวผลงาน</span>
                    </button>

                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 transition-colors hover:text-medical-600 sm:text-[13px] dark:text-slate-100 dark:hover:text-medical-300"
                    >
                      <span>ดูผลงานเต็ม</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <EditorialPagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filteredItems.length}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            itemLabel="ผลงาน"
          />
        </>
      )}

      {/* หน้าต่างพรีวิวผลงานแบบแผ่นนิตยสารเรียบ มุมโค้งมน ไร้เงา แบ่งด้วยเส้นคั่นบาง */}
      {previewItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8"
          >
            <div
              aria-hidden="true"
              onClick={() => setPreviewItem(null)}
              className="animate-backdrop fixed inset-0 bg-navy-950/75"
            />

            <div className="animate-modal-panel relative z-10 flex max-h-[90svh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas sm:rounded-2xl dark:border-white/20 dark:bg-dark-canvas">
              <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-4 py-3.5 sm:px-8 sm:py-4 dark:border-dark-border">
                <span className="truncate text-xs font-semibold text-medical-600 dark:text-medical-400">
                  Quick Preview · {previewItem.category}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="ปิดหน้าต่างพรีวิวผลงาน"
                  className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
                >
                  <span>ปิด</span>
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="editorial-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-8 sm:py-8">
                <CoverArtwork
                  src={previewItem.coverImage}
                  alt={previewItem.title}
                  badge={previewItem.category}
                  code="QUICK PREVIEW"
                  theme={previewItem.accentTheme}
                  aspectClassName="aspect-[16/9]"
                  sizes="(max-width: 768px) 100vw, 768px"
                />

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 sm:mt-6 sm:gap-x-3 dark:text-slate-400">
                  <time dateTime={previewItem.publishedAt}>
                    {previewItem.publishedAtLabel}
                  </time>
                  {previewItem.status && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-amber-glow-300 dark:text-amber-glow-500">
                        {previewItem.status}
                      </span>
                    </>
                  )}
                </div>

                <h3
                  id="portfolio-preview-title"
                  className="mt-2.5 text-xl font-bold leading-[1.34] tracking-tight text-navy-900 sm:mt-3 sm:text-2xl lg:text-3xl dark:text-slate-100"
                >
                  {previewItem.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:mt-4 sm:text-base dark:text-slate-300">
                  {previewItem.summary}
                </p>

                <div className="mt-6 border-y border-slate-200 py-4 sm:mt-7 sm:py-5 dark:border-dark-border">
                  <p className="text-sm font-bold text-medical-600 dark:text-medical-400">
                    ผลลัพธ์และประโยชน์ที่เกิดขึ้น
                  </p>
                  <ul className="mt-3 space-y-2 sm:mt-3.5 sm:space-y-2.5">
                    {previewItem.outcomes.map((outcome, idx) => (
                      <li
                        key={outcome}
                        className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                      >
                        <span className="text-xs font-semibold text-medical-600 dark:text-medical-400">
                          0{idx + 1}
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3.5 sm:px-8 sm:py-4 dark:border-dark-border">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="cursor-pointer rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-navy-900 sm:text-sm dark:border-white/20 dark:text-slate-200 dark:hover:border-white/40 dark:hover:text-white"
                >
                  ปิดหน้าต่าง
                </button>
                <Link
                  href={`/portfolio/${previewItem.slug}`}
                  onNavigate={() => setPreviewItem(null)}
                  className="group inline-flex items-center gap-2 rounded-lg bg-medical-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-medical-700 sm:px-5 sm:text-sm dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
                >
                  <span>เปิดดูผลงานฉบับเต็ม</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
