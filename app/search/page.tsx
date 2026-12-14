import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SearchPageClient } from "@/components/search/SearchPageClient";
import { PageHeaderAura } from "@/components/motion/PageHeaderAura";
import { ChevronRightIcon, SearchIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "ค้นหาข้อมูลในเว็บไซต์",
  description:
    "ค้นหาข่าวสาร บอร์ดผลงาน IT ข้อมูลหน่วยงาน และหน้าต่างๆ ของงานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี แบบทันที",
};

function SearchFallback() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-xs dark:border-dark-border dark:bg-dark-surface dark:text-slate-400">
      กำลังเตรียมเครื่องมือค้นหาข้อมูลในเว็บไซต์...
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="flex flex-col">
      {/* แบนเนอร์ส่วนหัว */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-navy-900 bg-tech-grid-dark text-white dark:border-dark-border dark:bg-[#081524]">
        <PageHeaderAura />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <nav
            aria-label="ตำแหน่งหน้าปัจจุบัน"
            className="flex items-center gap-1.5 text-xs text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-medical-200">
              หน้าแรก
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-medium text-medical-200">ค้นหาข้อมูล</span>
          </nav>

          <div className="animate-hero-in mt-5 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-medical-500/40 bg-medical-600/20 px-3 py-1 font-mono text-xs text-medical-200">
              <SearchIcon className="h-3.5 w-3.5" />
              <span>INSTANT SITE SEARCH</span>
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              ค้นหาข้อมูลภายในเว็บไซต์
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              ค้นหาข่าวสาร บอร์ดแสดงผลงาน IT ข้อมูลแนะนำหน่วยงาน และหน้าสำคัญทั้งหมดได้ทันทีโดยไม่ต้องรอฐานข้อมูล
            </p>
          </div>
        </div>
      </section>

      {/* ส่วนค้นหาแบบทันที */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Suspense fallback={<SearchFallback />}>
          <SearchPageClient />
        </Suspense>
      </section>
    </div>
  );
}
