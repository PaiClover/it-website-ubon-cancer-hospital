import Link from "next/link";
import { getFeaturedNews } from "@/data/news";
import { getFeaturedPortfolio } from "@/data/portfolio";
import { getAllDocuments } from "@/data/documents";
import { USER_MANUALS } from "@/data/manuals";
import { SERVICE_REQUEST_FORMS } from "@/data/service-forms";
import { HomeHero } from "@/components/sections/HomeHero";
import {
  PageSectionNav,
  type SectionJumpItem,
} from "@/components/sections/PageSectionNav";
import { NewsBoard } from "@/components/news/NewsBoard";
import { PortfolioBoard } from "@/components/portfolio/PortfolioBoard";
import { DocumentsBoard } from "@/components/documents/DocumentsBoard";
import { ServiceFormsSection } from "@/components/sections/ServiceFormsSection";
import { VisitorStatsSection } from "@/components/analytics/VisitorStatsSection";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CpuIcon,
  FileTextIcon,
  LayersIcon,
  MapPinIcon,
  NewspaperIcon,
} from "@/components/ui/Icons";

export default function HomePage() {
  const featuredNews = getFeaturedNews(3);
  const featuredPortfolio = getFeaturedPortfolio(3);
  const publicDocuments = getAllDocuments();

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
    { id: "home-stats", label: "สถิติการเข้าชม" },
    { id: "home-contact", label: "ติดต่อหน่วยงาน" },
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Full-Screen Hero เต็มความสูงหน้าจอ + ภาพแอนิเมชันดิจิทัลการแพทย์ (รองรับใส่ภาพถ่ายจริงใน data/site.ts) */}
      <HomeHero />

      {/* สารบัญหัวข้อหน้าแรก: มือถือแสดง Dropdown พับเปิด-ปิดใต้ Hero / คอมพิวเตอร์แสดง Floating Sidebar ชิดขอบขวา */}
      <PageSectionNav
        items={homeJumpItems}
        idPrefix="home"
        ariaLabel="สารบัญหัวข้อในหน้าแรก"
      />

      {/* 2. ข่าวสารล่าสุดพร้อมระบบพรีวิวทันที (Requirement ข้อ 1) */}
      <section
        id="home-news"
        aria-labelledby="home-news-heading"
        className="scroll-mt-36 border-b border-slate-200/80 bg-white lg:scroll-mt-24 dark:border-dark-border dark:bg-dark-surface/55"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <ScrollReveal>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 font-mono text-xs font-semibold text-navy-900 dark:bg-dark-elevated dark:text-medical-300">
                  <NewspaperIcon className="h-3.5 w-3.5 text-medical-600 dark:text-medical-400" />
                  <span>LATEST IT NEWS</span>
                </div>
                <h2
                  id="home-news-heading"
                  className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100"
                >
                  ข่าวสารและประกาศล่าสุด
                </h2>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  กดปุ่ม{" "}
                  <strong className="font-semibold text-medical-700 dark:text-medical-400">
                    “พรีวิวข่าว”
                  </strong>{" "}
                  เพื่ออ่านสรุปประเด็นสำคัญได้ทันทีโดยไม่ต้องเปลี่ยนหน้า
                </p>
              </div>

              <Link
                href="/news"
                className="group inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-canvas px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-medical-500/50 hover:text-medical-700 sm:self-auto dark:border-dark-border dark:bg-dark-elevated dark:text-slate-100 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
              >
                ดูข่าวสารทั้งหมด
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <NewsBoard items={featuredNews} />
          </ScrollReveal>
        </div>
      </section>

      {/* 3. บอร์ดแสดงผลงานเด่นของงานเทคโนโลยีสารสนเทศ (Requirement ข้อ 8) */}
      <section
        id="home-portfolio"
        aria-labelledby="home-portfolio-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 py-14 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-18"
      >
        <ScrollReveal>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-medical-50 px-3 py-1 font-mono text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                <CpuIcon className="h-3.5 w-3.5" />
                <span>IT SHOWCASE BOARD</span>
              </div>
              <h2
                id="home-portfolio-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100"
              >
                บอร์ดแสดงผลงานและนวัตกรรม IT
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                ผลงานเด่นด้านการพัฒนาระบบสารสนเทศ โครงสร้างพื้นฐานเครือข่าย และบริการดิจิทัลทางการแพทย์
              </p>
            </div>

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-medical-500/50 hover:text-medical-700 sm:self-auto dark:border-dark-border dark:bg-dark-surface dark:text-slate-100 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
            >
              ดูบอร์ดผลงานทั้งหมด
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <PortfolioBoard items={featuredPortfolio} />
        </ScrollReveal>
      </section>

      {/* 4. เอกสารเผยแพร่ (เปิดดูไฟล์ .pdf และไฟล์เอกสารที่รองรับได้ทันที) */}
      <section
        id="home-documents"
        aria-labelledby="home-documents-heading"
        className="scroll-mt-36 border-y border-slate-200/80 bg-white lg:scroll-mt-24 dark:border-dark-border dark:bg-dark-surface/55"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <ScrollReveal>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-medical-50 px-3 py-1 font-mono text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                  <FileTextIcon className="h-3.5 w-3.5" />
                  <span>PUBLIC DOCUMENTS</span>
                </div>
                <h2
                  id="home-documents-heading"
                  className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100"
                >
                  เอกสารเผยแพร่
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  คู่มือการใช้งาน นโยบายความมั่นคงปลอดภัย แบบฟอร์ม และแผนงานด้านเทคโนโลยีสารสนเทศ รองรับเปิดอ่านไฟล์{" "}
                  <strong className="font-semibold text-medical-700 dark:text-medical-400">
                    PDF
                  </strong>{" "}
                  และไฟล์เอกสารที่รองรับได้ทันที
                </p>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-canvas px-4 py-2 text-xs font-medium text-slate-600 shadow-xs sm:self-auto dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300">
                <span>เอกสารทั้งหมด</span>
                <span className="font-mono text-base font-bold text-medical-700 dark:text-medical-400">
                  {publicDocuments.length}
                </span>
                <span>รายการ</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <DocumentsBoard items={publicDocuments} showFilters />
          </ScrollReveal>
        </div>
      </section>

      {/* 5. แบบฟอร์มขอใช้บริการระบบสารสนเทศ (Google Forms ออนไลน์) */}
      <ServiceFormsSection />

      {/* 6. คู่มือการใช้งาน (เปิดอ่านและดาวน์โหลดไฟล์ .pdf) */}
      <section
        id="home-manuals"
        aria-labelledby="home-manuals-heading"
        className="scroll-mt-36 border-y border-slate-200/80 bg-white lg:scroll-mt-24 dark:border-dark-border dark:bg-dark-surface/55"
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <ScrollReveal>
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-medical-50 px-3 py-1 font-mono text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                  <BookOpenIcon className="h-3.5 w-3.5" />
                  <span>USER MANUALS</span>
                </div>
                <h2
                  id="home-manuals-heading"
                  className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100"
                >
                  คู่มือการใช้งาน
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  รวมคู่มือการติดตั้ง ตั้งค่า และแก้ไขปัญหาเบื้องต้นสำหรับโปรแกรมและอุปกรณ์ภายในโรงพยาบาล สามารถเปิดอ่านไฟล์{" "}
                  <strong className="font-semibold text-medical-700 dark:text-medical-400">
                    PDF
                  </strong>{" "}
                  ได้ทันที
                </p>
              </div>

              <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-canvas px-4 py-2 text-xs font-medium text-slate-600 shadow-xs sm:self-auto dark:border-dark-border dark:bg-dark-elevated dark:text-slate-300">
                <span>คู่มือทั้งหมด</span>
                <span className="font-mono text-base font-bold text-medical-700 dark:text-medical-400">
                  {USER_MANUALS.length}
                </span>
                <span>รายการ</span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <DocumentsBoard items={USER_MANUALS} showFilters={false} />
          </ScrollReveal>
        </div>
      </section>

      {/* 7. สถิติการเข้าชมเว็บไซต์ (Requirement ข้อ 4) */}
      <VisitorStatsSection />

      {/* 8. แถบทางลัดติดต่อหน่วยงานและแผนผังเว็บไซต์ */}
      <section
        id="home-contact"
        className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 pb-16 sm:px-6 lg:scroll-mt-24 lg:px-8"
      >
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-navy-900 bg-tech-grid-dark p-6 text-white sm:p-8 lg:flex-row lg:items-center dark:border-dark-border dark:bg-dark-surface">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-medical-200">
                <MapPinIcon className="h-4 w-4" />
                <span>ช่องทางการติดต่อและการเข้าถึงข้อมูล</span>
              </div>
              <h2 className="mt-2 text-xl font-bold sm:text-2xl">
                ติดต่อประสานงานกับงานเทคโนโลยีสารสนเทศ
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                สอบถามข้อมูลด้านระบบสารสนเทศ ดูแผนที่ตั้งของโรงพยาบาลมะเร็งอุบลราชธานี หรือสำรวจหน้าทั้งหมดผ่านแผนผังเว็บไซต์
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-xl bg-medical-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-medical-500"
              >
                ข้อมูลติดต่อ &amp; แผนที่
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/sitemap"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
              >
                <LayersIcon className="h-4 w-4" />
                แผนผังเว็บไซต์
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
