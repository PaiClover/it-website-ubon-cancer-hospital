"use client";

import { useState } from "react";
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
import { ArrowRightIcon } from "@/components/ui/Icons";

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

  const filteredItems =
    selectedCategory === "ทั้งหมด"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div>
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
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] sm:gap-2 sm:text-xs">
                    <span
                      className={`font-semibold ${STATUS_TEXT_CLASS[project.status]}`}
                    >
                      {project.status}
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500 sm:gap-2 sm:text-[11px] dark:text-slate-400">
                      <span className="hidden sm:inline">{project.code}</span>
                      <span aria-hidden="true" className="hidden sm:inline">
                        ·
                      </span>
                      <span>ปี {project.year}</span>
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
                    </div>
                  </div>

                  <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-3 sm:text-lg md:text-xl dark:text-slate-100 dark:group-hover:text-medical-300">
                    <Link href={`/portfolio/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 sm:mt-2.5 sm:line-clamp-3 sm:flex-none sm:text-sm dark:text-slate-300">
                    {project.summary}
                  </p>

                  {project.outcomes[0] && (
                    <p className="mt-4 hidden border-l-2 border-medical-500/60 pl-3 text-xs leading-relaxed text-slate-700 sm:block dark:border-medical-400/60 dark:text-slate-300">
                      <span className="line-clamp-2">{project.outcomes[0]}</span>
                    </p>
                  )}

                  <p className="mt-4 hidden font-mono text-[11px] leading-relaxed text-slate-500 sm:block sm:flex-1 dark:text-slate-400">
                    {project.techStack.slice(0, 3).join(" · ")}
                    {project.techStack.length > 3
                      ? ` · +${project.techStack.length - 3}`
                      : ""}
                  </p>

                  <div className="mt-4 border-t border-slate-200/80 pt-3 sm:mt-6 sm:pt-4 dark:border-dark-border">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-medical-600 transition-colors hover:text-navy-900 sm:gap-1.5 sm:text-xs dark:text-medical-300 dark:hover:text-white"
                    >
                      <span>
                        ดูรายละเอียด
                        <span className="hidden sm:inline">ผลงานและผลลัพธ์</span>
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
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span
                      className={`font-semibold ${STATUS_TEXT_CLASS[project.status]}`}
                    >
                      {project.status}
                    </span>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{project.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>ปี {project.year}</span>
                      {imageCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{imageCount} ภาพ</span>
                        </>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:text-xl dark:text-slate-100 dark:group-hover:text-medical-300">
                    <Link href={`/portfolio/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>

                  {project.outcomes[0] && (
                    <p className="mt-4 border-l-2 border-medical-500/60 pl-3 text-xs leading-relaxed text-slate-700 dark:border-medical-400/60 dark:text-slate-300">
                      <span className="line-clamp-2">{project.outcomes[0]}</span>
                    </p>
                  )}

                  <p className="mt-4 flex-1 font-mono text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                    {project.techStack.slice(0, 3).join(" · ")}
                    {project.techStack.length > 3
                      ? ` · +${project.techStack.length - 3}`
                      : ""}
                  </p>

                  <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-dark-border">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-medical-600 transition-colors hover:text-navy-900 dark:text-medical-300 dark:hover:text-white"
                    >
                      <span>ดูรายละเอียดผลงานและผลลัพธ์</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
