"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioItem,
  type PortfolioStatus,
} from "@/data/portfolio";
import { countEmbeddedImages } from "@/data/media";
import { CoverArtwork } from "@/components/ui/CoverArtwork";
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
}

const STATUS_TEXT_CLASS: Record<PortfolioStatus, string> = {
  โครงการเด่น: "text-amber-glow-300 dark:text-amber-glow-500",
  เปิดใช้งานจริง: "text-light-sea-green-300 dark:text-light-sea-green-500",
  พัฒนาต่อเนื่อง: "text-honey-bronze-200 dark:text-honey-bronze-500",
};

export function PortfolioBoard({
  items,
  showFilters = false,
  layout = "grid",
}: PortfolioBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    PortfolioCategory | "ทั้งหมด"
  >("ทั้งหมด");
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

  return (
    <div>
      {/* แถบตัวกรองหมวดหมู่ผลงานแบบเส้นคั่นแนวนอน (ไม่มีกล่องแคปซูล) */}
      {showFilters && (
        <div
          role="tablist"
          aria-label="กรองผลงานตามหมวดหมู่"
          className="mb-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-200 dark:border-dark-border"
        >
          {(["ทั้งหมด", ...PORTFOLIO_CATEGORIES] as const).map((category) => {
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
                className={`relative -mb-px inline-flex items-baseline gap-1.5 border-b-2 pb-3 text-sm transition-colors ${
                  active
                    ? "border-medical-600 font-bold text-medical-600 dark:border-medical-300 dark:text-medical-300"
                    : "border-transparent font-medium text-slate-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                <span>{category}</span>
                <span className="font-mono text-[11px] opacity-75">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* รายการผลงานสไตล์คอลัมน์นิตยสารเดียวกับข่าวสาร (ไร้การ์ด ไร้เงา แบ่งด้วยพื้นที่ว่างและเส้นคั่นบาง) */}
      {filteredItems.length === 0 ? (
        <p className="border-y border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
          ยังไม่มีรายการผลงานในหมวดหมู่นี้
        </p>
      ) : layout === "slider" ? (
        <EditorialSlider ariaLabel="สไลเดอร์บอร์ดแสดงผลงานและนวัตกรรม IT">
          {filteredItems.map((project) => {
            const imageCount = countEmbeddedImages(
              project.details,
              project.gallery
            );
            return (
              <article
                key={project.slug}
                className="group flex h-full flex-col border-b border-slate-200 pb-5 sm:pb-8 dark:border-dark-border"
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group/cover block"
                >
                  <CoverArtwork
                    src={project.coverImage}
                    alt={project.title}
                    badge={project.category}
                    code={`${project.code} · ${project.year}`}
                    theme={project.accentTheme}
                    hoverLabel="อ่านรายละเอียด"
                  />
                </Link>

                <div className="mt-3 flex flex-1 flex-col sm:mt-5">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500 sm:gap-x-2.5 sm:gap-y-1 sm:text-xs dark:text-slate-400">
                    <span className="font-semibold text-medical-600 dark:text-medical-400">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>ปี {project.year}</span>
                    <span aria-hidden="true" className="hidden sm:inline">
                      ·
                    </span>
                    <span className="hidden font-mono sm:inline">
                      {project.code}
                    </span>
                    {imageCount > 0 && (
                      <>
                        <span aria-hidden="true" className="hidden sm:inline">
                          ·
                        </span>
                        <span className="hidden sm:inline">
                          {imageCount} ภาพ
                        </span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-bold ${STATUS_TEXT_CLASS[project.status]}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-3 sm:text-lg md:text-xl dark:text-slate-100 dark:group-hover:text-medical-300">
                    <Link href={`/portfolio/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 sm:mt-3 sm:line-clamp-3 sm:text-sm dark:text-slate-300">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 border-t border-slate-200/80 pt-3 sm:mt-6 sm:gap-4 sm:pt-4 dark:border-dark-border">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(project)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline sm:gap-1.5 sm:text-xs dark:text-slate-300 dark:hover:text-medical-300"
                    >
                      <EyeIcon className="h-3.5 w-3.5" />
                      <span>
                        พรีวิว<span className="hidden sm:inline">ผลงาน</span>
                      </span>
                    </button>

                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-navy-900 transition-colors hover:text-medical-600 sm:gap-1.5 sm:text-xs dark:text-slate-100 dark:hover:text-medical-300"
                    >
                      <span>
                        ดู<span className="hidden sm:inline">ผลงานเต็ม</span>
                      </span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </EditorialSlider>
      ) : (
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((project) => {
            const imageCount = countEmbeddedImages(
              project.details,
              project.gallery
            );
            return (
              <article
                key={project.slug}
                className="group flex flex-col border-b border-slate-200 pb-8 dark:border-dark-border"
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group/cover block"
                >
                  <CoverArtwork
                    src={project.coverImage}
                    alt={project.title}
                    badge={project.category}
                    code={`${project.code} · ${project.year}`}
                    theme={project.accentTheme}
                    hoverLabel="อ่านรายละเอียด"
                  />
                </Link>

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-medical-600 dark:text-medical-400">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>ปี {project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{project.code}</span>
                    {imageCount > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{imageCount} ภาพ</span>
                      </>
                    )}
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-bold ${STATUS_TEXT_CLASS[project.status]}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:text-xl dark:text-slate-100 dark:group-hover:text-medical-300">
                    <Link href={`/portfolio/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-dark-border">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline dark:text-slate-300 dark:hover:text-medical-300"
                    >
                      <EyeIcon className="h-3.5 w-3.5" />
                      <span>พรีวิวผลงาน</span>
                    </button>

                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-navy-900 transition-colors hover:text-medical-600 dark:text-slate-100 dark:hover:text-medical-300"
                    >
                      <span>ดูผลงานเต็ม</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* หน้าต่างพรีวิวผลงานแบบแผ่นนิตยสารเรียบเหมือนข่าวสาร (ไร้เงา ไร้กรอบมน แบ่งด้วยเส้นคั่นบาง) */}
      {previewItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          >
            <div
              aria-hidden="true"
              onClick={() => setPreviewItem(null)}
              className="animate-backdrop fixed inset-0 bg-navy-950/75"
            />

            <div className="animate-modal-panel relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border-y-2 border-navy-900 bg-canvas dark:border-medical-400/60 dark:bg-dark-canvas">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 sm:px-8 dark:border-dark-border">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                  Quick Preview · {previewItem.category}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="ปิดหน้าต่างพรีวิวผลงาน"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
                >
                  <span>ปิด</span>
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
                <CoverArtwork
                  src={previewItem.coverImage}
                  alt={previewItem.title}
                  badge={previewItem.category}
                  code={`${previewItem.code} · ปี ${previewItem.year}`}
                  theme={previewItem.accentTheme}
                  aspectClassName="aspect-[21/9]"
                />

                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono font-semibold">
                    {previewItem.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>ปี พ.ศ. {previewItem.year}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`font-semibold ${STATUS_TEXT_CLASS[previewItem.status]}`}
                  >
                    {previewItem.status}
                  </span>
                </div>

                <h3
                  id="portfolio-preview-title"
                  className="mt-3 text-2xl font-bold leading-snug tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100"
                >
                  {previewItem.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                  {previewItem.summary}
                </p>

                <div className="mt-7 border-y border-slate-200 py-5 dark:border-dark-border">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                    Key Outcomes — ผลลัพธ์และประโยชน์ที่เกิดขึ้น
                  </p>
                  <ul className="mt-3.5 space-y-2.5">
                    {previewItem.outcomes.map((outcome, idx) => (
                      <li
                        key={outcome}
                        className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                      >
                        <span className="font-mono text-xs font-semibold text-medical-600 dark:text-medical-400">
                          0{idx + 1}
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {previewItem.techStack.map((tech) => (
                    <span key={tech}>#{tech}</span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-6 py-4 sm:px-8 dark:border-dark-border">
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="text-xs font-semibold text-slate-500 transition-colors hover:text-navy-900 dark:text-slate-400 dark:hover:text-white"
                >
                  ปิดหน้าต่าง
                </button>
                <Link
                  href={`/portfolio/${previewItem.slug}`}
                  onNavigate={() => setPreviewItem(null)}
                  className="group inline-flex items-center gap-2 border-b-2 border-medical-600 pb-0.5 text-sm font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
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
