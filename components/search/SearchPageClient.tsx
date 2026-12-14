"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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

export function SearchPageClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedType, setSelectedType] = useState<SearchDocType | "ทั้งหมด">(
    "ทั้งหมด"
  );

  const allMatches = useMemo(() => searchSite(query, "ทั้งหมด"), [query]);

  const filteredMatches = useMemo(() => {
    if (selectedType === "ทั้งหมด") return allMatches;
    return allMatches.filter((item) => item.doc.type === selectedType);
  }, [allMatches, selectedType]);

  return (
    <div className="space-y-8">
      {/* กล่องค้นหาหลัก */}
      <div className="animate-hero-in rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6 dark:border-dark-border dark:bg-dark-surface">
        <div className="relative flex items-center">
          <SearchIcon className="pointer-events-none absolute left-4 h-5 w-5 text-medical-600 dark:text-medical-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="พิมพ์คำที่ต้องการค้นหา เช่น ข่าวสาร, HIS, PDPA, เครือข่าย, แจ้งซ่อม, แผนที่..."
            aria-label="ค้นหาข้อมูลในเว็บไซต์"
            className="w-full rounded-xl border border-slate-200 bg-canvas py-3.5 pl-12 pr-12 text-sm text-navy-900 placeholder:text-slate-400 transition-colors focus:border-medical-600 focus:bg-white focus:outline-none sm:text-base dark:border-dark-border dark:bg-dark-elevated dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-medical-400 dark:focus:bg-dark-canvas"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="ล้างคำค้นหา"
              className="absolute right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-navy-900 dark:hover:bg-dark-surface dark:hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* คำค้นแนะนำ */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            คำค้นแนะนำ:
          </span>
          {SUGGESTED_SEARCH_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-navy-900 transition-colors hover:border-medical-500/50 hover:bg-medical-50 hover:text-medical-700 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
            >
              {term}
            </button>
          ))}
        </div>

        {/* ตัวกรองแยกตามประเภทเนื้อหา */}
        <div
          role="tablist"
          aria-label="กรองผลลัพธ์ตามประเภทข้อมูล"
          className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-dark-border"
        >
          {(["ทั้งหมด", ...SEARCH_TYPES] as const).map((type) => {
            const count =
              type === "ทั้งหมด"
                ? allMatches.length
                : allMatches.filter((item) => item.doc.type === type).length;
            const active = selectedType === type;

            return (
              <button
                key={type}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedType(type)}
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-navy-900 text-white dark:bg-medical-600"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-medical-500/50 hover:text-navy-900 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300 dark:hover:border-medical-400/50 dark:hover:text-white"
                }`}
              >
                <span>{type}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[11px] ${
                    active
                      ? "bg-white/15 text-medical-200 dark:text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-dark-surface dark:text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* สรุปจำนวนผลลัพธ์และรายการผลลัพธ์ */}
      <div>
        <div className="mb-4 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
          <p>
            {query.trim() ? (
              <>
                ผลการค้นหาสำหรับ{" "}
                <strong className="font-semibold text-navy-900 dark:text-white">
                  “{query.trim()}”
                </strong>{" "}
                — พบ{" "}
                <span className="font-mono font-semibold text-medical-700 dark:text-medical-400">
                  {filteredMatches.length}
                </span>{" "}
                รายการ
              </>
            ) : (
              <>
                แสดงข้อมูลทั้งหมดที่ค้นหาได้ในเว็บไซต์{" "}
                <span className="font-mono font-semibold text-medical-700 dark:text-medical-400">
                  {filteredMatches.length}
                </span>{" "}
                รายการ
              </>
            )}
          </p>
        </div>

        {filteredMatches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-dark-border dark:bg-dark-surface">
            <p className="text-base font-bold text-navy-900 dark:text-slate-100">
              ไม่พบข้อมูลที่ตรงกับคำค้น “{query}”
            </p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              ลองค้นหาด้วยคำสำคัญอื่น หรือเลือกหมวดหมู่ “ทั้งหมด” เพื่อดูข้อมูลทั้งหมด
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedType("ทั้งหมด");
              }}
              className="mt-5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 dark:bg-medical-600 dark:hover:bg-medical-500"
            >
              รีเซ็ตการค้นหา
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredMatches.map(({ doc }) => (
              <Link
                key={doc.id}
                href={doc.href}
                className="card-lift group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-2.5 py-0.5 text-[11px] font-semibold text-navy-900 dark:bg-dark-elevated dark:text-slate-100">
                      <TypeIcon type={doc.type} />
                      {doc.type}
                    </span>
                    <span className="text-xs font-medium text-medical-700 dark:text-medical-400">
                      {doc.category}
                    </span>
                    {doc.meta && (
                      <span className="font-mono text-[11px] text-slate-400">
                        · {doc.meta}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-base font-bold leading-snug text-navy-900 group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                    <HighlightedText text={doc.title} query={query} />
                  </h2>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <HighlightedText text={doc.description} query={query} />
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-dark-border">
                  <div className="flex flex-wrap gap-1">
                    {doc.keywords.slice(0, 3).map((kw) => (
                      <span
                        key={kw}
                        className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-dark-elevated dark:text-slate-300"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-medical-700 dark:text-medical-400">
                    เปิดดู
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
