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
import {
  CalendarIcon,
  CloseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  EyeIcon,
  FileTextIcon,
} from "@/components/ui/Icons";

interface DocumentsBoardProps {
  items: readonly PublicDocument[];
  showFilters?: boolean;
}

export function DocumentsBoard({
  items,
  showFilters = true,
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
      {/* แถบตัวกรองหมวดหมู่เอกสาร */}
      {showFilters && availableCategories.length > 1 && (
        <div
          role="tablist"
          aria-label="กรองเอกสารเผยแพร่ตามหมวดหมู่"
          className="mb-7 flex flex-wrap items-center gap-2"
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
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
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

      {/* ตารางการ์ดเอกสารเผยแพร่ */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-dark-border dark:bg-dark-surface dark:text-slate-400">
          ยังไม่มีเอกสารเผยแพร่ในหมวดหมู่นี้
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredItems.map((doc) => {
            const format = getDocumentFormatInfo(doc.fileUrl);
            const canPreview = format.previewMode !== "download";

            return (
              <article
                key={doc.id}
                className="card-lift group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    {/* ไอคอนและป้ายชนิดไฟล์ */}
                    <div
                      className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl ring-1 ${format.badgeClassName}`}
                    >
                      <FileTextIcon className="h-4 w-4" />
                      <span className="mt-0.5 font-mono text-[9px] font-bold leading-none tracking-wider">
                        {format.label}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                        <span className="rounded-md bg-navy-50 px-2 py-0.5 font-medium text-navy-900 dark:bg-dark-elevated dark:text-medical-300">
                          {doc.category}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-slate-400">
                          {doc.code}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <CalendarIcon className="h-3.5 w-3.5 text-medical-600 dark:text-medical-400" />
                          <time dateTime={doc.publishedAt}>
                            {doc.publishedAtLabel}
                          </time>
                        </span>
                      </div>

                      <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                        {doc.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {doc.description}
                  </p>
                </div>

                {/* แถบปุ่มเปิดอ่าน พรีวิว และดาวน์โหลด */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-4 dark:border-dark-border">
                  <span className="font-mono text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {format.label} · {doc.fileSize}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {canPreview && (
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-medical-500/35 bg-medical-50/80 px-3 py-1.5 text-xs font-semibold text-medical-700 transition-colors hover:bg-medical-100 hover:text-navy-900 dark:border-medical-500/35 dark:bg-medical-600/15 dark:text-medical-300 dark:hover:bg-medical-600/25 dark:hover:text-white"
                      >
                        <EyeIcon className="h-3.5 w-3.5" />
                        <span>เปิดดูเอกสาร</span>
                      </button>
                    )}

                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/90 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-500/50 hover:bg-white hover:text-medical-700 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-white"
                    >
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                      <span>แท็บใหม่</span>
                    </a>

                    <a
                      href={doc.fileUrl}
                      download
                      className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-medical-600 dark:hover:bg-medical-500"
                    >
                      <DownloadIcon className="h-3.5 w-3.5" />
                      <span>ดาวน์โหลด</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* หน้าต่างพรีวิวเอกสารในหน้าเว็บ (รองรับ .pdf, รูปภาพ และ .txt ผ่าน Portal กึ่งกลางจอเสมอ) */}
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
            {/* พื้นหลังเบลอมืด */}
            <div
              aria-hidden="true"
              onClick={() => setPreviewDoc(null)}
              className="animate-backdrop fixed inset-0 bg-navy-950/75 backdrop-blur-xs"
            />

            {/* กล่องแสดงเอกสาร */}
            <div className="animate-modal-panel relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-dark-border dark:bg-dark-surface">
              {/* ส่วนหัวหน้าต่างพรีวิว */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6 dark:border-dark-border dark:bg-dark-surface">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <span
                    className={`inline-flex shrink-0 items-center rounded-lg px-2.5 py-1 font-mono text-xs font-bold ring-1 ${previewFormat.badgeClassName}`}
                  >
                    {previewFormat.label}
                  </span>
                  <div className="min-w-0">
                    <h3
                      id="document-preview-title"
                      className="truncate text-sm font-bold text-navy-900 sm:text-base dark:text-slate-100"
                    >
                      {previewDoc.title}
                    </h3>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {previewDoc.code} · {previewDoc.category} · เผยแพร่{" "}
                      {previewDoc.publishedAtLabel}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={previewDoc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-500/50 hover:bg-white hover:text-medical-700 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:border-medical-400/50"
                  >
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">เปิดแท็บใหม่</span>
                  </a>
                  <a
                    href={previewDoc.fileUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-medical-600 dark:hover:bg-medical-500"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">ดาวน์โหลด</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    aria-label="ปิดหน้าต่างพรีวิวเอกสาร"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy-900 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300 dark:hover:bg-navy-800 dark:hover:text-white"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* พื้นที่แสดงเนื้อหาเอกสาร (.pdf / รูปภาพ / .txt) */}
              <div className="relative flex-1 bg-slate-100 dark:bg-[#081524]">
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

              {/* แถบด้านล่างพร้อมคำแนะนำสำหรับเบราว์เซอร์มือถือ */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/90 px-4 py-3 sm:px-6 dark:border-dark-border dark:bg-dark-elevated/70">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  หากเบราว์เซอร์บนมือถือไม่แสดงตัวอย่างไฟล์ในกรอบ สามารถกด{" "}
                  <strong className="font-semibold text-navy-900 dark:text-slate-200">
                    เปิดแท็บใหม่
                  </strong>{" "}
                  หรือ{" "}
                  <strong className="font-semibold text-navy-900 dark:text-slate-200">
                    ดาวน์โหลด
                  </strong>{" "}
                  ได้ทันที
                </p>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-dark-border dark:bg-dark-surface dark:text-slate-300 dark:hover:bg-navy-800"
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
