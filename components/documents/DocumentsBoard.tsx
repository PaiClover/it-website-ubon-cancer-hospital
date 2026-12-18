"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  DOCUMENT_CATEGORIES,
  getDocumentFormatInfo,
  type DocumentCategory,
  type PublicDocument,
} from "@/data/documents";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import {
  CloseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeIcon,
} from "@/components/ui/Icons";

interface DocumentsBoardProps {
  items: readonly PublicDocument[];
  showFilters?: boolean;
  /** รูปแบบการจัดวาง: แถวรายการแนวตั้ง (list) หรือสไลเดอร์เลื่อนซ้าย-ขวา (slider) */
  layout?: "list" | "slider";
  /** คำอธิบายสำหรับโปรแกรมอ่านหน้าจอเมื่อแสดงแบบสไลเดอร์ */
  sliderAriaLabel?: string;
}

export function DocumentsBoard({
  items,
  showFilters = true,
  layout = "list",
  sliderAriaLabel = "สไลเดอร์เอกสารเผยแพร่",
}: DocumentsBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    DocumentCategory | "ทั้งหมด"
  >("ทั้งหมด");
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

  const previewFormat = previewDoc
    ? getDocumentFormatInfo(previewDoc.fileUrl)
    : null;

  return (
    <div>
      {/* แถบตัวกรองหมวดหมู่เอกสารแบบเส้นคั่นแนวนอน */}
      {showFilters && availableCategories.length > 1 && (
        <div
          role="tablist"
          aria-label="กรองเอกสารเผยแพร่ตามหมวดหมู่"
          className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-200 dark:border-dark-border"
        >
          {(["ทั้งหมด", ...availableCategories] as const).map((category) => {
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

      {/* ดัชนีรายการเอกสารแบบนิตยสาร (เลือกแสดงแบบแถวรายการ หรือสไลเดอร์เลื่อนซ้าย–ขวา) */}
      {filteredItems.length === 0 ? (
        <p className="border-y border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
          ยังไม่มีเอกสารเผยแพร่ในหมวดหมู่นี้
        </p>
      ) : layout === "slider" ? (
        <EditorialSlider
          key={selectedCategory}
          ariaLabel={sliderAriaLabel}
        >
          {filteredItems.map((doc, index) => {
            const format = getDocumentFormatInfo(doc.fileUrl);
            const canPreview = format.previewMode !== "download";

            return (
              <article
                key={doc.id}
                className="group flex h-full flex-col justify-between border-y border-slate-200 py-4 sm:py-6 dark:border-dark-border"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 sm:gap-3">
                    <div className="flex items-baseline gap-2 sm:gap-3">
                      <span className="font-mono text-xs font-bold text-amber-glow-300 sm:text-sm dark:text-amber-glow-500">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-navy-900 sm:text-[11px] dark:text-slate-200">
                        {format.label}
                      </span>
                    </div>
                    <span className="hidden font-mono text-[11px] text-slate-400 sm:inline">
                      {doc.code}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500 sm:mt-4 sm:gap-x-2 sm:text-xs dark:text-slate-400">
                    <span className="font-semibold text-medical-600 dark:text-medical-400">
                      {doc.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={doc.publishedAt}>
                      {doc.publishedAtLabel}
                    </time>
                  </div>

                  <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-2.5 sm:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
                    {doc.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:mt-2.5 sm:line-clamp-3 sm:text-sm dark:text-slate-300">
                    {doc.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-200/80 pt-3 sm:mt-6 sm:gap-x-5 sm:pt-4 dark:border-dark-border">
                  {canPreview && (
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(doc)}
                      className="inline-flex items-center gap-1 border-b border-medical-600 pb-0.5 text-[11px] font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 sm:gap-1.5 sm:text-xs dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                    >
                      <EyeIcon className="h-3.5 w-3.5" />
                      <span>
                        เปิดดู<span className="hidden sm:inline">เอกสาร</span>
                      </span>
                    </button>
                  )}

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
                </div>
              </article>
            );
          })}
        </EditorialSlider>
      ) : (
        <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
          {filteredItems.map((doc, index) => {
            const format = getDocumentFormatInfo(doc.fileUrl);
            const canPreview = format.previewMode !== "download";

            return (
              <article
                key={doc.id}
                className="group grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-7"
              >
                {/* ลำดับและข้อมูลชนิดไฟล์ */}
                <div className="flex items-baseline gap-4 lg:col-span-2">
                  <span className="font-mono text-sm font-bold text-amber-glow-300 dark:text-amber-glow-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200">
                    {format.label}
                  </span>
                </div>

                {/* ชื่อเรื่องและคำอธิบาย */}
                <div className="min-w-0 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-medical-600 dark:text-medical-400">
                      {doc.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[11px]">{doc.code}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={doc.publishedAt}>
                      {doc.publishedAtLabel}
                    </time>
                  </div>

                  <h3 className="mt-1.5 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 sm:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
                    {doc.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {doc.description}
                  </p>
                </div>

                {/* ลิงก์จัดการเอกสารแบบตัวอักษรชัดเจน */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:col-span-4 lg:justify-end">
                  {canPreview && (
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(doc)}
                      className="inline-flex items-center gap-1.5 border-b border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                    >
                      <EyeIcon className="h-3.5 w-3.5" />
                      <span>เปิดดูเอกสาร</span>
                    </button>
                  )}

                  <a
                    href={doc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 underline-offset-4 transition-colors hover:text-navy-900 hover:underline dark:text-slate-300 dark:hover:text-white"
                  >
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                    <span>แท็บใหม่</span>
                  </a>

                  <a
                    href={doc.fileUrl}
                    download
                    className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 underline-offset-4 transition-colors hover:text-medical-600 hover:underline dark:text-slate-100 dark:hover:text-medical-300"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    <span>ดาวน์โหลด</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* หน้าต่างพรีวิวเอกสารแบบแผ่นเรียบคมชัด (ไร้เงา ไร้ขอบมน) */}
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

            <div className="animate-modal-panel relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border-y-2 border-navy-900 bg-canvas dark:border-medical-400/60 dark:bg-dark-canvas">
              {/* ส่วนหัวหน้าต่างพรีวิว */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-dark-border">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-medical-600 dark:text-medical-400">
                    {previewFormat.label} · {previewDoc.code} ·{" "}
                    {previewDoc.category} · {previewDoc.publishedAtLabel}
                  </p>
                  <h3
                    id="document-preview-title"
                    className="mt-1 truncate text-sm font-bold text-navy-900 sm:text-base dark:text-slate-100"
                  >
                    {previewDoc.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-4 text-xs">
                  <a
                    href={previewDoc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-slate-600 transition-colors hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                  >
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">เปิดแท็บใหม่</span>
                  </a>
                  <a
                    href={previewDoc.fileUrl}
                    download
                    className="inline-flex items-center gap-1 border-b border-medical-600 pb-0.5 font-bold text-medical-600 transition-colors hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:text-white"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">ดาวน์โหลด</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    aria-label="ปิดหน้าต่างพรีวิวเอกสาร"
                    className="inline-flex items-center gap-1 font-semibold text-slate-600 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* พื้นที่แสดงเนื้อหาเอกสาร (.pdf / รูปภาพ / .txt) */}
              <div className="relative flex-1 bg-slate-100 dark:bg-black">
                {previewFormat.previewMode === "image" ? (
                  <div className="relative h-[68vh] min-h-[340px] w-full p-4">
                    <Image
                      src={previewDoc.fileUrl}
                      alt={previewDoc.title}
                      fill
                      sizes="(max-width: 1024px) 95vw, 960px"
                      unoptimized={previewFormat.ext === "svg"}
                      className="object-contain p-4"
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
                    className="h-[68vh] min-h-[380px] w-full border-0 bg-white dark:bg-navy-950"
                  />
                )}
              </div>

              {/* แถบคำแนะนำด้านล่าง */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3.5 sm:px-6 dark:border-dark-border">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  หากไม่แสดงตัวอย่างในกรอบ สามารถกด{" "}
                  <strong className="font-semibold text-navy-900 dark:text-slate-200">
                    เปิดแท็บใหม่
                  </strong>{" "}
                  หรือ{" "}
                  <strong className="font-semibold text-navy-900 dark:text-slate-200">
                    ดาวน์โหลด
                  </strong>
                </p>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="text-xs font-semibold text-slate-600 transition-colors hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
