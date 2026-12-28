"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceRequestForm } from "@/data/service-forms";
import {
  SERVICE_FORM_ICON_COLORS,
  ServiceFormIcon,
} from "@/components/sections/ServiceFormIcon";
import { EditorialPagination } from "@/components/ui/EditorialPagination";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import { ArrowRightIcon, ExternalLinkIcon } from "@/components/ui/Icons";

interface ServiceFormsBoardProps {
  items: readonly ServiceRequestForm[];
  /** รูปแบบการจัดวาง: ตารางคอลัมน์ (grid) หรือแถบสไลเดอร์เลื่อนซ้าย-ขวา (slider) */
  layout?: "grid" | "slider";
  /** จำนวนแบบฟอร์มต่อหน้าในโหมดตาราง (grid) */
  pageSize?: number;
}

export function ServiceFormsBoard({
  items,
  layout = "grid",
  pageSize = 6,
}: ServiceFormsBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);

  if (items.length === 0) {
    return (
      <p className="border-y border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
        ยังไม่มีแบบฟอร์มขอใช้บริการในขณะนี้
      </p>
    );
  }

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const pageStartIndex = (safePage - 1) * pageSize;
  const visibleGridItems = items.slice(
    pageStartIndex,
    pageStartIndex + pageSize
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    boardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderCard = (
    form: ServiceRequestForm,
    index: number,
    isSlider: boolean
  ) => {
    const isCoverSvg = form.coverImage
      ? form.coverImage.toLowerCase().endsWith(".svg")
      : false;
    const detailHref = `/service-forms/${form.id}`;

    return (
      <article
        key={form.id}
        className={`group flex flex-col justify-between border-b border-slate-200 pb-5 sm:pb-7 lg:pb-8 dark:border-dark-border ${
          isSlider ? "h-full" : ""
        }`}
      >
        <div>
          {/* ภาพประกอบสี่เหลี่ยมจัตุรัส 1:1 (ใช้ลิงก์เพื่อให้ลากเมาส์ปัดสไลเดอร์ได้ลื่น) */}
          {form.coverImage && (
            <a
              href={form.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`เปิดแบบฟอร์มขอใช้บริการ ${form.title} (เปิดในแท็บใหม่)`}
              className="group/media relative isolate mb-3 block aspect-square w-full overflow-hidden rounded-lg bg-slate-50 sm:mb-4 sm:rounded-xl lg:mb-5 dark:bg-dark-surface"
            >
              <span className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={form.coverImage}
                  alt={form.title}
                  width={800}
                  height={800}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  unoptimized={isCoverSvg}
                  className="h-auto max-h-full w-auto max-w-full shrink-0 rounded-lg object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.03] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.03] group-active/media:blur-[3px] sm:rounded-xl"
                />
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100 group-focus-visible/media:opacity-100 group-active/media:opacity-100"
              >
                <ExternalLinkIcon className="h-5 w-5 translate-y-1.5 transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:h-6 sm:w-6" />
                <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-[11px] font-semibold tracking-wide transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:text-xs">
                  กรอกแบบฟอร์ม
                </span>
              </span>
            </a>
          )}

          {/* ลำดับและไอคอนไร้กรอบ */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 sm:gap-x-3">
            <span className="text-xs font-semibold text-amber-glow-300 sm:text-sm dark:text-amber-glow-500">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={SERVICE_FORM_ICON_COLORS[form.icon]}>
              <ServiceFormIcon icon={form.icon} />
            </span>
            <span className="text-xs text-slate-500 sm:text-[13px] dark:text-slate-400">
              Google Forms
            </span>
          </div>

          {/* ชื่อบริการและคำอธิบาย */}
          <h3 className="mt-2 line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-3 sm:text-base lg:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
            <Link href={detailHref}>{form.title}</Link>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-600 sm:mt-2 sm:line-clamp-3 sm:text-sm dark:text-slate-300">
            {form.description}
          </p>
        </div>

        {/* แถบลิงก์กรอกแบบฟอร์มและดูรายละเอียดด้านล่าง */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pt-1 sm:mt-5 sm:gap-4">
          <a
            href={form.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline sm:gap-1.5 sm:text-[13px] dark:text-slate-300 dark:hover:text-medical-300"
          >
            <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
            <span>
              กรอก<span className="hidden sm:inline">แบบฟอร์ม</span>
            </span>
          </a>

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
      </article>
    );
  };

  if (layout === "slider") {
    return (
      <EditorialSlider ariaLabel="สไลเดอร์แบบฟอร์มขอใช้บริการระบบสารสนเทศ">
        {items.map((form, index) => renderCard(form, index, true))}
      </EditorialSlider>
    );
  }

  return (
    <div ref={boardRef} className="scroll-mt-24">
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-7 sm:gap-y-11 md:grid-cols-3 md:gap-x-8 md:gap-y-12 lg:gap-x-10 lg:gap-y-14">
        {visibleGridItems.map((form, index) =>
          renderCard(form, pageStartIndex + index, false)
        )}
      </div>

      <EditorialPagination
        currentPage={safePage}
        totalPages={totalPages}
        totalItems={items.length}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        itemLabel="แบบฟอร์ม"
      />
    </div>
  );
}
