"use client";

import { useLayoutEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  isImageBlock,
  type ContentBlock,
  type MediaImage,
} from "@/data/media";
import { ImageLightbox } from "@/components/media/ImageLightbox";
import { ZoomInIcon } from "@/components/ui/Icons";

interface ContentRendererProps {
  blocks: readonly ContentBlock[];
  className?: string;
}

/**
 * แสดงผลเนื้อหาที่รองรับทั้งย่อหน้าข้อความและรูปภาพแทรกระหว่างย่อหน้า (Inline Images)
 * คลิกที่รูปภาพเพื่อขยายดูขนาดใหญ่ผ่าน Lightbox ได้ทันที
 */
export function ContentRenderer({
  blocks,
  className = "space-y-5 text-sm leading-8 text-slate-700 sm:text-base dark:text-slate-300",
}: ContentRendererProps) {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    return () => setActiveImageIndex(null);
  }, []);

  const inlineImages: MediaImage[] = useMemo(
    () =>
      blocks.filter(isImageBlock).map((img) => ({
        src: img.src,
        alt: img.alt,
        caption: img.caption,
      })),
    [blocks]
  );

  const imageIndexByBlockIndex = useMemo(() => {
    const map = new Map<number, number>();
    let imgCounter = 0;
    blocks.forEach((block, idx) => {
      if (isImageBlock(block)) {
        map.set(idx, imgCounter);
        imgCounter += 1;
      }
    });
    return map;
  }, [blocks]);

  return (
    <>
      <div className={className}>
        {blocks.map((block, index) => {
          if (typeof block === "string") {
            return <p key={`p-${index}`}>{block}</p>;
          }

          const lightBoxIdx = imageIndexByBlockIndex.get(index) ?? 0;
          const isSvg = block.src.toLowerCase().endsWith(".svg");

          return (
            <figure
              key={`img-${block.src}-${index}`}
              className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs dark:border-dark-border dark:bg-dark-elevated/70"
            >
              <button
                type="button"
                onClick={() => setActiveImageIndex(lightBoxIdx)}
                aria-label={`ขยายดูภาพ: ${block.alt}`}
                className="group relative block aspect-[16/9] w-full overflow-hidden bg-navy-950/5 text-left dark:bg-navy-950/40"
              >
                <Image
                  src={block.src}
                  alt={block.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 1180px"
                  unoptimized={isSvg}
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/75 px-3 py-1.5 text-xs font-medium text-white opacity-90 backdrop-blur-xs transition-all group-hover:bg-medical-600 group-hover:opacity-100">
                  <ZoomInIcon className="h-3.5 w-3.5" />
                  คลิกขยายภาพ
                </span>
              </button>

              {block.caption && (
                <figcaption className="border-t border-slate-200/80 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-dark-border dark:text-slate-300">
                  {block.caption}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>

      <ImageLightbox
        images={inlineImages}
        activeIndex={activeImageIndex}
        onClose={() => setActiveImageIndex(null)}
        onSelect={setActiveImageIndex}
      />
    </>
  );
}
