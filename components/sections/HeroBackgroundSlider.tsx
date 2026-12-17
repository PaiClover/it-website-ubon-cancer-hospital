"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import type { HeroSlideImage } from "@/data/site";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "@/components/ui/Icons";

interface HeroBackgroundSliderProps {
  images: readonly HeroSlideImage[];
  intervalMs: number;
  /** เลเยอร์แอนิเมชัน SVG ที่เรนเดอร์จากฝั่ง Server */
  animatedOverlay?: ReactNode;
  /** เนื้อหาหลักด้านหน้า Hero ที่เรนเดอร์จากฝั่ง Server */
  children: ReactNode;
}

/**
 * ระบบสลับภาพปกเต็มหน้าจอแบบ Crossfade นุ่มนวล สไตล์หน้าปกนิตยสารมินิมอล
 */
export function HeroBackgroundSlider({
  images,
  intervalMs,
  animatedOverlay,
  children,
}: HeroBackgroundSliderProps) {
  const slideCount = images.length;
  const hasMultipleSlides = slideCount > 1;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [controlsHovered, setControlsHovered] = useState(false);

  const safeIndex = slideCount > 0 ? activeIndex % slideCount : 0;

  useEffect(() => {
    if (!hasMultipleSlides || isPaused || controlsHovered) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, Math.max(intervalMs, 2500));

    return () => window.clearInterval(timer);
  }, [hasMultipleSlides, isPaused, controlsHovered, intervalMs, slideCount]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const activeSlide = images[safeIndex];

  return (
    <section
      aria-label="ส่วนเปิดตัวเว็บไซต์งานเทคโนโลยีสารสนเทศ"
      className="relative flex min-h-[calc(100svh-65px)] flex-col justify-between overflow-hidden border-b border-slate-200 bg-navy-900 text-white sm:min-h-[calc(100svh-73px)] dark:border-dark-border dark:bg-[#2c0b0b]"
    >
      {/* 1. เลเยอร์ภาพสไลด์เต็มหน้าจอแบบ Crossfade นุ่มนวล */}
      {slideCount > 0 && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          {images.map((slide, index) => {
            const isActive = index === safeIndex;
            const isSvg = slide.src.toLowerCase().endsWith(".svg");

            return (
              <div
                key={`${slide.src}-${index}`}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                  unoptimized={isSvg}
                  className={`object-cover transition-transform duration-[6500ms] ease-out motion-reduce:transform-none ${
                    isActive ? "scale-[1.04]" : "scale-100"
                  }`}
                />
              </div>
            );
          })}

          {/* ฟิล์มโปร่งแสงสม่ำเสมอเพื่อให้ตัวอักษรหน้าปกคมชัด */}
          <div className="absolute inset-0 bg-navy-950/68" />
        </div>
      )}

      {/* 2. เลเยอร์ลายเส้นโครงข่ายดิจิทัลบางเบา */}
      {animatedOverlay}

      {/* 3. เนื้อหาหน้าปกนิตยสาร */}
      {children}

      {/* 4. แถบด้านล่างคั่นด้วยเส้นแนวนอนบาง ไม่มีกล่องควบคุม */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/20 pt-4 md:flex-row">
          <div className="hidden flex-1 md:block">
            {hasMultipleSlides && activeSlide?.caption && (
              <p className="truncate font-mono text-[11px] tracking-wider text-slate-200/90">
                {activeSlide.caption}
              </p>
            )}
          </div>

          <a
            href="#home-news"
            aria-label="เลื่อนลงเพื่อดูเนื้อหาด้านล่าง"
            className="group inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-slate-200 transition-colors hover:text-medical-300"
          >
            <span>เลื่อนลง</span>
            <ChevronDownIcon className="animate-scroll-cue h-4 w-4 text-medical-300" />
          </a>

          <div className="flex flex-1 justify-center md:justify-end">
            {hasMultipleSlides && (
              <div
                role="region"
                aria-label="ตัวควบคุมภาพพื้นหลังสไลด์"
                onMouseEnter={() => setControlsHovered(true)}
                onMouseLeave={() => setControlsHovered(false)}
                className="inline-flex items-center gap-3 text-slate-200"
              >
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="ภาพพื้นหลังก่อนหน้า"
                  className="inline-flex h-7 w-7 items-center justify-center transition-colors hover:text-medical-300"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-2">
                  {images.map((slide, index) => {
                    const isActive = index === safeIndex;
                    return (
                      <button
                        key={`${slide.src}-dot-${index}`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`แสดงภาพพื้นหลังที่ ${index + 1}: ${slide.alt}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`h-[2px] transition-all duration-300 ${
                          isActive
                            ? "w-7 bg-medical-300"
                            : "w-3 bg-white/35 hover:bg-white/75"
                        }`}
                      />
                    );
                  })}
                </div>

                <span className="font-mono text-[11px] text-slate-300">
                  0{safeIndex + 1} / 0{slideCount}
                </span>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="ภาพพื้นหลังถัดไป"
                  className="inline-flex h-7 w-7 items-center justify-center transition-colors hover:text-medical-300"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>

                <span aria-hidden="true" className="h-3.5 w-px bg-white/25" />

                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={
                    isPaused
                      ? "เล่นการเปลี่ยนภาพอัตโนมัติต่อ"
                      : "หยุดการเปลี่ยนภาพอัตโนมัติชั่วคราว"
                  }
                  aria-pressed={isPaused}
                  title={isPaused ? "เล่นต่อ" : "หยุดชั่วคราว"}
                  className="inline-flex h-7 w-7 items-center justify-center text-medical-300 transition-colors hover:text-white"
                >
                  {isPaused ? (
                    <PlayIcon className="h-3.5 w-3.5" />
                  ) : (
                    <PauseIcon className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
