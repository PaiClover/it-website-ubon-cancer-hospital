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
 * กำหนดจุด snap เฉพาะรายการแรกของแต่ละหน้า (ชุดละ 2 รายการบนมือถือ/แท็บเล็ต และ 3 รายการบนเดสก์ท็อป)
 * เพื่อให้การปัดเลื่อนแสดงชุดรายการใหม่ทั้งหมดโดยไม่แสดงรายการที่เพิ่งดูไปแล้วซ้ำ
 */
function getSlideSnapClass(idx: number): string {
  const isMobilePageStart = idx % 2 === 0;
  const isDesktopPageStart = idx % 3 === 0;

  if (isMobilePageStart && isDesktopPageStart) {
    return "snap-start snap-always";
  }
  if (isMobilePageStart) {
    return "snap-start snap-always lg:snap-align-none";
  }
  if (isDesktopPageStart) {
    return "lg:snap-start lg:snap-always";
  }
  return "";
}

/**
 * แถบสไลเดอร์เลื่อนซ้าย–ขวาแบบเรียบ ไร้การ์ด ไร้กรอบ และไร้เงา
 * เลื่อนทีละชุดเต็มหน้าจอ (2 รายการบนมือถือ/แท็บเล็ต, 3 รายการบนจอใหญ่) เพื่อไม่ให้แสดงรายการเดิมซ้ำ
 * รองรับคลิกลากปัดซ้าย–ขวาด้วยเมาส์พร้อมแรงเหวี่ยงลื่นไหล, ปุ่มลูกศรซ้าย–ขวา และปัดนิ้วบนมือถือ
 */
export function EditorialSlider({
  children,
  ariaLabel,
}: EditorialSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const total = items.length;

  // ช่องว่างเสริมท้ายแถบเมื่อจำนวนรายการหารจำนวนช่องต่อหน้าไม่ลงตัว เพื่อไม่ให้ดึงรายการจากหน้าก่อนหน้ากลับมาแสดงซ้ำ
  const mobileSpacerCount = total > 0 ? (2 - (total % 2)) % 2 : 0;
  const desktopSpacerCount = total > 0 ? (3 - (total % 3)) % 3 : 0;

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(total > 2);
  const [activePage, setActivePage] = useState(0);
  const [pageCount, setPageCount] = useState(Math.max(1, Math.ceil(total / 2)));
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

  /** คำนวณระยะ 1 ช่อง, จำนวนรายการต่อหน้า (2 หรือ 3) และจำนวนหน้าทั้งหมดจากขนาดจอจริง */
  const getLayoutMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track || total === 0) {
      return { colStep: 0, itemsPerPage: 2, totalPages: 1 };
    }

    const first = track.children[0] as HTMLElement | undefined;
    if (!first) {
      return { colStep: 0, itemsPerPage: 2, totalPages: 1 };
    }

    let colStep = Math.max(1, first.offsetWidth);
    for (let i = 1; i < track.children.length; i++) {
      const candidate = track.children[i] as HTMLElement;
      if (candidate.offsetWidth > 0) {
        colStep = Math.max(1, candidate.offsetLeft - first.offsetLeft);
        break;
      }
    }

    const gap = Math.max(0, colStep - first.offsetWidth);
    const itemsPerPage = Math.max(
      1,
      Math.round((track.clientWidth + gap) / colStep)
    );
    const totalPages = Math.max(1, Math.ceil(total / itemsPerPage));

    return { colStep, itemsPerPage, totalPages };
  }, [total]);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentLeft = track.scrollLeft;

    setCanPrev(currentLeft > 4);
    setCanNext(maxScroll > 4 && currentLeft < maxScroll - 4);

    const { colStep, itemsPerPage, totalPages } = getLayoutMetrics();
    const pageWidth = colStep * itemsPerPage;
    setPageCount(totalPages);

    if (pageWidth > 0) {
      const maxPageIndex = totalPages - 1;
      if (maxScroll > 4 && currentLeft >= maxScroll - 4) {
        setActivePage(maxPageIndex);
      } else {
        const approxPage = Math.round(currentLeft / pageWidth);
        setActivePage(Math.min(Math.max(approxPage, 0), maxPageIndex));
      }
    }
  }, [getLayoutMetrics]);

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

  const getPageTargetLeft = useCallback(
    (pageIndex: number) => {
      const track = trackRef.current;
      if (!track || total === 0) return 0;
      const { itemsPerPage } = getLayoutMetrics();
      const itemIndex = Math.min(Math.max(pageIndex, 0) * itemsPerPage, total - 1);
      const first = track.children[0] as HTMLElement | undefined;
      const target = track.children[itemIndex] as HTMLElement | undefined;
      if (!first || !target) return 0;
      return Math.max(0, target.offsetLeft - first.offsetLeft);
    },
    [getLayoutMetrics, total]
  );

  const scrollToPage = useCallback(
    (pageIndex: number) => {
      animateScrollTo(getPageTargetLeft(pageIndex), 340);
    },
    [animateScrollTo, getPageTargetLeft]
  );

  const scrollByPage = (direction: -1 | 1) => {
    const { totalPages } = getLayoutMetrics();
    const nextPage = Math.min(Math.max(activePage + direction, 0), totalPages - 1);
    scrollToPage(nextPage);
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

      const { colStep, itemsPerPage, totalPages } = getLayoutMetrics();
      const pageWidth = colStep * itemsPerPage;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

      if (pageWidth > 0 && maxScroll > 0) {
        const maxPageIndex = totalPages - 1;
        const startPage = Math.round(startScrollLeft / pageWidth);
        const projectedLeft = track.scrollLeft - velocityX * 150;
        let targetPage = Math.round(projectedLeft / pageWidth);

        // หากปัดเมาส์เร็วหรือลากเกินระยะขั้นต่ำ ให้เปลี่ยนไปยังชุดรายการถัดไป/ก่อนหน้าทันที
        if (
          targetPage === startPage &&
          (Math.abs(dx) >= QUICK_SWIPE_PX ||
            Math.abs(velocityX) >= QUICK_FLICK_VELOCITY)
        ) {
          targetPage = startPage + (dx < 0 ? 1 : -1);
        }

        const clampedPage = Math.min(Math.max(targetPage, 0), maxPageIndex);
        animateScrollTo(getPageTargetLeft(clampedPage), 340);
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
      {/* แถบรายการเลื่อนแนวนอนไร้กรอบการ์ด เลื่อนทีละชุดเต็มหน้าจอ */}
      <div
        ref={trackRef}
        onScroll={syncScrollState}
        onMouseDown={handleMouseDown}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className={`no-scrollbar relative flex gap-4 overflow-x-auto pb-2 sm:gap-6 md:gap-10 ${
          isDragging
            ? "cursor-grabbing select-none"
            : "snap-x snap-mandatory md:cursor-grab"
        }`}
      >
        {items.map((child, idx) => (
          <div
            key={idx}
            className={`w-[calc((100%-1rem)/2)] shrink-0 sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-2.5rem)/2)] lg:w-[calc((100%-5rem)/3)] ${getSlideSnapClass(
              idx
            )}`}
          >
            {child}
          </div>
        ))}

        {/* ช่องว่างเสริมสำหรับหน้าสุดท้ายบนมือถือ/แท็บเล็ตเมื่อจำนวนรายการเป็นเลขคี่ */}
        {Array.from({ length: mobileSpacerCount }, (_, idx) => (
          <div
            key={`mobile-spacer-${idx}`}
            aria-hidden="true"
            className="w-[calc((100%-1rem)/2)] shrink-0 sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-2.5rem)/2)] lg:hidden"
          />
        ))}

        {/* ช่องว่างเสริมสำหรับหน้าสุดท้ายบนเดสก์ท็อปเมื่อจำนวนรายการหาร 3 ไม่ลงตัว */}
        {Array.from({ length: desktopSpacerCount }, (_, idx) => (
          <div
            key={`desktop-spacer-${idx}`}
            aria-hidden="true"
            className="hidden shrink-0 lg:block lg:w-[calc((100%-5rem)/3)]"
          />
        ))}
      </div>

      {/* แถบควบคุมเลื่อนซ้าย–ขวาแบบเรียบ คั่นด้วยพื้นที่ว่างและเส้นบาง */}
      {pageCount > 1 && (
        <div className="mt-8 flex items-center justify-between gap-4">
          {/* เส้นบอกตำแหน่งหน้าสไลด์ */}
          <div className="flex items-center gap-2">
            {Array.from({ length: pageCount }, (_, idx) => {
              const isActive = idx === activePage;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToPage(idx)}
                  aria-label={`เลื่อนไปยังชุดที่ ${idx + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`h-[2px] transition-all duration-300 ${
                    isActive
                      ? "w-8 bg-amber-glow-500"
                      : "w-4 bg-slate-300 hover:bg-slate-500 dark:bg-dark-border dark:hover:bg-slate-400"
                  }`}
                />
              );
            })}
            <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
              {String(activePage + 1).padStart(2, "0")} /{" "}
              {String(pageCount).padStart(2, "0")}
            </span>
          </div>

          {/* ปุ่มลูกศรซ้าย–ขวาแบบไร้กรอบกล่อง */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => scrollByPage(-1)}
              disabled={!canPrev}
              aria-label="เลื่อนดูชุดก่อนหน้า"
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
              onClick={() => scrollByPage(1)}
              disabled={!canNext}
              aria-label="เลื่อนดูชุดถัดไป"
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
