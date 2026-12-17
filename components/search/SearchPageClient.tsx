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
  CloseIcon,
  SearchIcon,
} from "@/components/ui/Icons";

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
    <div className="space-y-10">
      {/* ช่องค้นหาแบบเส้นใต้เดี่ยวสไตล์นิตยสาร (ไร้กรอบกล่อง) */}
      <div className="animate-hero-in">
        <div className="relative flex items-center border-b-2 border-navy-900 pb-3 focus-within:border-medical-600 dark:border-slate-500 dark:focus-within:border-medical-300">
          <SearchIcon className="h-5 w-5 shrink-0 text-medical-600 dark:text-medical-400" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="พิมพ์คำที่ต้องการค้นหา เช่น ข่าวสาร, HIS, PDPA, เครือข่าย, แจ้งซ่อม, แผนที่..."
            aria-label="ค้นหาข้อมูลในเว็บไซต์"
            className="w-full bg-transparent px-4 py-1 text-base text-navy-900 placeholder:text-slate-400 focus:outline-none sm:text-xl dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="ล้างคำค้นหา"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-slate-400 transition-colors hover:text-navy-900 dark:hover:text-white"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* คำค้นแนะนำแบบข้อความคั่นจุด */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <span className="font-mono uppercase tracking-wider text-slate-400">
            คำค้นแนะนำ:
          </span>
          {SUGGESTED_SEARCH_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="border-b border-transparent font-medium text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
            >
              {term}
            </button>
          ))}
        </div>

        {/* ตัวกรองแยกตามประเภทเนื้อหาแบบเส้นคั่นแนวนอน */}
        <div
          role="tablist"
          aria-label="กรองผลลัพธ์ตามประเภทข้อมูล"
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-slate-200 dark:border-dark-border"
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
                className={`relative -mb-px inline-flex items-baseline gap-1.5 border-b-2 pb-3 text-sm transition-colors ${
                  active
                    ? "border-medical-600 font-bold text-medical-600 dark:border-medical-300 dark:text-medical-300"
                    : "border-transparent font-medium text-slate-500 hover:text-navy-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                <span>{type}</span>
                <span className="font-mono text-[11px] opacity-75">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* สรุปจำนวนผลลัพธ์และรายการผลลัพธ์คั่นด้วยเส้นแนวนอนบาง */}
      <div>
        <p className="mb-6 text-sm text-slate-600 dark:text-slate-300">
          {query.trim() ? (
            <>
              ผลการค้นหาสำหรับ{" "}
              <strong className="font-bold text-navy-900 dark:text-white">
                “{query.trim()}”
              </strong>{" "}
              — พบ{" "}
              <span className="font-mono font-bold text-medical-600 dark:text-medical-300">
                {filteredMatches.length}
              </span>{" "}
              รายการ
            </>
          ) : (
            <>
              แสดงข้อมูลทั้งหมดที่ค้นหาได้ในเว็บไซต์{" "}
              <span className="font-mono font-bold text-medical-600 dark:text-medical-300">
                {filteredMatches.length}
              </span>{" "}
              รายการ
            </>
          )}
        </p>

        {filteredMatches.length === 0 ? (
          <div className="border-y border-slate-200 py-14 text-center dark:border-dark-border">
            <p className="text-lg font-bold text-navy-900 dark:text-slate-100">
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
              className="mt-6 border-b-2 border-medical-600 pb-0.5 text-sm font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
            >
              รีเซ็ตการค้นหา
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
            {filteredMatches.map(({ doc }, index) => (
              <Link
                key={doc.id}
                href={doc.href}
                className="group grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
              >
                <div className="flex items-baseline gap-3 lg:col-span-3">
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="text-xs">
                    <span className="font-bold text-medical-600 dark:text-medical-400">
                      {doc.type}
                    </span>
                    <span className="mx-1.5 text-slate-400">·</span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {doc.category}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-7">
                  <h2 className="text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 sm:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
                    <HighlightedText text={doc.title} query={query} />
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    <HighlightedText text={doc.description} query={query} />
                  </p>
                  {doc.keywords.length > 0 && (
                    <p className="mt-2 font-mono text-[11px] text-slate-400">
                      {doc.keywords.slice(0, 4).join(" · ")}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 lg:col-span-2 lg:justify-end">
                  {doc.meta && (
                    <span className="font-mono text-[11px] text-slate-400 lg:hidden">
                      {doc.meta}
                    </span>
                  )}
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-200 dark:group-hover:text-medical-300">
                    <span>เปิดดู</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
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
