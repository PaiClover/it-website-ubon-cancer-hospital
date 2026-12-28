"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PR_MEDIA_CATEGORIES,
  type PrMediaCategory,
  type PrMediaItem,
} from "@/data/pr-media";
import { CategoryFilterTabs } from "@/components/ui/CategoryFilterTabs";
import { EditorialPagination } from "@/components/ui/EditorialPagination";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import { PureImageViewer } from "@/components/media/ImageLightbox";
import { ArrowRightIcon, ZoomInIcon } from "@/components/ui/Icons";

interface PrMediaBoardProps {
  items: readonly PrMediaItem[];
  showFilters?: boolean;
  /** รูปแบบการจัดวาง: ตารางคอลัมน์ (grid) หรือแถบสไลเดอร์เลื่อนซ้าย-ขวา (slider) */
  layout?: "grid" | "slider";
  /** จำนวนสื่อประชาสัมพันธ์ต่อหน้าในโหมดตาราง (grid) */
  pageSize?: number;
}

export function PrMediaBoard({
  items,
  showFilters = false,
  layout = "grid",
  pageSize = 6,
}: PrMediaBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    PrMediaCategory | "ทั้งหมด"
  >("ทั้งหมด");
  const [currentPage, setCurrentPage] = useState(1);
  const [previewItem, setPreviewItem] = useState<PrMediaItem | null>(null);

  // ปิดตัวแสดงรูปภาพอัตโนมัติเมื่อซ่อนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setPreviewItem(null);
  }, []);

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

  const renderItem = (item: PrMediaItem, isSlider: boolean) => {
    const isSvg = item.imageUrl.toLowerCase().endsWith(".svg");
    const detailHref = `/pr-media/${item.id}`;

    return (
      <article
        key={item.id}
        className={`group flex flex-col border-b border-slate-200 pb-5 sm:pb-7 lg:pb-8 dark:border-dark-border ${
          isSlider ? "h-full" : ""
        }`}
      >
        {/* ภาพโปสเตอร์สื่อประชาสัมพันธ์แบบเต็มรูปไม่ครอป สัดส่วน A4 (ใช้ลิงก์เพื่อให้ลากเมาส์ปัดสไลเดอร์ได้ลื่น) */}
        <a
          href={item.imageUrl}
          onClick={(event) => {
            event.preventDefault();
            setPreviewItem(item);
          }}
          aria-label={`คลิกเพื่อดูรูปภาพ ${item.title}`}
          className="group/media relative isolate block aspect-[210/297] w-full cursor-zoom-in overflow-hidden rounded-lg bg-slate-50 sm:rounded-xl dark:bg-dark-surface"
        >
          <span className="absolute inset-0 flex items-center justify-center">
            <Image
              src={item.imageUrl}
              alt={item.title}
              width={1200}
              height={1697}
              sizes={
                isSlider
                  ? "(max-width: 1024px) 50vw, 33vw"
                  : "(max-width: 768px) 50vw, 33vw"
              }
              unoptimized={isSvg}
              className="h-auto max-h-full w-auto max-w-full shrink-0 rounded-lg object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.03] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.03] group-active/media:blur-[3px] sm:rounded-xl"
            />
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100 group-focus-visible/media:opacity-100 group-active/media:opacity-100"
          >
            <ZoomInIcon className="h-5 w-5 translate-y-1.5 transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:h-6 sm:w-6" />
            <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-[11px] font-semibold tracking-wide transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:text-xs">
              คลิกเพื่อดูรูปภาพ
            </span>
          </span>
        </a>

        <div className="mt-3 flex flex-1 flex-col sm:mt-4 lg:mt-5">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
            <span className="font-semibold text-medical-600 dark:text-medical-400">
              {item.category}
            </span>
            <time dateTime={item.publishedAt}>
              {item.publishedAtLabel}
            </time>
          </div>

          <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-2.5 sm:text-base lg:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
            <Link href={detailHref}>{item.title}</Link>
          </h3>

          <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-relaxed text-slate-600 sm:mt-2 sm:line-clamp-3 sm:text-sm dark:text-slate-300">
            {item.description}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pt-1 sm:mt-5 sm:gap-4">
            <button
              type="button"
              onClick={() => setPreviewItem(item)}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline sm:gap-1.5 sm:text-[13px] dark:text-slate-300 dark:hover:text-medical-300"
            >
              <ZoomInIcon className="h-3.5 w-3.5 shrink-0" />
              <span>ดูภาพเต็ม</span>
            </button>

            <Link
              href={detailHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 transition-colors hover:text-medical-600 sm:gap-1.5 sm:text-[13px] dark:text-slate-100 dark:hover:text-medical-300"
            >
              <span>
                ดู<span className="hidden sm:inline">รายละเอียด</span>
              </span>
              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div ref={boardRef} className="scroll-mt-24">
      {/* แถบตัวกรองหมวดหมู่แบบเส้นคั่นแนวนอน พร้อมลูกศรเลื่อนซ้าย-ขวาและลากเมาส์ */}
      {showFilters && (
        <CategoryFilterTabs
          ariaLabel="กรองสื่อประชาสัมพันธ์ตามหมวดหมู่"
          selected={selectedCategory}
          onSelect={(category) => {
            setSelectedCategory(category);
            setCurrentPage(1);
          }}
          options={(["ทั้งหมด", ...PR_MEDIA_CATEGORIES] as const).map(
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

      {filteredItems.length === 0 ? (
        <p className="border-y border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
          ยังไม่มีสื่อประชาสัมพันธ์ในหมวดหมู่นี้
        </p>
      ) : layout === "slider" ? (
        <EditorialSlider ariaLabel="สไลเดอร์สื่อประชาสัมพันธ์">
          {filteredItems.map((item) => renderItem(item, true))}
        </EditorialSlider>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-7 sm:gap-y-11 md:grid-cols-3 md:gap-x-8 md:gap-y-12 lg:gap-x-10 lg:gap-y-14">
            {visibleGridItems.map((item) => renderItem(item, false))}
          </div>

          <EditorialPagination
            currentPage={safePage}
            totalPages={totalPages}
            totalItems={filteredItems.length}
            pageSize={pageSize}
            onPageChange={handlePageChange}
            itemLabel="รายการ"
          />
        </>
      )}

      {/* แสดงเฉพาะตัวรูปภาพขนาดเต็ม ไร้กรอบหน้าต่างพรีวิว */}
      <PureImageViewer
        image={
          previewItem
            ? { src: previewItem.imageUrl, alt: previewItem.title }
            : null
        }
        displayMode="poster"
        onClose={() => setPreviewItem(null)}
      />
    </div>
  );
}
