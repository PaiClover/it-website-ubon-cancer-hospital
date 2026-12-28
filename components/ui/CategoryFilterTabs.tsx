"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

export interface CategoryFilterOption<T extends string> {
  value: T;
  label: string;
  count: number;
}

interface CategoryFilterTabsProps<T extends string> {
  options: readonly CategoryFilterOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

/**
 * แถบแท็บกรองหมวดหมู่สไตล์เส้นคั่นแนวนอน (ไร้กล่อง ไร้เงา)
 * รองรับการเลื่อนซ้าย-ขวาด้วยปุ่มลูกศร, คลิกเมาส์ค้างลาก, ลูกกลิ้งเมาส์ และปัดนิ้วบนมือถือ
 */
export function CategoryFilterTabs<T extends string>({
  options,
  selected,
  onSelect,
  ariaLabel,
  className = "mb-8 sm:mb-10",
}: CategoryFilterTabsProps<T>) {
  const tabsRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const suppressClickRef = useRef(false);
  const cleanupDragListenersRef = useRef<(() => void) | null>(null);

  const isOverflowing = canScrollLeft || canScrollRight;

  const updateScrollState = useCallback(() => {
    const el = tabsRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  const scrollTabs = (direction: "left" | "right") => {
    const el = tabsRef.current;
    if (!el) return;
    const step = Math.max(160, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const el = tabsRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;

    const startX = event.clientX;
    const startScrollLeft = el.scrollLeft;
    let didDrag = false;

    const handleWindowMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      if (!didDrag && Math.abs(dx) >= 4) {
        didDrag = true;
        setIsDragging(true);
      }

      if (didDrag) {
        el.scrollLeft = startScrollLeft - dx;
        updateScrollState();
      }
    };

    const cleanup = () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);
      window.removeEventListener("blur", handleWindowMouseUp);
      cleanupDragListenersRef.current = null;
    };

    const handleWindowMouseUp = () => {
      cleanup();
      setIsDragging(false);

      if (!didDrag) return;

      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
    };

    cleanupDragListenersRef.current?.();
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

  useEffect(() => {
    const rafId = window.requestAnimationFrame(updateScrollState);
    const el = tabsRef.current;
    let cancelled = false;

    document.fonts?.ready.then(() => {
      if (!cancelled) {
        updateScrollState();
      }
    });

    const handleWheel = (wheelEvent: WheelEvent) => {
      if (!el || el.scrollWidth <= el.clientWidth + 2) return;
      if (Math.abs(wheelEvent.deltaY) > Math.abs(wheelEvent.deltaX)) {
        wheelEvent.preventDefault();
        el.scrollLeft += wheelEvent.deltaY;
        updateScrollState();
      }
    };

    el?.addEventListener("wheel", handleWheel, { passive: false });

    if (typeof ResizeObserver !== "undefined" && el) {
      const observer = new ResizeObserver(updateScrollState);
      observer.observe(el);
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(rafId);
        el.removeEventListener("wheel", handleWheel);
        observer.disconnect();
        cleanupDragListenersRef.current?.();
      };
    }

    window.addEventListener("resize", updateScrollState);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      el?.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", updateScrollState);
      cleanupDragListenersRef.current?.();
    };
  }, [options.length, updateScrollState]);

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {isOverflowing && (
        <button
          type="button"
          onClick={() => scrollTabs("left")}
          disabled={!canScrollLeft}
          aria-label="เลื่อนดูหมวดหมู่ทางซ้าย"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-medical-600 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 disabled:cursor-default disabled:opacity-35 disabled:hover:border-slate-200 disabled:hover:bg-transparent sm:h-9 sm:w-9 dark:border-dark-border dark:text-medical-300 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:disabled:hover:border-dark-border dark:disabled:hover:bg-transparent"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
      )}

      <div
        ref={tabsRef}
        role="tablist"
        aria-label={ariaLabel}
        onScroll={updateScrollState}
        onMouseDown={handleMouseDown}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className={`no-scrollbar flex min-w-0 flex-1 select-none items-center gap-2 overflow-x-auto py-0.5 ${
          isOverflowing
            ? isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : ""
        }`}
      >
        {options.map((option) => {
          const active = selected === option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={(event) => {
                onSelect(option.value);
                event.currentTarget.scrollIntoView({
                  behavior: "smooth",
                  block: "nearest",
                  inline: "center",
                });
              }}
              className={`inline-flex shrink-0 items-baseline gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-[13px] transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                isDragging ? "cursor-grabbing" : "cursor-pointer"
              } ${
                active
                  ? "bg-medical-600 font-semibold text-white dark:bg-medical-300 dark:text-navy-950"
                  : "border border-slate-200 bg-transparent font-medium text-slate-600 hover:border-slate-300 hover:bg-slate-100/80 hover:text-navy-900 dark:border-dark-border dark:text-slate-300 dark:hover:border-white/25 dark:hover:bg-white/10 dark:hover:text-white"
              }`}
            >
              <span>{option.label}</span>
              <span className="text-xs opacity-80">({option.count})</span>
            </button>
          );
        })}
      </div>

      {isOverflowing && (
        <button
          type="button"
          onClick={() => scrollTabs("right")}
          disabled={!canScrollRight}
          aria-label="เลื่อนดูหมวดหมู่ทางขวา"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-medical-600 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 disabled:cursor-default disabled:opacity-35 disabled:hover:border-slate-200 disabled:hover:bg-transparent sm:h-9 sm:w-9 dark:border-dark-border dark:text-medical-300 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:disabled:hover:border-dark-border dark:disabled:hover:bg-transparent"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
