"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  MAX_SEARCH_QUERY_LENGTH,
  SEARCH_TYPES,
  searchSite,
  type SearchDocType,
} from "@/lib/search";
import { HighlightedText } from "@/components/search/HighlightedText";
import { CategoryFilterTabs } from "@/components/ui/CategoryFilterTabs";
import { EditorialPagination } from "@/components/ui/EditorialPagination";
import { ArrowRightIcon, SearchIcon } from "@/components/ui/Icons";

const SEARCH_PAGE_SIZE = 10;

export function SearchPageClient() {
  const searchParams = useSearchParams();
  const initialQuery = (searchParams.get("q") ?? "").slice(
    0,
    MAX_SEARCH_QUERY_LENGTH
  );
  const resultsTopRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState(initialQuery);
  const [selectedType, setSelectedType] = useState<SearchDocType | "ทั้งหมด">(
    "ทั้งหมด"
  );
  const [currentPage, setCurrentPage] = useState(1);

  const allMatches = useMemo(() => searchSite(query, "ทั้งหมด"), [query]);

  const filteredMatches = useMemo(() => {
    if (selectedType === "ทั้งหมด") return allMatches;
    return allMatches.filter((item) => item.doc.type === selectedType);
  }, [allMatches, selectedType]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMatches.length / SEARCH_PAGE_SIZE)
  );
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const pageStartIndex = (safePage - 1) * SEARCH_PAGE_SIZE;
  const visibleMatches = filteredMatches.slice(
    pageStartIndex,
    pageStartIndex + SEARCH_PAGE_SIZE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    resultsTopRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* ช่องค้นหาแบบเส้นใต้เดี่ยวสไตล์นิตยสาร (ไร้กรอบกล่อง) */}
      <div className="animate-hero-in">
        <div className="relative flex items-center gap-3 border-b-2 border-navy-900 pb-3 focus-within:border-medical-600 sm:gap-4 dark:border-slate-500 dark:focus-within:border-medical-300">
          <SearchIcon className="h-5 w-5 shrink-0 text-medical-600 dark:text-medical-400" />
          <input
            type="search"
            value={query}
            maxLength={MAX_SEARCH_QUERY_LENGTH}
            onChange={(event) => {
              setQuery(event.target.value.slice(0, MAX_SEARCH_QUERY_LENGTH));
              setCurrentPage(1);
            }}
            placeholder="พิมพ์คำที่ต้องการค้นหา"
            aria-label="ค้นหาข้อมูลในเว็บไซต์"
            className="min-w-0 flex-1 bg-transparent py-1 text-base text-navy-900 placeholder:text-slate-400 focus:outline-none sm:text-xl dark:text-slate-100 dark:placeholder:text-slate-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCurrentPage(1);
              }}
              aria-label="ล้างคำค้นหา"
              className="ml-2 shrink-0 cursor-pointer px-1 text-xs font-semibold text-slate-500 transition-colors hover:text-navy-900 sm:ml-3 sm:text-sm dark:text-slate-400 dark:hover:text-white"
            >
              ล้าง
            </button>
          )}
        </div>

        {/* ตัวกรองแยกตามประเภทเนื้อหาแบบเส้นคั่นแนวนอน พร้อมปุ่มลูกศรและลากเมาส์ */}
        <CategoryFilterTabs
          ariaLabel="กรองผลลัพธ์ตามประเภทข้อมูล"
          selected={selectedType}
          onSelect={(type) => {
            setSelectedType(type);
            setCurrentPage(1);
          }}
          className="mt-8 mb-0"
          options={(["ทั้งหมด", ...SEARCH_TYPES] as const).map((type) => ({
            value: type,
            label: type,
            count:
              type === "ทั้งหมด"
                ? allMatches.length
                : allMatches.filter((item) => item.doc.type === type).length,
          }))}
        />
      </div>

      {/* สรุปจำนวนผลลัพธ์และรายการผลลัพธ์คั่นด้วยเส้นแนวนอนบาง */}
      <div ref={resultsTopRef} className="scroll-mt-24">
        <p className="mb-6 text-sm text-slate-600 dark:text-slate-300">
          {query.trim() ? (
            <>
              ผลการค้นหาสำหรับ{" "}
              <strong className="font-bold text-navy-900 dark:text-white">
                “{query.trim()}”
              </strong>{" "}
              — พบ{" "}
              <span className="font-bold text-medical-600 dark:text-medical-300">
                {filteredMatches.length}
              </span>{" "}
              รายการ
            </>
          ) : (
            <>
              แสดงข้อมูลทั้งหมดที่ค้นหาได้ในเว็บไซต์{" "}
              <span className="font-bold text-medical-600 dark:text-medical-300">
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
                setCurrentPage(1);
              }}
              className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-lg bg-medical-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-medical-700 dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
            >
              รีเซ็ตการค้นหา
            </button>
          </div>
        ) : (
          <>
            <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
              {visibleMatches.map(({ doc }, index) => (
                <Link
                  key={doc.id}
                  href={doc.href}
                  className="group grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
                >
                  <div className="flex items-baseline gap-3 lg:col-span-3">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {String(pageStartIndex + index + 1).padStart(2, "0")}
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
                    <h2 className="text-base font-semibold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 sm:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
                      <HighlightedText text={doc.title} query={query} />
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      <HighlightedText text={doc.description} query={query} />
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 lg:col-span-2 lg:justify-end">
                    {doc.meta && (
                      <span className="text-xs text-slate-500 lg:hidden dark:text-slate-400">
                        {doc.meta}
                      </span>
                    )}
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-navy-900 transition-colors group-hover:text-medical-600 sm:text-[13px] dark:text-slate-200 dark:group-hover:text-medical-300">
                      <span>เปิดดู</span>
                      <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <EditorialPagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filteredMatches.length}
              pageSize={SEARCH_PAGE_SIZE}
              onPageChange={handlePageChange}
              itemLabel="รายการ"
            />
          </>
        )}
      </div>
    </div>
  );
}
