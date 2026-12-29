"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  MAX_SEARCH_QUERY_LENGTH,
  SEARCH_TYPES,
  searchSite,
  type SearchDocType,
} from "@/lib/search";
import { HighlightedText } from "@/components/search/HighlightedText";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  SearchIcon,
} from "@/components/ui/Icons";

interface SiteSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SiteSearchModal({ isOpen, onClose }: SiteSearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const resultItemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<SearchDocType | "ทั้งหมด">(
    "ทั้งหมด"
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isDraggingTabs, setIsDraggingTabs] = useState(false);

  const suppressTabClickRef = useRef(false);
  const cleanupDragListenersRef = useRef<(() => void) | null>(null);

  const updateTabScrollState = useCallback(() => {
    const el = tabsRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  const scrollTabs = (direction: "left" | "right") => {
    const el = tabsRef.current;
    if (!el) return;
    const step = Math.max(180, Math.round(el.clientWidth * 0.6));
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleTabsMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const el = tabsRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;

    const startX = event.clientX;
    const startScrollLeft = el.scrollLeft;
    let didDrag = false;

    const handleWindowMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      if (!didDrag && Math.abs(dx) >= 4) {
        didDrag = true;
        setIsDraggingTabs(true);
      }

      if (didDrag) {
        el.scrollLeft = startScrollLeft - dx;
        updateTabScrollState();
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
      setIsDraggingTabs(false);

      if (!didDrag) return;

      suppressTabClickRef.current = true;
      window.setTimeout(() => {
        suppressTabClickRef.current = false;
      }, 60);
    };

    cleanupDragListenersRef.current?.();
    cleanupDragListenersRef.current = cleanup;
    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);
    window.addEventListener("blur", handleWindowMouseUp);
  };

  const handleTabsClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (suppressTabClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressTabClickRef.current = false;
    }
  };

  const allMatchesForQuery = useMemo(() => searchSite(query, "ทั้งหมด"), [query]);

  const results = useMemo(
    () =>
      selectedType === "ทั้งหมด"
        ? allMatchesForQuery
        : allMatchesForQuery.filter((item) => item.doc.type === selectedType),
    [allMatchesForQuery, selectedType]
  );

  const clampedActiveIndex =
    results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const rafId = window.requestAnimationFrame(updateTabScrollState);
    const el = tabsRef.current;

    const handleWheel = (wheelEvent: WheelEvent) => {
      if (!el || el.scrollWidth <= el.clientWidth) return;
      if (Math.abs(wheelEvent.deltaY) > Math.abs(wheelEvent.deltaX)) {
        wheelEvent.preventDefault();
        el.scrollLeft += wheelEvent.deltaY;
        updateTabScrollState();
      }
    };

    el?.addEventListener("wheel", handleWheel, { passive: false });

    if (typeof ResizeObserver !== "undefined" && el) {
      const observer = new ResizeObserver(updateTabScrollState);
      observer.observe(el);
      return () => {
        window.cancelAnimationFrame(rafId);
        el.removeEventListener("wheel", handleWheel);
        observer.disconnect();
        cleanupDragListenersRef.current?.();
      };
    }

    window.addEventListener("resize", updateTabScrollState);
    return () => {
      window.cancelAnimationFrame(rafId);
      el?.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", updateTabScrollState);
      cleanupDragListenersRef.current?.();
    };
  }, [isOpen, query, updateTabScrollState]);

  if (!isOpen) return null;

  const handleClose = () => {
    cleanupDragListenersRef.current?.();
    setIsDraggingTabs(false);
    setQuery("");
    setSelectedType("ทั้งหมด");
    setActiveIndex(0);
    if (tabsRef.current) {
      tabsRef.current.scrollLeft = 0;
    }
    if (resultsContainerRef.current) {
      resultsContainerRef.current.scrollTop = 0;
    }
    onClose();
  };

  const scrollResultIntoView = (index: number) => {
    window.requestAnimationFrame(() => {
      resultItemRefs.current[index]?.scrollIntoView({
        block: "nearest",
      });
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      handleClose();
      return;
    }

    if (results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = (clampedActiveIndex + 1) % results.length;
      setActiveIndex(nextIndex);
      scrollResultIntoView(nextIndex);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const nextIndex =
        (clampedActiveIndex - 1 + results.length) % results.length;
      setActiveIndex(nextIndex);
      scrollResultIntoView(nextIndex);
    } else if (event.key === "Enter") {
      const target = results[clampedActiveIndex];
      if (target) {
        event.preventDefault();
        handleClose();
        router.push(target.doc.href);
      }
    }
  };

  const fullSearchHref = query.trim()
    ? `/search?q=${encodeURIComponent(query.trim())}`
    : "/search";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ค้นหาข้อมูลภายในเว็บไซต์"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-12 sm:pt-20"
    >
      <div
        aria-hidden="true"
        onClick={handleClose}
        className="animate-backdrop fixed inset-0 bg-navy-950/75"
      />

      <div className="animate-modal-panel relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas sm:rounded-2xl dark:border-white/20 dark:bg-dark-canvas">
        {/* ช่องกรอกคำค้น */}
        <div className="flex shrink-0 items-center gap-3 border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-dark-border">
          <SearchIcon className="h-5 w-5 shrink-0 text-medical-600 dark:text-medical-400" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            maxLength={MAX_SEARCH_QUERY_LENGTH}
            onChange={(event) => {
              setQuery(event.target.value.slice(0, MAX_SEARCH_QUERY_LENGTH));
              setActiveIndex(0);
              if (resultsContainerRef.current) {
                resultsContainerRef.current.scrollTop = 0;
              }
            }}
            onKeyDown={handleKeyDown}
            placeholder="พิมพ์คำที่ต้องการค้นหา"
            aria-label="พิมพ์คำค้นหา"
            className="w-full bg-transparent text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none sm:text-base dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                if (resultsContainerRef.current) {
                  resultsContainerRef.current.scrollTop = 0;
                }
                inputRef.current?.focus();
              }}
              className="shrink-0 cursor-pointer text-xs font-semibold text-slate-500 transition-colors hover:text-navy-900 dark:text-slate-400 dark:hover:text-white"
            >
              ล้าง
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            aria-label="ปิดหน้าต่างค้นหา"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-slate-500 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* แถบตัวกรองประเภทข้อมูลมุมโค้งมน พร้อมปุ่มลูกศรเลื่อนซ้าย-ขวา */}
        <div className="flex shrink-0 items-center gap-1.5 border-b border-slate-200 px-2.5 py-2.5 sm:px-3 dark:border-dark-border">
          <button
            type="button"
            onClick={() => scrollTabs("left")}
            disabled={!canScrollLeft}
            aria-label="เลื่อนดูแท็บหมวดหมู่ทางซ้าย"
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-medical-600 transition-colors hover:bg-slate-100 hover:text-navy-900 disabled:cursor-default disabled:text-slate-300 disabled:hover:bg-transparent dark:text-medical-300 dark:hover:bg-white/10 dark:hover:text-white dark:disabled:text-slate-700 dark:disabled:hover:bg-transparent"
          >
            <ChevronLeftIcon className="h-4 w-4" />
          </button>

          <div
            ref={tabsRef}
            onScroll={updateTabScrollState}
            onMouseDown={handleTabsMouseDown}
            onClickCapture={handleTabsClickCapture}
            onDragStart={(event) => event.preventDefault()}
            className={`no-scrollbar flex min-w-0 flex-1 select-none items-center gap-1.5 overflow-x-auto ${
              isDraggingTabs ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {(["ทั้งหมด", ...SEARCH_TYPES] as const).map((type) => {
              const count =
                type === "ทั้งหมด"
                  ? allMatchesForQuery.length
                  : allMatchesForQuery.filter((item) => item.doc.type === type)
                      .length;
              const active = selectedType === type;

              return (
                <button
                  key={type}
                  type="button"
                  onClick={(event) => {
                    setSelectedType(type);
                    setActiveIndex(0);
                    if (resultsContainerRef.current) {
                      resultsContainerRef.current.scrollTop = 0;
                    }
                    event.currentTarget.scrollIntoView({
                      behavior: "smooth",
                      block: "nearest",
                      inline: "center",
                    });
                  }}
                  className={`inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs transition-colors sm:text-[13px] ${
                    isDraggingTabs ? "cursor-grabbing" : "cursor-pointer"
                  } ${
                    active
                      ? "bg-medical-600 font-semibold text-white dark:bg-medical-300 dark:text-navy-950"
                      : "font-medium text-slate-600 hover:bg-slate-100 hover:text-navy-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  <span>{type}</span>
                  <span className="text-[11px] opacity-80">
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollTabs("right")}
            disabled={!canScrollRight}
            aria-label="เลื่อนดูแท็บหมวดหมู่ทางขวา"
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-medical-600 transition-colors hover:bg-slate-100 hover:text-navy-900 disabled:cursor-default disabled:text-slate-300 disabled:hover:bg-transparent dark:text-medical-300 dark:hover:bg-white/10 dark:hover:text-white dark:disabled:text-slate-700 dark:disabled:hover:bg-transparent"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        </div>

        {/* พื้นที่แสดงผลลัพธ์ทั้งหมดของหมวดที่เลือก เลื่อนขึ้น-ลงได้ */}
        <div
          ref={resultsContainerRef}
          className="editorial-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4 sm:px-6"
        >
          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-bold text-navy-900 dark:text-slate-100">
                ไม่พบข้อมูลที่ตรงกับ “{query}”
              </p>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                ลองเปลี่ยนคำค้นหาให้สั้นลง หรือลองค้นหาด้วยคำสำคัญอื่น
              </p>
            </div>
          ) : (
            <div>
              <p className="pb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                {query.trim()
                  ? `พบผลลัพธ์ ${results.length} รายการ`
                  : selectedType === "ทั้งหมด"
                    ? `ข้อมูลทั้งหมดในเว็บไซต์ (${results.length} รายการ)`
                    : `${selectedType} (${results.length} รายการ)`}
              </p>

              <ul
                role="listbox"
                aria-label="ผลลัพธ์การค้นหา"
                className="divide-y divide-slate-200/80 dark:divide-dark-border"
              >
                {results.map(({ doc }, index) => {
                  const isActive = index === clampedActiveIndex;
                  return (
                    <li
                      key={doc.id}
                      ref={(el) => {
                        resultItemRefs.current[index] = el;
                      }}
                      role="option"
                      aria-selected={isActive}
                    >
                      <Link
                        href={doc.href}
                        onMouseEnter={() => setActiveIndex(index)}
                        onNavigate={handleClose}
                        className={`flex items-baseline justify-between gap-4 py-3.5 transition-colors ${
                          isActive
                            ? "border-l-2 border-medical-600 pl-3 dark:border-medical-300"
                            : ""
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 text-xs">
                            <span className="font-bold text-medical-600 dark:text-medical-400">
                              {doc.type}
                            </span>
                            <span className="text-slate-400">·</span>
                            <span className="text-slate-500 dark:text-slate-400">
                              {doc.category}
                            </span>
                            {doc.meta && (
                              <span className="text-slate-500 dark:text-slate-400">
                                · {doc.meta}
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-1 truncate text-sm font-semibold ${
                              isActive
                                ? "text-medical-600 dark:text-medical-300"
                                : "text-navy-900 dark:text-slate-100"
                            }`}
                          >
                            <HighlightedText text={doc.title} query={query} />
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[13px] text-slate-600 dark:text-slate-300">
                            <HighlightedText
                              text={doc.description}
                              query={query}
                            />
                          </p>
                        </div>

                        <ArrowRightIcon
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            isActive
                              ? "translate-x-0.5 text-medical-600 dark:text-medical-300"
                              : "text-slate-300 dark:text-slate-600"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* ปุ่มนำทางไปหน้าค้นหาแบบเต็ม */}
        <div className="flex shrink-0 items-center justify-end border-t border-slate-200 px-5 py-3.5 sm:px-6 dark:border-dark-border">
          <Link
            href={fullSearchHref}
            onNavigate={handleClose}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:text-[13px] dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
          >
            <span>ดูหน้าค้นหาแบบเต็ม</span>
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
