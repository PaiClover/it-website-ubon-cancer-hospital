"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

interface EditorialSliderProps {
  children: ReactNode;
  ariaLabel: string;
}

const DRAG_THRESHOLD_PX = 5;
const QUICK_SWIPE_PX = 25;
const QUICK_FLICK_VELOCITY = 0.22; // px/ms

/**
 * แถบสไลเดอร์เลื่อนซ้าย–ขวาแบบเรียบ ไร้การ์ด ไร้กรอบ และไร้เงา
 * รองรับคลิกลากปัดซ้าย–ขวาด้วยเมาส์พร้อมแรงเหวี่ยงลื่นไหล, ปุ่มลูกศรซ้าย–ขวา และปัดนิ้วบนมือถือ
 */
export function EditorialSlider({
  children,
  ariaLabel,
}: EditorialSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const total = items.length;

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(total > 1);
  const [activeStep, setActiveStep] = useState(0);
  const [stepCount, setStepCount] = useState(total);
  const [isDragging, setIsDragging] = useState(false);

  const suppressClickRef = useRef(false);
  const glideRafRef = useRef<number | null>(null);
  const cleanupDragListenersRef = useRef<(() => void) | null>(null);

  const stopGlide = useCallback(() => {
    if (glideRafRef.current !== null) {
      window.cancelAnimationFrame(glideRafRef.current);
      glideRafRef.current = null;
    }
  }, []);

  const getStepWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 0;
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement | undefined;
    if (second) {
      return Math.max(1, second.offsetLeft - first.offsetLeft);
    }
    return Math.max(1, first.offsetWidth);
  }, []);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentLeft = track.scrollLeft;

    setCanPrev(currentLeft > 4);
    setCanNext(maxScroll > 4 && currentLeft < maxScroll - 4);

    const step = getStepWidth();
    if (step > 0) {
      const maxIndex = Math.min(
        Math.max(0, Math.round(maxScroll / step)),
        Math.max(0, total - 1)
      );
      const count = maxIndex + 1;
      setStepCount(count);

      if (maxScroll > 4 && currentLeft >= maxScroll - 4) {
        setActiveStep(maxIndex);
      } else {
        const approxIndex = Math.round(currentLeft / step);
        setActiveStep(Math.min(Math.max(approxIndex, 0), maxIndex));
      }
    }
  }, [getStepWidth, total]);

  /** เลื่อนแบบ Ease-Out นุ่มนวลด้วย requestAnimationFrame แล้วคืนค่า scroll-snap เมื่อจบ */
  const animateScrollTo = useCallback(
    (targetLeft: number, durationMs = 340) => {
      const track = trackRef.current;
      if (!track) return;

      stopGlide();

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const clampedTarget = Math.min(Math.max(0, targetLeft), maxScroll);
      const startLeft = track.scrollLeft;
      const distance = clampedTarget - startLeft;

      if (Math.abs(distance) < 1) {
        track.scrollLeft = clampedTarget;
        track.style.scrollSnapType = "";
        syncScrollState();
        return;
      }

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        track.scrollLeft = clampedTarget;
        track.style.scrollSnapType = "";
        syncScrollState();
        return;
      }

      track.style.scrollSnapType = "none";
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        // Cubic ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        track.scrollLeft = startLeft + distance * eased;

        if (progress < 1) {
          glideRafRef.current = window.requestAnimationFrame(tick);
        } else {
          glideRafRef.current = null;
          track.scrollLeft = clampedTarget;
          track.style.scrollSnapType = "";
          syncScrollState();
        }
      };

      glideRafRef.current = window.requestAnimationFrame(tick);
    },
    [stopGlide, syncScrollState]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const rafId = window.requestAnimationFrame(syncScrollState);
    const handleResize = () => syncScrollState();
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      stopGlide();
      cleanupDragListenersRef.current?.();
    };
  }, [syncScrollState, stopGlide]);

  const getTargetLeft = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 0;
    const first = track.children[0] as HTMLElement;
    const target = track.children[index] as HTMLElement | undefined;
    if (!target) return 0;
    return Math.max(0, target.offsetLeft - first.offsetLeft);
  }, []);

  const scrollToStep = useCallback(
    (index: number) => {
      animateScrollTo(getTargetLeft(index), 320);
    },
    [animateScrollTo, getTargetLeft]
  );

  const scrollByStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStepWidth();
    if (step <= 0) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const maxIndex = Math.min(
      Math.max(0, Math.round(maxScroll / step)),
      Math.max(0, total - 1)
    );
    const nextIndex = Math.min(
      Math.max(activeStep + direction, 0),
      maxIndex
    );
    scrollToStep(nextIndex);
  };

  const handleMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    // ทำงานเฉพาะคลิกซ้าย และไม่ขวางการกดปุ่มภายใน (เช่น ปุ่มพรีวิวข่าว)
    if (event.button !== 0) return;
    const targetEl = event.target as HTMLElement | null;
    if (targetEl?.closest("button")) return;

    const track = trackRef.current;
    if (!track) return;

    // หยุดการลากลิงก์/รูปภาพของเบราว์เซอร์และปลด scroll-snap ทันทีเพื่อไม่ให้ดึงกลับระหว่างลาก
    event.preventDefault();
    stopGlide();
    track.style.scrollSnapType = "none";

    const startX = event.clientX;
    const startScrollLeft = track.scrollLeft;
    let lastX = startX;
    let lastTime = performance.now();
    let velocityX = 0; // px/ms (บวก = ปัดขวา, ลบ = ปัดซ้าย)
    let didDrag = false;

    const handleWindowMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const now = performance.now();
      const dt = Math.max(1, now - lastTime);

      // คำนวณความเร็วการปัดแบบ smoothed เพื่อรับแรงเหวี่ยงได้อย่างเป็นธรรมชาติ
      const instantVelocity = (moveEvent.clientX - lastX) / dt;
      velocityX = velocityX * 0.55 + instantVelocity * 0.45;
      lastX = moveEvent.clientX;
      lastTime = now;

      if (!didDrag && Math.abs(dx) >= DRAG_THRESHOLD_PX) {
        didDrag = true;
        setIsDragging(true);
      }

      if (didDrag) {
        track.scrollLeft = startScrollLeft - dx;
      }
    };

    const cleanup = () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
      window.removeEventListener("blur", handleWindowMouseUp);
      cleanupDragListenersRef.current = null;
    };

    const handleWindowMouseUp = (upEvent?: MouseEvent | FocusEvent) => {
      cleanup();
      setIsDragging(false);

      if (!didDrag) {
        track.style.scrollSnapType = "";
        return;
      }

      // ป้องกันการลั่นคลิกลิงก์ทันทีหลังปล่อยเมาส์จากการปัด
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);

      const endX =
        upEvent && "clientX" in upEvent ? upEvent.clientX : lastX;
      const dx = endX - startX;

      const step = getStepWidth();
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

      if (step > 0 && maxScroll > 0) {
        const maxIndex = Math.min(
          Math.max(0, Math.round(maxScroll / step)),
          Math.max(0, total - 1)
        );
        const startIndex = Math.round(startScrollLeft / step);
        const projectedLeft = track.scrollLeft - velocityX * 150;
        let targetIndex = Math.round(projectedLeft / step);

        // หากปัดเมาส์เร็วหรือลากเกินระยะขั้นต่ำ ให้เลื่อนไปยังรายการถัดไป/ก่อนหน้าทันที
        if (
          targetIndex === startIndex &&
          (Math.abs(dx) >= QUICK_SWIPE_PX ||
            Math.abs(velocityX) >= QUICK_FLICK_VELOCITY)
        ) {
          targetIndex = startIndex + (dx < 0 ? 1 : -1);
        }

        const clampedIndex = Math.min(Math.max(targetIndex, 0), maxIndex);
        animateScrollTo(getTargetLeft(clampedIndex), 320);
      } else {
        track.style.scrollSnapType = "";
      }
    };

    cleanupDragListenersRef.current = cleanup;
    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);
    window.addEventListener("blur", handleWindowMouseUp);
  };

  const handleClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      {/* แถบรายการเลื่อนแนวนอนไร้กรอบการ์ด รองรับคลิกลากปัดซ้าย–ขวาด้วยเมาส์ */}
      <div
        ref={trackRef}
        onScroll={syncScrollState}
        onMouseDown={handleMouseDown}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className={`no-scrollbar relative flex gap-6 overflow-x-auto pb-2 md:gap-10 ${
          isDragging
            ? "cursor-grabbing select-none"
            : "snap-x snap-mandatory md:cursor-grab"
        }`}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className="w-full shrink-0 snap-start md:w-[calc((100%-2.5rem)/2)] lg:w-[calc((100%-5rem)/3)]"
          >
            {child}
          </div>
        ))}
      </div>

      {/* แถบควบคุมเลื่อนซ้าย–ขวาแบบเรียบ คั่นด้วยพื้นที่ว่างและเส้นบาง */}
      {stepCount > 1 && (
        <div className="mt-8 flex items-center justify-between gap-4">
          {/* เส้นบอกตำแหน่งสไลด์ */}
          <div className="flex items-center gap-2">
            {Array.from({ length: stepCount }, (_, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  aria-label={`เลื่อนไปยังช่วงที่ ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`h-[2px] transition-all duration-300 ${
                    isActive
                      ? "w-8 bg-amber-glow-500"
                      : "w-4 bg-slate-300 hover:bg-slate-500 dark:bg-dark-border dark:hover:bg-slate-400"
                  }`}
                />
              );
            })}
            <span className="ml-2 font-mono text-[11px] text-slate-400">
              {String(activeStep + 1).padStart(2, "0")} /{" "}
              {String(stepCount).padStart(2, "0")}
            </span>
          </div>

          {/* ปุ่มลูกศรซ้าย–ขวาแบบไร้กรอบกล่อง */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label="เลื่อนดูรายการก่อนหน้า"
              className="group inline-flex items-center gap-1 border-b border-transparent pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-transparent disabled:hover:text-navy-900 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300 dark:disabled:hover:text-slate-200"
            >
              <ChevronLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-disabled:translate-x-0" />
              <span className="hidden sm:inline">ก่อนหน้า</span>
            </button>

            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-slate-200 dark:bg-dark-border"
            />

            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
              aria-label="เลื่อนดูรายการถัดไป"
              className="group inline-flex items-center gap-1 border-b border-transparent pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-transparent disabled:hover:text-navy-900 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300 dark:disabled:hover:text-slate-200"
            >
              <span className="hidden sm:inline">ถัดไป</span>
              <ChevronRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-disabled:translate-x-0" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
