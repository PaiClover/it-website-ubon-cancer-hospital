"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

interface EditorialPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
  className?: string;
}

type PageToken = number | "ellipsis-left" | "ellipsis-right";

function buildPageTokens(currentPage: number, totalPages: number): PageToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  const tokens: PageToken[] = [1];
  const windowStart = Math.max(2, currentPage - 1);
  const windowEnd = Math.min(totalPages - 1, currentPage + 1);

  if (windowStart > 2) {
    tokens.push("ellipsis-left");
  }

  for (let page = windowStart; page <= windowEnd; page += 1) {
    tokens.push(page);
  }

  if (windowEnd < totalPages - 1) {
    tokens.push("ellipsis-right");
  }

  tokens.push(totalPages);
  return tokens;
}

/**
 * แถบแบ่งหน้า (Pagination) สไตล์นิตยสารมินิมอล ไร้การ์ด ไร้กรอบกล่อง ไร้เงา
 * คั่นด้วยเส้นแนวนอนบางและไฮไลต์หน้าปัจจุบันด้วยเส้นใต้สี Amber Glow
 */
export function EditorialPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  itemLabel = "รายการ",
  className = "mt-10 border-t border-slate-200 pt-6 sm:mt-12 sm:pt-7 dark:border-dark-border",
}: EditorialPaginationProps) {
  if (totalPages <= 1 || totalItems === 0) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);
  const tokens = buildPageTokens(currentPage, totalPages);

  return (
    <nav
      aria-label="การแบ่งหน้ารายการ"
      className={`flex flex-col items-center justify-between gap-4 sm:flex-row sm:gap-5 ${className}`}
    >
      {/* สรุปลำดับรายการที่กำลังแสดง */}
      <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
        แสดง{" "}
        <span className="font-bold text-navy-900 dark:text-slate-100">
          {startItem}–{endItem}
        </span>{" "}
        จากทั้งหมด{" "}
        <span className="font-bold text-medical-600 dark:text-medical-300">
          {totalItems}
        </span>{" "}
        {itemLabel}
      </p>

      {/* ปุ่มก่อนหน้า · เลขหน้า · ปุ่มถัดไป */}
      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label="ไปหน้าก่อนหน้า"
          className="group inline-flex cursor-pointer items-center gap-1 border-b border-transparent pb-1 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-transparent disabled:hover:text-navy-900 sm:text-sm dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300 dark:disabled:hover:text-slate-200"
        >
          <ChevronLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-disabled:translate-x-0" />
          <span className="hidden sm:inline">ก่อนหน้า</span>
        </button>

        <ol className="flex items-center gap-1 sm:gap-1.5">
          {tokens.map((token) => {
            if (typeof token !== "number") {
              return (
                <li
                  key={token}
                  aria-hidden="true"
                  className="px-1.5 pb-1 text-xs text-slate-400 sm:text-sm dark:text-slate-500"
                >
                  …
                </li>
              );
            }

            const isCurrent = token === currentPage;
            return (
              <li key={token}>
                <button
                  type="button"
                  onClick={() => onPageChange(token)}
                  aria-label={`ไปหน้าที่ ${token}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`min-w-8 cursor-pointer border-b-2 px-2 pb-1 text-center text-xs transition-colors sm:text-sm ${
                    isCurrent
                      ? "border-amber-glow-500 font-bold text-medical-600 dark:text-medical-300"
                      : "border-transparent font-medium text-slate-500 hover:border-slate-300 hover:text-navy-900 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-white"
                  }`}
                >
                  {token}
                </button>
              </li>
            );
          })}
        </ol>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label="ไปหน้าถัดไป"
          className="group inline-flex cursor-pointer items-center gap-1 border-b border-transparent pb-1 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-transparent disabled:hover:text-navy-900 sm:text-sm dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300 dark:disabled:hover:text-slate-200"
        >
          <span className="hidden sm:inline">ถัดไป</span>
          <ChevronRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-disabled:translate-x-0" />
        </button>
      </div>
    </nav>
  );
}
