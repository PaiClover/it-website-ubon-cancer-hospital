"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import type { MediaImage } from "@/data/media";
import { ImageLightbox } from "@/components/media/ImageLightbox";
import { ZoomInIcon } from "@/components/ui/Icons";

interface ImageGalleryProps {
  images: readonly MediaImage[];
  title?: string;
  subtitle?: string;
}

/**
 * แกลเลอรีภาพประกอบสไตล์หน้าคู่ภาพถ่ายนิตยสาร (ไร้การ์ด ไร้กรอบกล่อง)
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
      className="mt-12 border-t border-slate-200 pt-10 dark:border-dark-border"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
            Gallery · {images.length} ภาพ
          </p>
          <h2 className="mt-1 text-xl font-bold text-navy-900 dark:text-slate-100">
            {title}
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        </div>
      </div>

      <div className={`mt-6 grid gap-x-8 gap-y-8 ${gridCols}`}>
        {images.map((img, index) => {
          const isSvg = img.src.toLowerCase().endsWith(".svg");
          return (
            <figure
              key={`${img.src}-${index}`}
              className="group border-b border-slate-200/80 pb-4 dark:border-dark-border"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`คลิกเพื่อดูรูปภาพที่ ${index + 1}: ${img.alt}`}
                className="group/media relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden bg-navy-950/5 text-left dark:bg-navy-950/40"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                  unoptimized={isSvg}
                  className="object-cover transition-all duration-300 ease-out group-hover/media:scale-[1.04] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.04] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.04] group-active/media:blur-[3px]"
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
              </button>

              {img.caption && (
                <figcaption className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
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
      />
    </section>
  );
}
