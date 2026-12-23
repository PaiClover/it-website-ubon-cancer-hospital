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
 * แกลเลอรีภาพประกอบสไตล์นิตยสารมินิมอล (ไร้การ์ด ไร้กรอบกล่อง ไร้คำบรรยายใต้ภาพ)
 * แสดงรูปภาพเต็มสัดส่วนแบบไม่ครอป รองรับ Responsive และคลิกขยายเพื่อเลื่อนดูภาพอื่นได้
 */
export function ImageGallery({
  images,
  title = "ภาพประกอบ",
  subtitle = "คลิกที่ภาพเพื่อขยายขนาดใหญ่",
}: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    return () => setActiveIndex(null);
  }, []);

  if (images.length === 0) return null;

  const isSingle = images.length === 1;
  const gridClass = isSingle
    ? "grid-cols-1 max-w-2xl"
    : images.length === 2
      ? "grid-cols-2"
      : "grid-cols-2 lg:grid-cols-3";

  return (
    <section
      aria-label={title}
      className="mt-10 border-t border-slate-200 pt-8 sm:mt-12 sm:pt-10 dark:border-dark-border"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-navy-900 sm:text-xl dark:text-slate-100">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div
        className={`mt-5 grid items-start gap-3 sm:mt-6 sm:gap-6 lg:gap-8 ${gridClass}`}
      >
        {images.map((img, index) => {
          const isSvg = img.src.toLowerCase().endsWith(".svg");
          return (
            <button
              key={`${img.src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`คลิกเพื่อดูรูปภาพที่ ${index + 1}: ${img.alt}`}
              className="group/media relative block w-full cursor-zoom-in overflow-hidden bg-navy-950/5 text-left dark:bg-navy-950/40"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={1600}
                height={900}
                sizes={
                  isSingle
                    ? "(max-width: 768px) 100vw, 672px"
                    : "(max-width: 1024px) 50vw, 33vw"
                }
                unoptimized={isSvg}
                className="block h-auto w-full object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.04] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.04] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.04] group-active/media:blur-[3px]"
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
          );
        })}
      </div>

      <ImageLightbox
        images={images}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
        showTitle={false}
      />
    </section>
  );
}
