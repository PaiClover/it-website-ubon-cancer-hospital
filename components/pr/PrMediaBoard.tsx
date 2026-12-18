"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { PrMediaItem } from "@/data/pr-media";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import {
  CloseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ZoomInIcon,
} from "@/components/ui/Icons";

interface PrMediaBoardProps {
  items: readonly PrMediaItem[];
}

export function PrMediaBoard({ items }: PrMediaBoardProps) {
  const [previewItem, setPreviewItem] = useState<PrMediaItem | null>(null);

  // ปิดหน้าต่างพรีวิวอัตโนมัติเมื่อซ่อนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setPreviewItem(null);
  }, []);

  // ล็อกการเลื่อนพื้นหลังและรองรับปุ่ม Esc ขณะเปิดดูสื่อประชาสัมพันธ์ขนาดเต็ม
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

  if (items.length === 0) {
    return (
      <p className="border-y border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
        ยังไม่มีสื่อประชาสัมพันธ์ในขณะนี้
      </p>
    );
  }

  return (
    <div>
      <EditorialSlider ariaLabel="สไลเดอร์สื่อประชาสัมพันธ์">
        {items.map((item) => {
          const isSvg = item.imageUrl.toLowerCase().endsWith(".svg");

          return (
            <article
              key={item.id}
              className="group flex h-full flex-col border-b border-slate-200 pb-5 sm:pb-8 dark:border-dark-border"
            >
              {/* ภาพโปสเตอร์สื่อประชาสัมพันธ์แบบเต็มกรอบ (ใช้ลิงก์เพื่อให้ลากเมาส์ปัดสไลเดอร์ได้ลื่น) */}
              <a
                href={item.imageUrl}
                onClick={(event) => {
                  event.preventDefault();
                  setPreviewItem(item);
                }}
                aria-label={`ขยายดูสื่อประชาสัมพันธ์ ${item.title}`}
                className="relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-slate-100 dark:bg-dark-elevated"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  unoptimized={isSvg}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center bg-navy-950/70 text-white opacity-85 transition-colors group-hover:bg-medical-600 group-hover:opacity-100"
                >
                  <ZoomInIcon className="h-3.5 w-3.5" />
                </span>
              </a>

              <div className="mt-3 flex flex-1 flex-col sm:mt-5">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] text-slate-500 sm:text-xs dark:text-slate-400">
                  <span className="font-semibold text-medical-600 dark:text-medical-400">
                    {item.category}
                  </span>
                  <time dateTime={item.publishedAt} className="font-mono text-[10px] sm:text-[11px]">
                    {item.publishedAtLabel}
                  </time>
                </div>

                <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-2.5 sm:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
                  <a
                    href={item.imageUrl}
                    onClick={(event) => {
                      event.preventDefault();
                      setPreviewItem(item);
                    }}
                  >
                    {item.title}
                  </a>
                </h3>

                <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm dark:text-slate-300">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 border-t border-slate-200/80 pt-3 sm:mt-5 sm:gap-4 sm:pt-4 dark:border-dark-border">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="inline-flex items-center gap-1 border-b border-medical-600 pb-0.5 text-[11px] font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 sm:gap-1.5 sm:text-xs dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                  >
                    <ZoomInIcon className="h-3.5 w-3.5" />
                    <span>ดูภาพเต็ม</span>
                  </button>

                  <a
                    href={item.imageUrl}
                    download
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-navy-900 underline-offset-4 transition-colors hover:text-medical-600 hover:underline sm:text-xs dark:text-slate-100 dark:hover:text-medical-300"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    <span>ดาวน์โหลด</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </EditorialSlider>

      {/* หน้าต่างพรีวิวสื่อประชาสัมพันธ์เฉพาะภาพที่เลือก (แผ่นเรียบคมชัด ไร้เงา) */}
      {previewItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pr-media-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          >
            <div
              aria-hidden="true"
              onClick={() => setPreviewItem(null)}
              className="animate-backdrop fixed inset-0 bg-navy-950/80"
            />

            <div className="animate-modal-panel relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border-y-2 border-navy-900 bg-canvas dark:border-medical-400/60 dark:bg-dark-canvas">
              {/* ส่วนหัวหน้าต่างพรีวิว */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-dark-border">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-medical-600 dark:text-medical-400">
                    {previewItem.code} · {previewItem.category} ·{" "}
                    {previewItem.publishedAtLabel}
                  </p>
                  <h3
                    id="pr-media-preview-title"
                    className="mt-1 truncate text-sm font-bold text-navy-900 sm:text-base dark:text-slate-100"
                  >
                    {previewItem.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-4 text-xs">
                  <a
                    href={previewItem.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-slate-600 transition-colors hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
                  >
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">เปิดแท็บใหม่</span>
                  </a>
                  <a
                    href={previewItem.imageUrl}
                    download
                    className="inline-flex items-center gap-1 border-b border-medical-600 pb-0.5 font-bold text-medical-600 transition-colors hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:text-white"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">ดาวน์โหลด</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    aria-label="ปิดหน้าต่างพรีวิวสื่อประชาสัมพันธ์"
                    className="inline-flex items-center gap-1 font-semibold text-slate-600 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
                  >
                    <CloseIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* พื้นที่แสดงภาพขนาดเต็มโดยไม่ครอป */}
              <div className="relative bg-slate-100 dark:bg-black">
                <div className="relative h-[64vh] min-h-[300px] max-h-[680px] w-full">
                  <Image
                    src={previewItem.imageUrl}
                    alt={previewItem.title}
                    fill
                    sizes="(max-width: 1024px) 95vw, 896px"
                    unoptimized={previewItem.imageUrl
                      .toLowerCase()
                      .endsWith(".svg")}
                    className="object-contain p-3 sm:p-5"
                    priority
                  />
                </div>
              </div>

              {/* คำอธิบายใต้ภาพและปุ่มปิด */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-3.5 sm:px-6 dark:border-dark-border">
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {previewItem.description}
                </p>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="shrink-0 text-xs font-semibold text-slate-600 transition-colors hover:text-navy-900 dark:text-slate-300 dark:hover:text-white"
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
