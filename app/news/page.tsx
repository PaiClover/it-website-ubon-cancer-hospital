import type { Metadata } from "next";
import Link from "next/link";
import { getAllNews } from "@/data/news";
import { NewsBoard } from "@/components/news/NewsBoard";
import { PageHeaderAura } from "@/components/motion/PageHeaderAura";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ChevronRightIcon, NewspaperIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "ข่าวสาร",
  description:
    "ข่าวประชาสัมพันธ์ ประกาศแจ้งเตือนระบบ แนวทางความมั่นคงปลอดภัยไซเบอร์ และกิจกรรมอบรมจากงานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี",
};

export default function NewsPage() {
  const newsItems = getAllNews();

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
            <span className="font-medium text-medical-200">ข่าวสาร</span>
          </nav>

          <div className="animate-hero-in mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-medical-500/40 bg-medical-600/20 px-3 py-1 font-mono text-xs text-medical-200">
                <NewspaperIcon className="h-3.5 w-3.5" />
                <span>NEWS &amp; ANNOUNCEMENTS</span>
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                ข่าวสารและประกาศงานเทคโนโลยีสารสนเทศ
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                ติดตามประกาศบำรุงรักษาระบบ แจ้งเตือนความปลอดภัยไซเบอร์ ความคืบหน้าโครงการ และคู่มือการใช้งาน — กดปุ่ม{" "}
                <strong className="font-semibold text-medical-200">
                  “พรีวิวข่าว”
                </strong>{" "}
                บนการ์ดเพื่อดูสรุปประเด็นสำคัญได้ทันที
              </p>
            </div>

            <div className="self-start rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-xs backdrop-blur-xs lg:self-auto">
              <span className="text-slate-300">ข่าวสารทั้งหมด</span>
              <span className="ml-2 font-mono text-base font-bold text-medical-200">
                {newsItems.length}
              </span>
              <span className="ml-1 text-slate-300">รายการ</span>
            </div>
          </div>
        </div>
      </section>

      {/* รายการข่าวสารพร้อมตัวกรองและหน้าต่างพรีวิว */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <ScrollReveal>
          <NewsBoard items={newsItems} showFilters />
        </ScrollReveal>
      </section>
    </div>
  );
}
