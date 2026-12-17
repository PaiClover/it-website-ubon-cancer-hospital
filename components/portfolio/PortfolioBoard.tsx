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
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ImageIcon,
  SparklesIcon,
} from "@/components/ui/Icons";

interface PortfolioBoardProps {
  items: readonly PortfolioItem[];
  showFilters?: boolean;
}

const STATUS_BADGE_CLASS: Record<PortfolioStatus, string> = {
  โครงการเด่น:
    "bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35",
  เปิดใช้งานจริง:
    "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/35",
  พัฒนาต่อเนื่อง:
    "bg-chocolate-brown-900/65 text-chocolate-brown-400 ring-1 ring-chocolate-brown-800 dark:bg-chocolate-brown-500/20 dark:text-chocolate-brown-700 dark:ring-chocolate-brown-600/35",
};

export function PortfolioBoard({
  items,
  showFilters = false,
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
          className="mb-8 flex flex-wrap items-center gap-2"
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

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-dark-border dark:bg-dark-surface dark:text-slate-400">
          ยังไม่มีรายการผลงานในหมวดหมู่นี้
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((project) => {
            const imageCount = countEmbeddedImages(
              project.details,
              project.gallery
            );
            return (
            <article
              key={project.slug}
              className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50"
            >
              <Link href={`/portfolio/${project.slug}`} className="block">
                <CoverArtwork
                  src={project.coverImage}
                  alt={project.title}
                  badge={project.category}
                  code={`${project.code} · ${project.year}`}
                  theme={project.accentTheme}
                />
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE_CLASS[project.status]}`}
                  >
                    {project.status === "โครงการเด่น" && (
                      <SparklesIcon className="h-3 w-3" />
                    )}
                    {project.status}
                  </span>
                  <div className="flex items-center gap-2.5 text-xs text-slate-400">
                    {imageCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-medical-700 dark:text-medical-400">
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>{imageCount} ภาพ</span>
                      </span>
                    )}
                    <span className="font-mono">ปี {project.year}</span>
                  </div>
                </div>

                <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                  <Link href={`/portfolio/${project.slug}`}>
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                {project.outcomes[0] && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:bg-dark-elevated/80 dark:text-slate-300">
                    <CheckCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-medical-600 dark:text-medical-400" />
                    <span className="line-clamp-2">{project.outcomes[0]}</span>
                  </div>
                )}

                <div className="mt-4 flex flex-1 flex-wrap content-end gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-navy-50 px-2 py-0.5 font-mono text-[11px] font-medium text-navy-800 dark:bg-dark-elevated dark:text-medical-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-500 dark:bg-dark-elevated/70 dark:text-slate-400">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3.5 dark:border-dark-border">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical-700 transition-colors hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
                  >
                    ดูรายละเอียดผลงานและผลลัพธ์
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
