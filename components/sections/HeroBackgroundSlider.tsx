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
 * ระบบสลับภาพพื้นหลังเต็มหน้าจอแบบ Crossfade นุ่มนวล (Smooth Opacity Crossfade)
 * - สลับภาพอัตโนมัติตามเวลาที่กำหนด (หยุดอัตโนมัติเมื่อสลับแท็บหรือตั้งค่า prefers-reduced-motion)
 * - มีปุ่มเลื่อนซ้าย-ขวา จุดเลือกสไลด์ และปุ่มหยุด/เล่นชั่วคราว (แสดงเฉพาะเมื่อมี 2 ภาพขึ้นไป)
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
      className="relative flex min-h-[calc(100svh-93px)] flex-col justify-between overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-navy-950 via-navy-900 to-[#0a2f44] bg-tech-grid-dark text-white sm:min-h-[calc(100svh-101px)] dark:border-dark-border dark:from-[#06101c] dark:via-[#08192b] dark:to-[#0a283a]"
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
                    isActive ? "scale-[1.05]" : "scale-100"
                  }`}
                />
              </div>
            );
          })}

          {/* เลเยอร์ไล่สี Clinical Navy แบบสมมาตร เพื่อให้ข้อความกึ่งกลางคมชัดและเห็นพื้นหลังได้เต็มตา */}
          <div className="absolute inset-0 bg-navy-950/55" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/55 via-navy-900/35 to-navy-950/80" />
        </div>
      )}

      {/* 2. เลเยอร์ภาพแอนิเมชันโครงข่ายดิจิทัลการแพทย์ */}
      {animatedOverlay}

      {/* 3. เนื้อหาหลักด้านหน้า Hero */}
      {children}

      {/* 4. แถบด้านล่าง: ปุ่มเลื่อนลง + แผงควบคุมสไลด์ (เมื่อมี 2 ภาพขึ้นไป) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-5 pt-2 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-3 md:flex-row">
          {/* ช่องเว้นสมดุลด้านซ้ายบนจอใหญ่เพื่อให้ปุ่มเลื่อนลงอยู่กึ่งกลาง */}
          <div className="hidden flex-1 md:block">
            {hasMultipleSlides && activeSlide?.caption && (
              <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-navy-950/45 px-3 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-medical-400" />
                <span className="truncate">{activeSlide.caption}</span>
              </p>
            )}
          </div>

          {/* ปุ่มนำทางเลื่อนลงด้านล่าง */}
          <a
            href="#home-about"
            aria-label="เลื่อนลงเพื่อดูเนื้อหาด้านล่าง"
            className="group inline-flex flex-col items-center gap-1 rounded-full px-4 py-1 text-xs font-medium text-slate-300 transition-colors hover:text-medical-200"
          >
            <span>เลื่อนลงเพื่อดูข้อมูลเพิ่มเติม</span>
            <span className="animate-scroll-cue inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/8 text-medical-200 transition-colors group-hover:border-medical-400/60 group-hover:bg-medical-600/25">
              <ChevronDownIcon className="h-4 w-4" />
            </span>
          </a>

          {/* แผงควบคุมสไลด์ (ซ่อนอัตโนมัติเมื่อมีน้อยกว่า 2 ภาพ) */}
          <div className="flex flex-1 justify-center md:justify-end">
            {hasMultipleSlides && (
              <div
                role="region"
                aria-label="ตัวควบคุมภาพพื้นหลังสไลด์"
                onMouseEnter={() => setControlsHovered(true)}
                onMouseLeave={() => setControlsHovered(false)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-navy-950/60 px-2.5 py-1.5 backdrop-blur-md"
              >
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="ภาพพื้นหลังก่อนหน้า"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-200 transition-colors hover:bg-white/12 hover:text-white"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>

                {/* จุดเลือกสไลด์ (Indicator Dots) */}
                <div className="flex items-center gap-1.5 px-1">
                  {images.map((slide, index) => {
                    const isActive = index === safeIndex;
                    return (
                      <button
                        key={`${slide.src}-dot-${index}`}
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        aria-label={`แสดงภาพพื้นหลังที่ ${index + 1}: ${slide.alt}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-6 bg-medical-400"
                            : "w-2 bg-white/35 hover:bg-white/65"
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="ภาพพื้นหลังถัดไป"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-200 transition-colors hover:bg-white/12 hover:text-white"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>

                <span
                  aria-hidden="true"
                  className="h-4 w-px bg-white/15"
                />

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
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-medical-200 transition-colors hover:bg-white/12 hover:text-white"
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
