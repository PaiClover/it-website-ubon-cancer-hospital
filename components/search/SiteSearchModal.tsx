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
  BuildingIcon,
  CloseIcon,
  CpuIcon,
  FileTextIcon,
  LayersIcon,
  NewspaperIcon,
  SearchIcon,
} from "@/components/ui/Icons";

interface SiteSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function TypeIcon({ type }: { type: SearchDocType }) {
  switch (type) {
    case "ข่าวสาร":
      return <NewspaperIcon className="h-4 w-4 text-medical-600 dark:text-medical-400" />;
    case "ผลงาน IT":
      return <CpuIcon className="h-4 w-4 text-cyber-600 dark:text-cyber-400" />;
    case "เอกสารเผยแพร่":
      return <FileTextIcon className="h-4 w-4 text-rose-600 dark:text-rose-400" />;
    case "ข้อมูลหน่วยงาน":
      return <BuildingIcon className="h-4 w-4 text-navy-700 dark:text-slate-200" />;
    case "หน้าเว็บไซต์":
      return <LayersIcon className="h-4 w-4 text-slate-500 dark:text-slate-400" />;
  }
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
        className="animate-backdrop fixed inset-0 bg-navy-950/70 backdrop-blur-xs"
      />

      <div className="animate-modal-panel relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-dark-border dark:bg-dark-surface">
        {/* ช่องกรอกคำค้น */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 sm:px-5 dark:border-dark-border">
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
              className="rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-navy-900 dark:text-slate-400 dark:hover:bg-dark-elevated dark:hover:text-white"
            >
              ล้าง
            </button>
          )}
          <button
            type="button"
            onClick={handleClose}
            aria-label="ปิดหน้าต่างค้นหา"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-900 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300 dark:hover:bg-navy-800 dark:hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        {/* แถบตัวกรองประเภทข้อมูล */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 bg-slate-50/80 px-4 py-2.5 sm:px-5 dark:border-dark-border dark:bg-dark-elevated/60">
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
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-navy-900 text-white dark:bg-medical-600"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-navy-900 dark:bg-dark-surface dark:text-slate-300 dark:ring-dark-border dark:hover:text-white"
                }`}
              >
                <span>{type}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? "text-medical-200 dark:text-white" : "text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* พื้นที่แสดงคำค้นแนะนำและผลลัพธ์ */}
        <div className="overflow-y-auto p-3 sm:p-4">
          {!query.trim() && (
            <div className="mb-4 px-1">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                คำค้นแนะนำ
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {SUGGESTED_SEARCH_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      setActiveIndex(0);
                      inputRef.current?.focus();
                    }}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-navy-900 transition-colors hover:border-medical-500/50 hover:bg-medical-50 hover:text-medical-700 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-10 text-center dark:border-dark-border dark:bg-dark-elevated/50">
              <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                ไม่พบข้อมูลที่ตรงกับ “{query}”
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                ลองเปลี่ยนคำค้นหาให้สั้นลง หรือเลือกคำค้นแนะนำ เช่น PDPA, HIS, เครือข่าย
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="px-2 pb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                {query.trim()
                  ? `พบผลลัพธ์ ${allMatchesForQuery.length} รายการ`
                  : "เนื้อหาแนะนำในเว็บไซต์"}
              </p>

              <ul
                role="listbox"
                aria-label="ผลลัพธ์การค้นหา"
                className="space-y-1"
              >
                {results.map(({ doc }, index) => {
                  const isActive = index === clampedActiveIndex;
                  return (
                    <li key={doc.id} role="option" aria-selected={isActive}>
                      <Link
                        href={doc.href}
                        onMouseEnter={() => setActiveIndex(index)}
                        onNavigate={handleClose}
                        className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                          isActive
                            ? "bg-medical-50/85 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:ring-medical-500/35"
                            : "hover:bg-slate-50 dark:hover:bg-dark-elevated/70"
                        }`}
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-slate-200 dark:bg-dark-elevated dark:ring-dark-border">
                          <TypeIcon type={doc.type} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="rounded bg-navy-50 px-1.5 py-0.5 text-[10px] font-semibold text-navy-800 dark:bg-dark-elevated dark:text-medical-300">
                              {doc.type}
                            </span>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {doc.category}
                            </span>
                            {doc.meta && (
                              <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">
                                · {doc.meta}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 truncate text-sm font-semibold text-navy-900 dark:text-slate-100">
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
                          className={`mt-2 h-4 w-4 shrink-0 transition-transform ${
                            isActive
                              ? "translate-x-0.5 text-medical-700 dark:text-medical-400"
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
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3 text-xs text-slate-500 sm:px-5 dark:border-dark-border dark:bg-dark-elevated/70 dark:text-slate-400">
          <div className="hidden items-center gap-3 sm:flex">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-dark-border dark:bg-dark-surface">
                ↑↓
              </kbd>
              เลือก
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-dark-border dark:bg-dark-surface">
                Enter
              </kbd>
              เปิดดู
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-dark-border dark:bg-dark-surface">
                Esc
              </kbd>
              ปิด
            </span>
          </div>

          <Link
            href={fullSearchHref}
            onNavigate={handleClose}
            className="inline-flex items-center gap-1 font-semibold text-medical-700 hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
          >
            ดูหน้าค้นหาแบบเต็ม
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
