"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { MediaImage } from "@/data/media";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "@/components/ui/Icons";

interface ImageLightboxProps {
  images: readonly MediaImage[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

/**
 * หน้าต่างขยายดูภาพขนาดเต็มจอ (Lightbox) สไตล์มินิมอลไร้เงาและไร้ขอบมน
 */
export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onSelect,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;
  const total = images.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && total > 1) {
        onSelect((activeIndex + 1) % total);
      } else if (event.key === "ArrowLeft" && total > 1) {
        onSelect((activeIndex - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, total, onClose, onSelect]);

  if (!isOpen || activeIndex === null || typeof document === "undefined") {
    return null;
  }

  const current = images[activeIndex];
  const isSvg = current.src.toLowerCase().endsWith(".svg");

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="animate-backdrop fixed inset-0 bg-navy-950/90"
      />

      <div className="animate-modal-panel relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border-y border-white/20 bg-navy-950 text-white">
        {/* แถบด้านบน: ตัวนับรูปและปุ่มปิด */}
        <div className="flex items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5">
          <div className="flex items-baseline gap-3 text-xs">
            {total > 1 && (
              <span className="font-mono font-bold text-medical-300">
                0{activeIndex + 1} / 0{total}
              </span>
            )}
            <span className="line-clamp-1 font-medium text-slate-200">
              {current.alt}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างดูภาพขยาย"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
          >
            <span>ปิด</span>
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* พื้นที่ภาพหลัก + ปุ่มเลื่อนซ้าย-ขวา */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#0d0805] p-3 sm:p-6">
          <div className="relative h-[calc(92vh-195px)] min-h-[260px] max-h-[76vh] w-full">
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="(max-width: 1024px) 95vw, 960px"
              unoptimized={isSvg}
              className="object-contain"
              priority
            />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelect((activeIndex - 1 + total) % total)}
                aria-label="ภาพก่อนหน้า"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-navy-950/75 text-white transition-colors hover:bg-medical-600"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onSelect((activeIndex + 1) % total)}
                aria-label="ภาพถัดไป"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-navy-950/75 text-white transition-colors hover:bg-medical-600"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* คำบรรยายใต้ภาพและแถบเลือกภาพย่อ */}
        <div className="border-t border-white/15 bg-navy-950 px-5 py-4">
          {current.caption && (
            <p className="text-center text-xs leading-relaxed text-slate-200 sm:text-sm">
              {current.caption}
            </p>
          )}

          {total > 1 && (
            <div className="mt-3 flex items-center justify-center gap-2 overflow-x-auto pb-1">
              {images.map((img, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => onSelect(idx)}
                    aria-label={`ดูภาพที่ ${idx + 1}: ${img.alt}`}
                    aria-current={isSelected ? "true" : undefined}
                    className={`relative h-12 w-18 shrink-0 overflow-hidden border-b-2 transition-all ${
                      isSelected
                        ? "border-medical-300 opacity-100"
                        : "border-transparent opacity-50 hover:opacity-85"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="72px"
                      unoptimized={img.src.toLowerCase().endsWith(".svg")}
                      className="object-cover object-top"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
