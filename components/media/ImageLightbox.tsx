"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { CloseIcon } from "@/components/ui/Icons";

export interface ViewableImage {
  src: string;
  alt: string;
  title?: string;
}

interface PureImageViewerProps {
  image: ViewableImage | null;
  onClose: () => void;
}

/**
 * ตัวแสดงรูปภาพขนาดเต็มแบบเรียบง่าย — แสดงเฉพาะรูปภาพพร้อมหัวข้อภาพลอยบนพื้นหลังมืด
 * ไม่มีกรอบหน้าต่างพรีวิวหรือแถบเครื่องมือ ปิดได้ด้วยการคลิกนอกภาพ กดปุ่มปิด หรือกด Esc
 */
export function PureImageViewer({ image, onClose }: PureImageViewerProps) {
  useEffect(() => {
    if (!image) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose]);

  if (!image || typeof document === "undefined") {
    return null;
  }

  const isSvg = image.src.toLowerCase().endsWith(".svg");
  const displayTitle = image.title ?? image.alt;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={displayTitle}
      onClick={onClose}
      className="animate-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8"
    >
      {/* ปุ่มปิดมุมขวาบนแบบเรียบ ไร้กรอบ */}
      <button
        type="button"
        onClick={onClose}
        aria-label="ปิดรูปภาพ"
        className="fixed right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white sm:right-6 sm:top-6"
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      {/* แสดงเฉพาะรูปภาพคู่กับหัวข้อของภาพแบบเรียบ ไร้กรอบหน้าต่างพรีวิว */}
      <figure className="animate-modal-panel relative z-10 flex max-h-[92vh] max-w-[92vw] flex-col items-center gap-3.5">
        <Image
          src={image.src}
          alt={image.alt}
          width={1600}
          height={1600}
          sizes="92vw"
          unoptimized={isSvg}
          priority
          onClick={(event) => event.stopPropagation()}
          className="h-auto max-h-[calc(90vh-4rem)] w-auto max-w-[92vw] select-none object-contain"
        />

        {displayTitle && (
          <figcaption
            onClick={(event) => event.stopPropagation()}
            className="max-w-2xl text-center text-sm font-semibold leading-snug tracking-tight text-white/95 sm:text-base"
          >
            {displayTitle}
          </figcaption>
        )}
      </figure>
    </div>,
    document.body
  );
}

interface ImageLightboxProps {
  images: readonly ViewableImage[];
  activeIndex: number | null;
  onClose: () => void;
}

/** แสดงเฉพาะรูปภาพที่คลิกจากแกลเลอรีหรือเนื้อหา (ไร้หน้าต่างพรีวิว) */
export function ImageLightbox({
  images,
  activeIndex,
  onClose,
}: ImageLightboxProps) {
  const current =
    activeIndex !== null && images[activeIndex] !== undefined
      ? images[activeIndex]
      : null;

  return <PureImageViewer image={current} onClose={onClose} />;
}
