import Link from "next/link";
import { getAllNews } from "@/data/news";
import { getAllPortfolio } from "@/data/portfolio";
import { getAllDocuments } from "@/data/documents";
import { USER_MANUALS } from "@/data/manuals";
import { getAllPrMedia } from "@/data/pr-media";
import { SERVICE_REQUEST_FORMS } from "@/data/service-forms";
import { HomeHero } from "@/components/sections/HomeHero";
import {
  PageSectionNav,
  type SectionJumpItem,
} from "@/components/sections/PageSectionNav";
import { NewsBoard } from "@/components/news/NewsBoard";
import { PortfolioBoard } from "@/components/portfolio/PortfolioBoard";
import { DocumentsBoard } from "@/components/documents/DocumentsBoard";
import { PrMediaBoard } from "@/components/pr/PrMediaBoard";
import { ServiceFormsSection } from "@/components/sections/ServiceFormsSection";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function HomePage() {
  const allNews = getAllNews();
  const allPortfolio = getAllPortfolio();
  const publicDocuments = getAllDocuments();
  const prMediaItems = getAllPrMedia();

  const homeJumpItems: readonly SectionJumpItem[] = [
    { id: "home-news", label: "ข่าวสารและประกาศ" },
    { id: "home-portfolio", label: "บอร์ดแสดงผลงาน IT" },
    {
      id: "home-documents",
      label: "เอกสารเผยแพร่",
      badge: String(publicDocuments.length),
    },
    {
      id: "home-service-forms",
      label: "แบบฟอร์มขอใช้บริการ",
      badge: String(SERVICE_REQUEST_FORMS.length),
    },
    {
      id: "home-manuals",
      label: "คู่มือการใช้งาน",
      badge: String(USER_MANUALS.length),
    },
    {
      id: "home-pr-media",
      label: "สื่อประชาสัมพันธ์",
      badge: String(prMediaItems.length),
    },
  ];

  return (
    <div className="flex flex-col">
      {/* หน้าปกนิตยสารเต็มหน้าจอ */}
      <HomeHero />

      {/* สารบัญหัวข้อหน้าแรก */}
      <PageSectionNav
        items={homeJumpItems}
        idPrefix="home"
        ariaLabel="สารบัญหัวข้อในหน้าแรก"
      />

      {/* 01 · ข่าวสารและประกาศล่าสุด */}
      <section
        id="home-news"
        aria-labelledby="home-news-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24"
      >
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-dark-border">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                01 — Latest IT News
              </p>
              <h2
                id="home-news-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100"
              >
                ข่าวสารและประกาศล่าสุด
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
                ประกาศระบบ แจ้งเตือนความปลอดภัย และข่าวสารล่าสุด
              </p>
            </div>

            <Link
              href="/news"
              className="group inline-flex items-center gap-2 self-start border-b border-navy-900 pb-1 text-sm font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 sm:self-auto dark:border-slate-300 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:text-medical-300"
            >
              <span>ดูข่าวสารทั้งหมด</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <NewsBoard items={allNews} layout="slider" />
        </ScrollReveal>
      </section>

      {/* 02 · บอร์ดแสดงผลงานเด่นของงานเทคโนโลยีสารสนเทศ */}
      <section
        id="home-portfolio"
        aria-labelledby="home-portfolio-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-dark-border">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                02 — IT Showcase Board
              </p>
              <h2
                id="home-portfolio-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100"
              >
                บอร์ดแสดงผลงานและนวัตกรรม IT
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
                ผลงานพัฒนาระบบ โครงสร้างเครือข่าย และบริการดิจิทัล
              </p>
            </div>

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-2 self-start border-b border-navy-900 pb-1 text-sm font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 sm:self-auto dark:border-slate-300 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:text-medical-300"
            >
              <span>ดูบอร์ดผลงานทั้งหมด</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <PortfolioBoard items={allPortfolio} layout="slider" />
        </ScrollReveal>
      </section>

      {/* 03 · เอกสารเผยแพร่ (เปิดดูไฟล์ .pdf และดาวน์โหลด) */}
      <section
        id="home-documents"
        aria-labelledby="home-documents-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                03 — Public Documents
              </p>
              <h2
                id="home-documents-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100"
              >
                เอกสารเผยแพร่
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                นโยบาย มาตรฐาน แบบฟอร์ม และเอกสารประชาสัมพันธ์ (PDF)
              </p>
            </div>

            <p className="font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
              ทั้งหมด{" "}
              <span className="text-base font-bold text-medical-600 dark:text-medical-300">
                {publicDocuments.length}
              </span>{" "}
              รายการ
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <DocumentsBoard
            items={publicDocuments}
            showFilters
            layout="slider"
            sliderAriaLabel="สไลเดอร์เอกสารเผยแพร่"
          />
        </ScrollReveal>
      </section>

      {/* 04 · แบบฟอร์มขอใช้บริการระบบสารสนเทศ (Google Forms ออนไลน์) */}
      <ServiceFormsSection />

      {/* 05 · คู่มือการใช้งาน (เปิดอ่านและดาวน์โหลดไฟล์ .pdf) */}
      <section
        id="home-manuals"
        aria-labelledby="home-manuals-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                05 — User Manuals
              </p>
              <h2
                id="home-manuals-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100"
              >
                คู่มือการใช้งาน
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                คู่มือติดตั้ง ตั้งค่า และแก้ไขปัญหาโปรแกรมและอุปกรณ์ (PDF)
              </p>
            </div>

            <p className="font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
              ทั้งหมด{" "}
              <span className="text-base font-bold text-medical-600 dark:text-medical-300">
                {USER_MANUALS.length}
              </span>{" "}
              รายการ
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <DocumentsBoard
            items={USER_MANUALS}
            showFilters={false}
            layout="slider"
            sliderAriaLabel="สไลเดอร์คู่มือการใช้งาน"
          />
        </ScrollReveal>
      </section>

      {/* 06 · สื่อประชาสัมพันธ์ (โปสเตอร์ / อินโฟกราฟิกความรู้ไอที) */}
      <section
        id="home-pr-media"
        aria-labelledby="home-pr-media-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-dark-border">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                06 — Public Relations Media
              </p>
              <h2
                id="home-pr-media-heading"
                className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100"
              >
                สื่อประชาสัมพันธ์
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                โปสเตอร์ อินโฟกราฟิก และสื่อความรู้ด้านเทคโนโลยีสารสนเทศ (คลิกที่ภาพเพื่อขยาย)
              </p>
            </div>

            <p className="font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
              ทั้งหมด{" "}
              <span className="text-base font-bold text-medical-600 dark:text-medical-300">
                {prMediaItems.length}
              </span>{" "}
              รายการ
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <PrMediaBoard items={prMediaItems} />
        </ScrollReveal>
      </section>
    </div>
  );
}
