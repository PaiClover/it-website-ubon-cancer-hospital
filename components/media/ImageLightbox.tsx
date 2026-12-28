"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
} from "@/components/ui/Icons";

export interface ViewableImage {
  src: string;
  alt: string;
  title?: string;
}

interface PureImageViewerProps {
  image: ViewableImage | null;
  onClose: () => void;
  showTitle?: boolean;
  displayMode?: "default" | "qr" | "portrait" | "poster";
  onPrev?: () => void;
  onNext?: () => void;
  counterLabel?: string;
}

/**
 * ตัวแสดงรูปภาพขนาดเต็มแบบเรียบง่าย — แสดงรูปภาพเต็มสัดส่วนบนพื้นหลังมืด
 * รองรับปุ่มเลื่อนซ้าย-ขวา คีย์บอร์ด (ArrowLeft / ArrowRight / Esc) และการปัดนิ้วบนมือถือ
 */
export function PureImageViewer({
  image,
  onClose,
  showTitle = true,
  displayMode = "default",
  onPrev,
  onNext,
  counterLabel,
}: PureImageViewerProps) {
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    if (!image) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && onPrev) {
        event.preventDefault();
        onPrev();
      } else if (event.key === "ArrowRight" && onNext) {
        event.preventDefault();
        onNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, onClose, onPrev, onNext]);

  if (!image || typeof document === "undefined") {
    return null;
  }

  const isSvg = image.src.toLowerCase().endsWith(".svg");
  const isQr = displayMode === "qr";
  const isPortrait = displayMode === "portrait";
  const isPoster = displayMode === "poster";
  const displayTitle = showTitle ? (image.title ?? image.alt) : undefined;
  const hasNavigation = Boolean(onPrev && onNext);

  const handleTouchStart = (event: React.TouchEvent) => {
    if (!hasNavigation || event.touches.length !== 1) return;
    touchStartXRef.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (!hasNavigation || touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;

    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) >= 48) {
      if (deltaX < 0) {
        onNext?.();
      } else {
        onPrev?.();
      }
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.title ?? image.alt}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`animate-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/85 ${
        hasNavigation ? "px-3 py-14 sm:px-20 sm:py-8" : "p-4 sm:p-8"
      }`}
    >
      {/* ตัวนับลำดับภาพมุมซ้ายบน (แสดงเฉพาะเมื่อมีหลายภาพ) */}
      {counterLabel && (
        <span
          aria-live="polite"
          onClick={(event) => event.stopPropagation()}
          className="fixed left-4 top-4 z-20 inline-flex h-10 items-center text-xs font-semibold tracking-widest text-white/85 sm:left-6 sm:top-6 sm:text-sm"
        >
          {counterLabel}
        </span>
      )}

      {/* ปุ่มปิดมุมขวาบนแบบเรียบ ไร้กรอบ */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
        aria-label="ปิดรูปภาพ"
        className="fixed right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center text-white/80 transition-colors hover:text-white sm:right-6 sm:top-6"
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      {/* ปุ่มเลื่อนดูรูปภาพก่อนหน้า / ถัดไป (แสดงเฉพาะเมื่อมีมากกว่า 1 ภาพ) */}
      {hasNavigation && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onPrev?.();
            }}
            aria-label="รูปภาพก่อนหน้า"
            className="fixed left-2 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/55 text-white/90 transition-colors hover:bg-black/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeftIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNext?.();
            }}
            aria-label="รูปภาพถัดไป"
            className="fixed right-2 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/55 text-white/90 transition-colors hover:bg-black/80 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRightIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          </button>
        </>
      )}

      {/* แสดงรูปภาพเต็มสัดส่วน */}
      <figure className="animate-modal-panel relative z-10 flex max-h-full max-w-full flex-col items-center gap-3.5">
        <Image
          key={counterLabel ? `${counterLabel}-${image.src}` : image.src}
          src={image.src}
          alt={image.alt}
          width={1600}
          height={1600}
          sizes={
            isPoster
              ? "(max-width: 640px) 92vw, 750px"
              : isPortrait
                ? "(max-width: 640px) 86vw, 480px"
                : "92vw"
          }
          unoptimized={isSvg || isQr}
          priority
          onClick={(event) => event.stopPropagation()}
          className={
            isQr
              ? "block h-auto w-auto max-h-[calc(100svh-9rem)] max-w-[min(86vw,420px)] shrink-0 select-none rounded-lg bg-white sm:rounded-xl"
              : isPortrait
                ? "block h-auto w-auto max-h-[calc(100svh-9rem)] max-w-[min(86vw,460px)] shrink-0 select-none rounded-lg sm:rounded-xl"
                : isPoster
                  ? `block h-auto w-auto max-w-[min(92vw,680px)] shrink-0 select-none rounded-lg sm:rounded-xl ${
                      displayTitle
                        ? "max-h-[calc(100svh-9rem)]"
                        : "max-h-[calc(100svh-5.5rem)]"
                    }`
                  : `block h-auto w-auto shrink-0 select-none rounded-lg sm:rounded-xl ${
                      displayTitle
                        ? hasNavigation
                          ? "max-h-[calc(100svh-10rem)] max-w-[94vw] sm:max-h-[calc(100svh-9rem)] sm:max-w-[calc(100vw-10rem)]"
                          : "max-h-[calc(100svh-9rem)] max-w-[92vw]"
                        : "max-h-[calc(100svh-8rem)] max-w-[94vw] sm:max-h-[calc(100svh-5.5rem)] sm:max-w-[calc(100vw-10rem)]"
                    }`
          }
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
  onChangeIndex?: (nextIndex: number) => void;
  showTitle?: boolean;
}

/** แสดงรูปภาพขนาดเต็มพร้อมปุ่มเลื่อนดูรูปภาพอื่นในชุดเดียวกัน */
export function ImageLightbox({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
  showTitle = true,
}: ImageLightboxProps) {
  const current =
    activeIndex !== null && images[activeIndex] !== undefined
      ? images[activeIndex]
      : null;

  const canNavigate =
    activeIndex !== null && images.length > 1 && Boolean(onChangeIndex);

  const handlePrev = canNavigate
    ? () => {
        onChangeIndex?.((activeIndex - 1 + images.length) % images.length);
      }
    : undefined;

  const handleNext = canNavigate
    ? () => {
        onChangeIndex?.((activeIndex + 1) % images.length);
      }
    : undefined;

  return (
    <PureImageViewer
      image={current}
      onClose={onClose}
      showTitle={showTitle}
      onPrev={handlePrev}
      onNext={handleNext}
      counterLabel={
        canNavigate ? `${activeIndex + 1} / ${images.length}` : undefined
      }
    />
  );
}
