import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SearchPageClient } from "@/components/search/SearchPageClient";
import { ChevronRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "ค้นหาข้อมูลในเว็บไซต์",
  description:
    "ค้นหาข่าวสาร บอร์ดผลงาน IT ข้อมูลหน่วยงาน และหน้าต่างๆ ของงานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี แบบทันที",
};

function SearchFallback() {
  return (
    <p className="border-y border-slate-200 py-10 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
      กำลังเตรียมเครื่องมือค้นหาข้อมูลในเว็บไซต์...
    </p>
  );
}

export default function SearchPage() {
  return (
    <div className="flex flex-col">
      {/* ส่วนหัวหน้าสไตล์หัวเรื่องนิตยสาร */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-12 lg:pt-16">
        <nav
          aria-label="ตำแหน่งหน้าปัจจุบัน"
          className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          <Link
            href="/"
            className="transition-colors hover:text-navy-900 dark:hover:text-white"
          >
            หน้าแรก
          </Link>
          <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-medical-600 dark:text-medical-300">
            ค้นหาข้อมูล
          </span>
        </nav>

        <div className="animate-hero-in mt-6 border-b border-slate-200 pb-8 dark:border-dark-border">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              Instant Site Search
            </p>
            <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl dark:text-slate-100">
              ค้นหาข้อมูลในเว็บไซต์
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              ค้นหาข่าวสาร ผลงาน เอกสาร แบบฟอร์ม คู่มือ และข้อมูลหน่วยงาน
            </p>
          </div>
        </div>
      </section>

      {/* ส่วนค้นหาแบบทันที */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <Suspense fallback={<SearchFallback />}>
          <SearchPageClient />
        </Suspense>
      </section>
    </div>
  );
}
