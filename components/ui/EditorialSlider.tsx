"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

interface EditorialSliderProps {
  children: ReactNode;
  ariaLabel: string;
}

/**
 * แถบสไลเดอร์เลื่อนซ้าย–ขวาแบบเรียบ ไร้การ์ด ไร้กรอบ และไร้เงา
 * รองรับปุ่มลูกศรซ้าย–ขวา การปัดนิ้วบนมือถือ (CSS Scroll Snap) และตัวบอกตำแหน่งแบบเส้นบาง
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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const rafId = window.requestAnimationFrame(syncScrollState);

    const handleResize = () => syncScrollState();
    window.addEventListener("resize", handleResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [syncScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const step = getStepWidth();
    track.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  const scrollToStep = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = track.children[index] as HTMLElement | undefined;
    if (!target) return;
    track.scrollTo({
      left: target.offsetLeft,
      behavior: "smooth",
    });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={ariaLabel}>
      {/* แถบรายการเลื่อนแนวนอนไร้กรอบการ์ด */}
      <div
        ref={trackRef}
        onScroll={syncScrollState}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 md:gap-10"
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
