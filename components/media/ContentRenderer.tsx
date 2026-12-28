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
 * สไตล์นิตยสารมินิมอลไร้กรอบกล่อง คลิกที่รูปภาพเพื่อขยายดูขนาดใหญ่ผ่าน Lightbox ได้ทันที
 */
export function ContentRenderer({
  blocks,
  className = "space-y-6 text-[15px] leading-[1.85] text-slate-700 sm:text-base sm:leading-[1.9] dark:text-slate-300",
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
              className={`mx-auto my-8 w-full max-w-2xl text-center ${
                block.caption
                  ? "border-b border-slate-200 pb-4 dark:border-dark-border"
                  : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveImageIndex(lightBoxIdx)}
                aria-label={`คลิกเพื่อดูรูปภาพ: ${block.alt}`}
                className="group/media relative isolate mx-auto block w-full cursor-zoom-in overflow-hidden rounded-lg bg-navy-950/5 text-left sm:rounded-xl dark:bg-navy-950/40"
              >
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={1600}
                  height={900}
                  sizes="(max-width: 768px) 100vw, 672px"
                  unoptimized={isSvg}
                  className="block h-auto w-full rounded-lg object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.03] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.03] group-active/media:blur-[3px] sm:rounded-xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100 group-focus-visible/media:opacity-100 group-active/media:opacity-100"
                >
                  <ZoomInIcon className="h-6 w-6 translate-y-1.5 transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0" />
                  <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-xs font-semibold tracking-wide transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0">
                    คลิกเพื่อดูรูปภาพ
                  </span>
                </span>
              </button>

              {block.caption && (
                <figcaption className="mt-3 text-center text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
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
        onChangeIndex={setActiveImageIndex}
      />
    </>
  );
}
