import type { Metadata } from "next";
import Link from "next/link";
import {
  getAllPortfolio,
  PORTFOLIO_CATEGORIES,
} from "@/data/portfolio";
import { PortfolioBoard } from "@/components/portfolio/PortfolioBoard";
import { PageHeaderAura } from "@/components/motion/PageHeaderAura";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ChevronRightIcon, CpuIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "บอร์ดแสดงผลงาน",
  description:
    "บอร์ดแสดงผลงาน นวัตกรรม และโครงการพัฒนาระบบสารสนเทศของงานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี",
};

export default function PortfolioPage() {
  const projects = getAllPortfolio();

  return (
    <div className="flex flex-col">
      {/* แบนเนอร์ส่วนหัว */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-navy-900 bg-tech-grid-dark text-white dark:border-dark-border dark:bg-[#081524]">
        <PageHeaderAura />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav
            aria-label="ตำแหน่งหน้าปัจจุบัน"
            className="flex items-center gap-1.5 text-xs text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-medical-200">
              หน้าแรก
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-medium text-medical-200">บอร์ดแสดงผลงาน</span>
          </nav>

          <div className="animate-hero-in mt-5 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-medical-500/40 bg-medical-600/20 px-3 py-1 font-mono text-xs text-medical-200">
              <CpuIcon className="h-3.5 w-3.5" />
              <span>IT SHOWCASE BOARD</span>
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              บอร์ดแสดงผลงานงานเทคโนโลยีสารสนเทศ
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              รวบรวมผลงานการพัฒนาระบบสารสนเทศทางการแพทย์ เว็บและบริการดิจิทัล โครงสร้างพื้นฐานเครือข่าย และงานความมั่นคงปลอดภัยไซเบอร์ของโรงพยาบาลมะเร็งอุบลราชธานี
            </p>
          </div>

          {/* แถบสรุปจำนวนผลงานแยกตามหมวดหมู่ */}
          <div className="animate-hero-in animate-delay-100 mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const count = projects.filter(
                (item) => item.category === category
              ).length;
              return (
                <div
                  key={category}
                  className="rounded-xl border border-white/12 bg-white/6 px-4 py-3 backdrop-blur-xs transition-colors hover:border-medical-400/40 hover:bg-white/10"
                >
                  <p className="font-mono text-xl font-bold text-medical-200">
                    {count}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-200">{category}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* บอร์ดแสดงผลงานพร้อมตัวกรอง */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ScrollReveal>
          <PortfolioBoard items={projects} showFilters />
        </ScrollReveal>
      </section>
    </div>
  );
}
