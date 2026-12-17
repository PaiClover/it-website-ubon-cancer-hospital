"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  SEARCH_TYPES,
  SUGGESTED_SEARCH_TERMS,
  searchSite,
  type SearchDocType,
} from "@/lib/search";
import { HighlightedText } from "@/components/search/HighlightedText";
import {
  ArrowRightIcon,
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
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<SearchDocType | "ทั้งหมด">(
    "ทั้งหมด"
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const allMatchesForQuery = useMemo(() => searchSite(query, "ทั้งหมด"), [query]);

  const results = useMemo(() => {
    const filtered =
      selectedType === "ทั้งหมด"
        ? allMatchesForQuery
        : allMatchesForQuery.filter((item) => item.doc.type === selectedType);

    return query.trim() ? filtered.slice(0, 8) : filtered.slice(0, 6);
  }, [allMatchesForQuery, selectedType, query]);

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

  if (!isOpen) return null;

  const handleClose = () => {
    setQuery("");
    setSelectedType("ทั้งหมด");
    setActiveIndex(0);
    onClose();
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
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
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

      <div className="animate-modal-panel relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden border-y-2 border-navy-900 bg-canvas dark:border-medical-400/60 dark:bg-dark-canvas">
        {/* ช่องกรอกคำค้น */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4 sm:px-6 dark:border-dark-border">
          <SearchIcon className="h-5 w-5 shrink-0 text-medical-600 dark:text-medical-400" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="ค้นหาข่าวสาร ผลงาน IT ข้อมูลหน่วยงาน เช่น PDPA, HIS, เครือข่าย..."
            aria-label="พิมพ์คำค้นหา"
            className="w-full bg-transparent text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none sm:text-base dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveIndex(0);
                inputRef.current?.focus();
              }}
              className="text-xs font-semibold text-slate-500 transition-colors hover:text-navy-900 dark:text-slate-400 dark:hover:text-white"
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

        {/* แถบตัวกรองประเภทข้อมูลแบบเส้นใต้ */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-slate-200 px-5 pt-3 sm:px-6 dark:border-dark-border">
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
                onClick={() => {
                  setSelectedType(type);
                  setActiveIndex(0);
                }}
                className={`-mb-px inline-flex items-baseline gap-1 border-b-2 pb-2.5 text-xs transition-colors ${
                  active
                    ? "border-medical-600 font-bold text-medical-600 dark:border-medical-300 dark:text-medical-300"
                    : "border-transparent font-medium text-slate-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                <span>{type}</span>
                <span className="font-mono text-[10px] opacity-75">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* พื้นที่แสดงคำค้นแนะนำและผลลัพธ์ */}
        <div className="overflow-y-auto px-5 py-4 sm:px-6">
          {!query.trim() && (
            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-slate-200/80 pb-4 text-xs dark:border-dark-border">
              <span className="font-mono uppercase tracking-wider text-slate-400">
                คำค้นแนะนำ:
              </span>
              {SUGGESTED_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setQuery(term);
                    setActiveIndex(0);
                    inputRef.current?.focus();
                  }}
                  className="font-medium text-navy-900 underline-offset-4 transition-colors hover:text-medical-600 hover:underline dark:text-slate-200 dark:hover:text-medical-300"
                >
                  {term}
                </button>
              ))}
            </div>
          )}

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-bold text-navy-900 dark:text-slate-100">
                ไม่พบข้อมูลที่ตรงกับ “{query}”
              </p>
              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                ลองเปลี่ยนคำค้นหาให้สั้นลง หรือเลือกคำค้นแนะนำ เช่น PDPA, HIS, เครือข่าย
              </p>
            </div>
          ) : (
            <div>
              <p className="pb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {query.trim()
                  ? `พบผลลัพธ์ ${allMatchesForQuery.length} รายการ`
                  : "เนื้อหาแนะนำในเว็บไซต์"}
              </p>

              <ul
                role="listbox"
                aria-label="ผลลัพธ์การค้นหา"
                className="divide-y divide-slate-200/80 dark:divide-dark-border"
              >
                {results.map(({ doc }, index) => {
                  const isActive = index === clampedActiveIndex;
                  return (
                    <li key={doc.id} role="option" aria-selected={isActive}>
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
                          <div className="flex flex-wrap items-center gap-x-2 text-[11px]">
                            <span className="font-bold text-medical-600 dark:text-medical-400">
                              {doc.type}
                            </span>
                            <span className="text-slate-400">·</span>
                            <span className="text-slate-500 dark:text-slate-400">
                              {doc.category}
                            </span>
                            {doc.meta && (
                              <span className="font-mono text-[10px] text-slate-400">
                                · {doc.meta}
                              </span>
                            )}
                          </div>
                          <p
                            className={`mt-1 truncate text-sm font-bold ${
                              isActive
                                ? "text-medical-600 dark:text-medical-300"
                                : "text-navy-900 dark:text-slate-100"
                            }`}
                          >
                            <HighlightedText text={doc.title} query={query} />
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-slate-600 dark:text-slate-300">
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

        {/* แถบคำแนะนำคีย์ลัดและลิงก์ไปหน้าค้นหาแบบเต็ม */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-5 py-3.5 text-xs text-slate-500 sm:px-6 dark:border-dark-border dark:text-slate-400">
          <div className="hidden items-center gap-4 font-mono text-[11px] sm:flex">
            <span>↑↓ เลือก</span>
            <span>Enter เปิดดู</span>
            <span>Esc ปิด</span>
          </div>

          <Link
            href={fullSearchHref}
            onNavigate={handleClose}
            className="inline-flex items-center gap-1.5 border-b border-medical-600 pb-0.5 font-bold text-medical-600 transition-colors hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:text-white"
          >
            <span>ดูหน้าค้นหาแบบเต็ม</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
