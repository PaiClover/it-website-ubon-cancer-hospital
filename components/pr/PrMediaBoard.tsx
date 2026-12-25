"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PR_MEDIA_CATEGORIES,
  type PrMediaCategory,
  type PrMediaItem,
} from "@/data/pr-media";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import { PureImageViewer } from "@/components/media/ImageLightbox";
import { ArrowRightIcon, ZoomInIcon } from "@/components/ui/Icons";

interface PrMediaBoardProps {
  items: readonly PrMediaItem[];
  showFilters?: boolean;
  /** รูปแบบการจัดวาง: ตารางคอลัมน์ (grid) หรือแถบสไลเดอร์เลื่อนซ้าย-ขวา (slider) */
  layout?: "grid" | "slider";
}

export function PrMediaBoard({
  items,
  showFilters = false,
  layout = "grid",
}: PrMediaBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    PrMediaCategory | "ทั้งหมด"
  >("ทั้งหมด");
  const [previewItem, setPreviewItem] = useState<PrMediaItem | null>(null);

  // ปิดตัวแสดงรูปภาพอัตโนมัติเมื่อซ่อนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setPreviewItem(null);
  }, []);

  const filteredItems =
    selectedCategory === "ทั้งหมด"
      ? items
      : items.filter((item) => item.category === selectedCategory);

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
          className="group/media relative block aspect-[210/297] w-full cursor-zoom-in overflow-hidden bg-slate-50 dark:bg-dark-surface"
        >
          <Image
            src={item.imageUrl}
            alt={item.title}
            fill
            sizes={
              isSlider
                ? "(max-width: 1024px) 50vw, 33vw"
                : "(max-width: 768px) 50vw, 33vw"
            }
            unoptimized={isSvg}
            className="object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.03] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.03] group-active/media:blur-[3px]"
          />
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
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] text-slate-500 sm:text-xs dark:text-slate-400">
            <span className="font-semibold text-medical-600 dark:text-medical-400">
              {item.category}
            </span>
            <time dateTime={item.publishedAt} className="text-[11px] sm:text-xs">
              {item.publishedAtLabel}
            </time>
          </div>

          <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-2.5 sm:text-base lg:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
            <Link href={detailHref}>{item.title}</Link>
          </h3>

          <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:line-clamp-3 sm:text-sm dark:text-slate-300">
            {item.description}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 border-t border-slate-200/80 pt-3 sm:mt-5 sm:gap-4 sm:pt-4 dark:border-dark-border">
            <button
              type="button"
              onClick={() => setPreviewItem(item)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline sm:gap-1.5 sm:text-xs dark:text-slate-300 dark:hover:text-medical-300"
            >
              <ZoomInIcon className="h-3.5 w-3.5 shrink-0" />
              <span>ดูภาพเต็ม</span>
            </button>

            <Link
              href={detailHref}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-navy-900 transition-colors hover:text-medical-600 sm:gap-1.5 sm:text-xs dark:text-slate-100 dark:hover:text-medical-300"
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
    <div>
      {/* แถบตัวกรองหมวดหมู่แบบเส้นคั่นแนวนอน เลื่อนแนวนอนได้บนมือถือและเรียงเต็มบนจอใหญ่ */}
      {showFilters && (
        <div className="mb-8 border-b border-slate-200 sm:mb-10 dark:border-dark-border">
          <div
            role="tablist"
            aria-label="กรองสื่อประชาสัมพันธ์ตามหมวดหมู่"
            className="no-scrollbar flex items-center gap-x-5 overflow-x-auto whitespace-nowrap sm:flex-wrap sm:gap-x-6 sm:gap-y-2 sm:overflow-visible"
          >
            {(["ทั้งหมด", ...PR_MEDIA_CATEGORIES] as const).map((category) => {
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
                  onClick={(event) => {
                    setSelectedCategory(category);
                    event.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      block: "nearest",
                      inline: "center",
                    });
                  }}
                  className={`inline-flex shrink-0 items-baseline gap-1.5 border-b-2 pb-3 text-xs transition-colors sm:text-sm ${
                    active
                      ? "border-medical-600 font-bold text-medical-600 dark:border-medical-300 dark:text-medical-300"
                      : "border-transparent font-medium text-slate-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-slate-100"
                  }`}
                >
                  <span>{category}</span>
                  <span className="text-[11px] opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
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
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-7 sm:gap-y-11 md:grid-cols-3 md:gap-x-8 md:gap-y-12 lg:gap-x-10 lg:gap-y-14">
          {filteredItems.map((item) => renderItem(item, false))}
        </div>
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
