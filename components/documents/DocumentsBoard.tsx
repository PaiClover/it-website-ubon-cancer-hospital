"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  DOCUMENT_CATEGORIES,
  getDocumentFormatInfo,
  type DocumentCategory,
  type PublicDocument,
} from "@/data/documents";
import { CategoryFilterTabs } from "@/components/ui/CategoryFilterTabs";
import { EditorialPagination } from "@/components/ui/EditorialPagination";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import {
  ArrowRightIcon,
  CloseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeIcon,
} from "@/components/ui/Icons";

interface DocumentsBoardProps {
  items: readonly PublicDocument[];
  showFilters?: boolean;
  /** รูปแบบการจัดวาง: แถบสไลเดอร์เลื่อนซ้าย-ขวา (slider) หรือตารางคอลัมน์ (grid) */
  layout?: "slider" | "grid";
  /** เส้นทางหน้าเนื้อหาของแต่ละรายการ (เช่น "/documents" หรือ "/manuals") เมื่อระบุจะเชื่อมชื่อเรื่องและปุ่มไปยังหน้าเนื้อหา */
  detailBasePath?: string;
  /** ข้อความปุ่มลิงก์ไปหน้าเนื้อหาในหน้าต่างพรีวิว */
  detailLinkLabel?: string;
  /** จำนวนรายการต่อหน้าในโหมดตาราง (grid) */
  pageSize?: number;
  /** คำอธิบายสำหรับโปรแกรมอ่านหน้าจอของแถบสไลเดอร์ */
  sliderAriaLabel?: string;
}

export function DocumentsBoard({
  items,
  showFilters = true,
  layout = "slider",
  detailBasePath,
  detailLinkLabel = "เปิดหน้าเนื้อหาเอกสาร",
  pageSize = 6,
  sliderAriaLabel = "สไลเดอร์เอกสารเผยแพร่",
}: DocumentsBoardProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<
    DocumentCategory | "ทั้งหมด"
  >("ทั้งหมด");
  const [currentPage, setCurrentPage] = useState(1);
  const [previewDoc, setPreviewDoc] = useState<PublicDocument | null>(null);

  // ปิดหน้าต่างพรีวิวอัตโนมัติเมื่อซ่อนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setPreviewDoc(null);
  }, []);

  // ล็อกการเลื่อนพื้นหลังและรองรับปุ่ม Esc ขณะเปิดพรีวิวเอกสาร
  useEffect(() => {
    if (!previewDoc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewDoc(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewDoc]);

  const availableCategories = DOCUMENT_CATEGORIES.filter((cat) =>
    items.some((item) => item.category === cat)
  );

  const filteredItems =
    selectedCategory === "ทั้งหมด"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const hasCoverImages = filteredItems.some((item) => Boolean(item.coverImage));

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const pageStartIndex = (safePage - 1) * pageSize;
  const visibleGridItems = filteredItems.slice(
    pageStartIndex,
    pageStartIndex + pageSize
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    boardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const previewFormat = previewDoc
    ? getDocumentFormatInfo(previewDoc.fileUrl)
    : null;

  const renderCard = (
    doc: PublicDocument,
    index: number,
    isSlider: boolean
  ) => {
    const format = getDocumentFormatInfo(doc.fileUrl);
    const canPreview = format.previewMode !== "download";
    const isCoverSvg = doc.coverImage
      ? doc.coverImage.toLowerCase().endsWith(".svg")
      : false;
    const detailHref = detailBasePath
      ? `${detailBasePath}/${doc.id}`
      : undefined;
    const compactMobile = isSlider || hasCoverImages;

    return (
      <article
        key={doc.id}
        className={`group flex flex-col justify-between border-b border-slate-200 pb-5 sm:pb-7 lg:pb-8 dark:border-dark-border ${
          isSlider ? "h-full" : ""
        }`}
      >
        <div>
          {/* ภาพประกอบสี่เหลี่ยมจัตุรัส 1:1 (แสดงเมื่อระบุ coverImage เช่น คู่มือการใช้งาน) */}
          {doc.coverImage && (
            <a
              href={doc.fileUrl}
              target={canPreview ? undefined : "_blank"}
              rel={canPreview ? undefined : "noopener noreferrer"}
              onClick={
                canPreview
                  ? (event) => {
                      event.preventDefault();
                      setPreviewDoc(doc);
                    }
                  : undefined
              }
              aria-label={`เปิดดูเอกสาร ${doc.title}`}
              className="group/media relative isolate mb-3 block aspect-square w-full cursor-pointer overflow-hidden rounded-lg bg-slate-50 sm:mb-4 sm:rounded-xl lg:mb-5 dark:bg-dark-surface"
            >
              <span className="absolute inset-0 flex items-center justify-center">
                <Image
                  src={doc.coverImage}
                  alt={doc.title}
                  width={800}
                  height={800}
                  sizes={
                    compactMobile
                      ? "(max-width: 768px) 50vw, 33vw"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  unoptimized={isCoverSvg}
                  className="h-auto max-h-full w-auto max-w-full shrink-0 rounded-lg object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.03] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.03] group-active/media:blur-[3px] sm:rounded-xl"
                />
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100 group-focus-visible/media:opacity-100 group-active/media:opacity-100"
              >
                <EyeIcon className="h-5 w-5 translate-y-1.5 transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:h-6 sm:w-6" />
                <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-[11px] font-semibold tracking-wide transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:text-xs">
                  เปิดดูเอกสาร
                </span>
              </span>
            </a>
          )}

          <div className="flex items-baseline gap-2 sm:gap-3">
            <span className="text-xs font-semibold text-amber-glow-300 sm:text-sm dark:text-amber-glow-500">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-navy-900 sm:text-xs dark:text-slate-200">
              {format.label}
            </span>
          </div>

          <div
            className={`flex flex-wrap items-center gap-y-0.5 text-slate-500 dark:text-slate-400 ${
              compactMobile
                ? "mt-2 gap-x-1.5 text-xs sm:mt-3.5 sm:gap-x-2 sm:text-[13px]"
                : "mt-3 gap-x-2 text-xs sm:mt-4 sm:text-[13px]"
            }`}
          >
            <span className="font-semibold text-medical-600 dark:text-medical-400">
              {doc.category}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={doc.publishedAt}>{doc.publishedAtLabel}</time>
          </div>

          <h3
            className={`line-clamp-2 font-semibold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300 ${
              compactMobile
                ? "mt-1.5 text-[15px] sm:mt-2.5 sm:text-base lg:text-lg"
                : "mt-2.5 text-base sm:mt-3 sm:text-lg lg:text-xl"
            }`}
          >
            {detailHref ? (
              <Link href={detailHref}>{doc.title}</Link>
            ) : (
              doc.title
            )}
          </h3>

          <p
            className={`leading-relaxed text-slate-600 dark:text-slate-300 ${
              compactMobile
                ? "mt-1.5 line-clamp-2 text-[13px] sm:mt-2 sm:line-clamp-3 sm:text-sm"
                : "mt-2 line-clamp-2 text-[13px] sm:mt-2.5 sm:line-clamp-3 sm:text-sm"
            }`}
          >
            {doc.description}
          </p>
        </div>

        <div
          className={`flex flex-wrap items-center ${
            detailHref
              ? compactMobile
                ? "mt-3.5 justify-between gap-x-2 gap-y-1.5 pt-1 sm:mt-5 sm:gap-4"
                : "mt-5 justify-between gap-4 pt-1 sm:mt-6"
              : compactMobile
                ? "mt-3.5 gap-x-3 gap-y-2 pt-1 sm:mt-5 sm:gap-x-5"
                : "mt-5 gap-x-5 gap-y-2 pt-1 sm:mt-6"
          }`}
        >
          {canPreview && (
            <button
              type="button"
              onClick={() => setPreviewDoc(doc)}
              className={`inline-flex cursor-pointer items-center transition-colors ${
                detailHref
                  ? "font-medium text-slate-600 underline-offset-4 hover:text-medical-600 hover:underline dark:text-slate-300 dark:hover:text-medical-300"
                  : "border-b border-medical-600 pb-0.5 font-semibold text-medical-600 hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
              } ${
                compactMobile
                  ? "gap-1 text-xs sm:gap-1.5 sm:text-[13px]"
                  : "gap-1.5 text-xs sm:text-[13px]"
              }`}
            >
              <EyeIcon className="h-3.5 w-3.5 shrink-0" />
              <span>
                {compactMobile ? (
                  <>
                    เปิดดู<span className="hidden sm:inline">เอกสาร</span>
                  </>
                ) : (
                  "เปิดดูเอกสาร"
                )}
              </span>
            </button>
          )}

          {detailHref ? (
            <Link
              href={detailHref}
              className={`inline-flex items-center font-semibold text-navy-900 transition-colors hover:text-medical-600 dark:text-slate-100 dark:hover:text-medical-300 ${
                compactMobile
                  ? "gap-1 text-xs sm:gap-1.5 sm:text-[13px]"
                  : "gap-1.5 text-xs sm:text-[13px]"
              }`}
            >
              <span>
                {compactMobile ? (
                  <>
                    ดู<span className="hidden sm:inline">รายละเอียด</span>
                  </>
                ) : (
                  "ดูรายละเอียด"
                )}
              </span>
              <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          ) : (
            <>
              <a
                href={doc.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 underline-offset-4 transition-colors hover:text-navy-900 hover:underline sm:text-xs dark:text-slate-300 dark:hover:text-white"
              >
                <ExternalLinkIcon className="h-3.5 w-3.5" />
                <span>แท็บใหม่</span>
              </a>

              <a
                href={doc.fileUrl}
                download
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy-900 underline-offset-4 transition-colors hover:text-medical-600 hover:underline sm:text-xs dark:text-slate-100 dark:hover:text-medical-300"
              >
                <DownloadIcon className="h-3.5 w-3.5" />
                <span>ดาวน์โหลด</span>
              </a>
            </>
          )}
        </div>
      </article>
    );
  };

  return (
    <div ref={boardRef} className="scroll-mt-24">
      {/* แถบตัวกรองหมวดหมู่เอกสารแบบเส้นคั่นแนวนอน พร้อมลูกศรเลื่อนซ้าย-ขวาและลากเมาส์ */}
      {showFilters && availableCategories.length > 1 && (
        <CategoryFilterTabs
          ariaLabel="กรองเอกสารเผยแพร่ตามหมวดหมู่"
          selected={selectedCategory}
          onSelect={(category) => {
            setSelectedCategory(category);
            setCurrentPage(1);
          }}
          options={(["ทั้งหมด", ...availableCategories] as const).map(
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

      {/* รายการเอกสารแบบสไลเดอร์หรือแบบตารางคอลัมน์ */}
      {filteredItems.length === 0 ? (
        <p className="border-y border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
          ยังไม่มีรายการในหมวดหมู่นี้
        </p>
      ) : layout === "slider" ? (
        <EditorialSlider key={selectedCategory} ariaLabel={sliderAriaLabel}>
          {filteredItems.map((doc, index) => renderCard(doc, index, true))}
        </EditorialSlider>
      ) : (
        <>
          <div
            className={
              hasCoverImages
                ? "grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-7 sm:gap-y-11 md:grid-cols-3 md:gap-x-8 md:gap-y-12 lg:gap-x-10 lg:gap-y-14"
                : "grid grid-cols-1 gap-x-7 gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12"
            }
          >
            {visibleGridItems.map((doc, index) =>
              renderCard(doc, pageStartIndex + index, false)
            )}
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

      {/* หน้าต่างพรีวิวเอกสารแบบแผ่นเรียบคมชัด มุมโค้งมน ไร้เงา */}
      {previewDoc &&
        previewFormat &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="document-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          >
            <div
              aria-hidden="true"
              onClick={() => setPreviewDoc(null)}
              className="animate-backdrop fixed inset-0 bg-navy-950/80"
            />

            <div className="animate-modal-panel relative z-10 flex max-h-[90svh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas sm:rounded-2xl dark:border-white/20 dark:bg-dark-canvas">
              {/* ส่วนหัวหน้าต่างพรีวิว */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4 dark:border-dark-border">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-medical-600 sm:text-xs dark:text-medical-400">
                    {previewFormat.label} · {previewDoc.category} ·{" "}
                    {previewDoc.publishedAtLabel}
                  </p>
                  <h3
                    id="document-preview-title"
                    className="mt-0.5 truncate text-sm font-bold text-navy-900 sm:mt-1 sm:text-base dark:text-slate-100"
                  >
                    {previewDoc.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-2 text-xs sm:gap-2.5">
                  <a
                    href={previewDoc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="เปิดแท็บใหม่"
                    title="เปิดแท็บใหม่"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1.5 font-medium text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 sm:px-3 dark:border-white/20 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:text-medical-300"
                  >
                    <ExternalLinkIcon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                    <span className="hidden sm:inline">เปิดแท็บใหม่</span>
                  </a>
                  <a
                    href={previewDoc.fileUrl}
                    download
                    aria-label="ดาวน์โหลดเอกสาร"
                    title="ดาวน์โหลดเอกสาร"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-medical-600 px-2.5 py-1.5 font-semibold text-white transition-colors hover:bg-medical-700 sm:px-3 dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
                  >
                    <DownloadIcon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                    <span className="hidden sm:inline">ดาวน์โหลด</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    aria-label="ปิดหน้าต่างพรีวิวเอกสาร"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-medical-600 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* พื้นที่แสดงเนื้อหาเอกสาร (.pdf / รูปภาพ / .txt) */}
              <div className="relative min-h-0 flex-1 bg-slate-100 dark:bg-black">
                {previewFormat.previewMode === "image" ? (
                  <div className="flex h-[62svh] min-h-[300px] w-full items-center justify-center p-4 sm:h-[68svh]">
                    <Image
                      src={previewDoc.fileUrl}
                      alt={previewDoc.title}
                      width={1600}
                      height={1600}
                      sizes="(max-width: 1024px) 95vw, 960px"
                      unoptimized={previewFormat.ext === "svg"}
                      className="h-auto max-h-full w-auto max-w-full shrink-0 rounded-lg object-contain sm:rounded-xl"
                      priority
                    />
                  </div>
                ) : (
                  <iframe
                    src={
                      previewFormat.previewMode === "pdf"
                        ? `${previewDoc.fileUrl}#view=FitH`
                        : previewDoc.fileUrl
                    }
                    title={previewDoc.title}
                    className="h-[62svh] min-h-[320px] w-full border-0 bg-white sm:h-[68svh] sm:min-h-[380px] dark:bg-navy-950"
                  />
                )}
              </div>

              {/* แถบด้านล่างของหน้าต่างพรีวิว */}
              <div
                className={`flex shrink-0 flex-wrap items-center gap-3 border-t border-slate-200 px-4 py-3.5 sm:px-6 dark:border-dark-border ${
                  detailBasePath ? "justify-between" : "justify-end"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="cursor-pointer rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:text-navy-900 sm:text-sm dark:border-white/20 dark:text-slate-200 dark:hover:border-white/40 dark:hover:text-white"
                >
                  ปิดหน้าต่าง
                </button>
                {detailBasePath && (
                  <Link
                    href={`${detailBasePath}/${previewDoc.id}`}
                    onNavigate={() => setPreviewDoc(null)}
                    className="group inline-flex items-center gap-1.5 rounded-lg bg-medical-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-medical-700 sm:text-sm dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
                  >
                    <span>{detailLinkLabel}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
