import type { Metadata } from "next";
import Link from "next/link";
import { getAllManuals } from "@/data/manuals";
import { DocumentsBoard } from "@/components/documents/DocumentsBoard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ChevronRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "คู่มือการใช้งาน",
  description:
    "คู่มือติดตั้ง ตั้งค่า และแก้ไขปัญหาโปรแกรมและอุปกรณ์ (PDF) จากงานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี",
};

export default function ManualsPage() {
  const manuals = getAllManuals();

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
            คู่มือการใช้งาน
          </span>
        </nav>

        <div className="animate-hero-in mt-6 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-dark-border">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold leading-[1.28] tracking-tight text-navy-900 sm:text-4xl sm:leading-[1.24] lg:text-5xl lg:leading-[1.22] dark:text-slate-100">
              คู่มือการใช้งาน
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              คู่มือติดตั้ง ตั้งค่า และแก้ไขปัญหาโปรแกรมและอุปกรณ์ (PDF)
            </p>
          </div>

          <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            คู่มือทั้งหมด{" "}
            <span className="text-lg font-bold text-medical-600 dark:text-medical-300">
              {manuals.length}
            </span>{" "}
            รายการ
          </p>
        </div>
      </section>

      {/* รายการคู่มือการใช้งานแบบตาราง */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <ScrollReveal>
          <DocumentsBoard
            items={manuals}
            showFilters={false}
            layout="grid"
            detailBasePath="/manuals"
            detailLinkLabel="เปิดหน้าเนื้อหาคู่มือ"
          />
        </ScrollReveal>
      </section>
    </div>
  );
}
