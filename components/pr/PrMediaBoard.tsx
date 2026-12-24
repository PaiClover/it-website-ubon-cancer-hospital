"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import type { PrMediaItem } from "@/data/pr-media";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import { PureImageViewer } from "@/components/media/ImageLightbox";
import { DownloadIcon, ZoomInIcon } from "@/components/ui/Icons";

interface PrMediaBoardProps {
  items: readonly PrMediaItem[];
}

export function PrMediaBoard({ items }: PrMediaBoardProps) {
  const [previewItem, setPreviewItem] = useState<PrMediaItem | null>(null);

  // ปิดตัวแสดงรูปภาพอัตโนมัติเมื่อซ่อนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setPreviewItem(null);
  }, []);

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
                  sizes="(max-width: 1024px) 50vw, 33vw"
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

              <div className="mt-3 flex flex-1 flex-col sm:mt-5">
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] text-slate-500 sm:text-xs dark:text-slate-400">
                  <span className="font-semibold text-medical-600 dark:text-medical-400">
                    {item.category}
                  </span>
                  <time dateTime={item.publishedAt} className="text-[11px] sm:text-xs">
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
