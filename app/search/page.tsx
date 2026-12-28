import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SearchPageClient } from "@/components/search/SearchPageClient";
import { ChevronRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "ค้นหาข้อมูลในเว็บไซต์",
  description:
    "ค้นหาข่าวสาร ผลงานและนวัตกรรม เอกสารเผยแพร่ แบบฟอร์มขอใช้บริการ คู่มือการใช้งาน และสื่อประชาสัมพันธ์ ของงานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี แบบทันที",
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
      <section className="mx-auto w-full max-w-7xl px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-12 lg:px-8 lg:pb-12 lg:pt-16">
        <nav
          aria-label="ตำแหน่งหน้าปัจจุบัน"
          className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          <Link
            href="/"
            className="shrink-0 transition-colors hover:text-navy-900 dark:hover:text-white"
          >
            หน้าแรก
          </Link>
          <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span className="truncate font-semibold text-medical-600 dark:text-medical-300">
            ค้นหาข้อมูล
          </span>
        </nav>

        <div className="animate-hero-in mt-5 border-b border-slate-200 pb-6 sm:mt-6 sm:pb-8 dark:border-dark-border">
          <h1 className="max-w-3xl text-balance text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-4xl sm:leading-[1.24] lg:text-5xl lg:leading-[1.22] dark:text-slate-100">
            ค้นหาข้อมูลในเว็บไซต์
          </h1>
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
