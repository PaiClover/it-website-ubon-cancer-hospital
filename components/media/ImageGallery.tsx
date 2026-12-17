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
                aria-label={`ขยายดูภาพที่ ${index + 1}: ${img.alt}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-navy-950/5 text-left dark:bg-navy-950/40"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                  unoptimized={isSvg}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center bg-navy-950/75 text-white transition-colors group-hover:bg-medical-600">
                  <ZoomInIcon className="h-4 w-4" />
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
        onSelect={setActiveIndex}
      />
    </section>
  );
}
