"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import type { MediaImage } from "@/data/media";
import { ImageLightbox } from "@/components/media/ImageLightbox";
import { ImageIcon, ZoomInIcon } from "@/components/ui/Icons";

interface ImageGalleryProps {
  images: readonly MediaImage[];
  title?: string;
  subtitle?: string;
}

/**
 * แกลเลอรีภาพประกอบสำหรับหน้าข่าวสารและหน้ารายละเอียดผลงาน
 * แสดงเป็นตารางที่ปรับคอลัมน์อัตโนมัติตามจำนวนรูป พร้อมคลิกเปิด Lightbox ขยายดูเต็มจอ
 */
export function ImageGallery({
  images,
  title = "ภาพประกอบเพิ่มเติม",
  subtitle = "คลิกที่ภาพเพื่อขยายดูรายละเอียดขนาดใหญ่",
}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    return () => setActiveIndex(null);
  }, []);

  if (images.length === 0) return null;

  const gridCols =
    images.length === 1
      ? "grid-cols-1"
      : images.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      aria-label={title}
      className="mt-8 rounded-2xl border border-slate-200/90 bg-slate-50/75 p-5 sm:p-6 dark:border-dark-border dark:bg-dark-elevated/50"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-400 dark:ring-medical-500/35">
            <ImageIcon className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-navy-900 sm:text-base dark:text-slate-100">
              {title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-white px-2.5 py-1 font-mono text-xs font-semibold text-navy-900 ring-1 ring-slate-200 dark:bg-dark-surface dark:text-medical-300 dark:ring-dark-border">
          {images.length} ภาพ
        </span>
      </div>

      <div className={`mt-4 grid gap-4 ${gridCols}`}>
        {images.map((img, index) => {
          const isSvg = img.src.toLowerCase().endsWith(".svg");
          return (
            <figure
              key={`${img.src}-${index}`}
              className="card-lift group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`ขยายดูภาพที่ ${index + 1}: ${img.alt}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-navy-950/5 text-left dark:bg-navy-950/40"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                  unoptimized={isSvg}
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/75 text-white opacity-90 backdrop-blur-xs transition-all group-hover:bg-medical-600 group-hover:opacity-100">
                  <ZoomInIcon className="h-4 w-4" />
                </span>
              </button>

              {img.caption && (
                <figcaption className="border-t border-slate-100 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:border-dark-border dark:text-slate-300">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>

      <ImageLightbox
        images={images}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelect={setActiveIndex}
      />
    </section>
  );
}
