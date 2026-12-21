import type { Metadata } from "next";
import Link from "next/link";
import { getAllPortfolio } from "@/data/portfolio";
import { PortfolioBoard } from "@/components/portfolio/PortfolioBoard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ChevronRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "บอร์ดแสดงผลงาน",
  description:
    "บอร์ดแสดงผลงาน นวัตกรรม และโครงการพัฒนาระบบสารสนเทศของงานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี",
};

export default function PortfolioPage() {
  const projects = getAllPortfolio();

  return (
    <div className="flex flex-col">
      {/* ส่วนหัวหน้าสไตล์หัวเรื่องนิตยสาร */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-14 lg:pt-16">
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
            บอร์ดแสดงผลงาน
          </span>
        </nav>

        <div className="animate-hero-in mt-6 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-dark-border">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              IT Showcase Board
            </p>
            <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl dark:text-slate-100">
              บอร์ดแสดงผลงาน IT
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              รวมผลงานพัฒนาระบบ บริการดิจิทัล โครงสร้างเครือข่าย และความปลอดภัยไซเบอร์
            </p>
          </div>

          <p className="font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
            ผลงานทั้งหมด{" "}
            <span className="text-lg font-bold text-medical-600 dark:text-medical-300">
              {projects.length}
            </span>{" "}
            รายการ
          </p>
        </div>
      </section>

      {/* บอร์ดแสดงผลงานพร้อมตัวกรองและหน้าต่างพรีวิว */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <ScrollReveal>
          <PortfolioBoard items={projects} showFilters />
        </ScrollReveal>
      </section>
    </div>
  );
}
