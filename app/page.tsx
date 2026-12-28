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

const HOME_SLIDER_LIMIT = 9;

export default function HomePage() {
  const allNews = getAllNews();
  const allPortfolio = getAllPortfolio();
  const publicDocuments = getAllDocuments();
  const prMediaItems = getAllPrMedia();

  const homeNews = allNews.slice(0, HOME_SLIDER_LIMIT);
  const homePortfolio = allPortfolio.slice(0, HOME_SLIDER_LIMIT);
  const homePrMedia = prMediaItems.slice(0, HOME_SLIDER_LIMIT);

  const homeJumpItems: readonly SectionJumpItem[] = [
    { id: "home-news", label: "ข่าวสารและประกาศ" },
    { id: "home-portfolio", label: "ผลงานและนวัตกรรม" },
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
        className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 py-12 sm:px-6 sm:py-16 lg:scroll-mt-24 lg:px-8 lg:py-24"
      >
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:mb-10">
            <h2
              id="home-news-heading"
              className="text-balance text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl lg:text-4xl lg:leading-[1.25] dark:text-slate-100"
            >
              ข่าวสารและประกาศล่าสุด
            </h2>

            <Link
              href="/news"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-4 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูข่าวสารทั้งหมด</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <NewsBoard items={homeNews} layout="slider" />
        </ScrollReveal>
      </section>

      {/* 02 · บอร์ดแสดงผลงานเด่นของงานเทคโนโลยีสารสนเทศ */}
      <section
        id="home-portfolio"
        aria-labelledby="home-portfolio-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-12 sm:px-6 sm:py-16 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:mb-10">
            <h2
              id="home-portfolio-heading"
              className="text-balance text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl lg:text-4xl lg:leading-[1.25] dark:text-slate-100"
            >
              ผลงานและนวัตกรรม
            </h2>

            <Link
              href="/portfolio"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-4 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูผลงานทั้งหมด</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <PortfolioBoard items={homePortfolio} layout="slider" />
        </ScrollReveal>
      </section>

      {/* 03 · เอกสารเผยแพร่ (เปิดดูไฟล์ .pdf และดาวน์โหลด) */}
      <section
        id="home-documents"
        aria-labelledby="home-documents-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-12 sm:px-6 sm:py-16 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:mb-10">
            <h2
              id="home-documents-heading"
              className="text-balance text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl lg:text-4xl lg:leading-[1.25] dark:text-slate-100"
            >
              เอกสารเผยแพร่
            </h2>

            <Link
              href="/documents"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-4 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูเอกสารทั้งหมด</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <DocumentsBoard
            items={publicDocuments}
            showFilters
            detailBasePath="/documents"
            detailLinkLabel="เปิดหน้าเนื้อหาเอกสาร"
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
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-12 sm:px-6 sm:py-16 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:mb-10">
            <h2
              id="home-manuals-heading"
              className="text-balance text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl lg:text-4xl lg:leading-[1.25] dark:text-slate-100"
            >
              คู่มือการใช้งาน
            </h2>

            <Link
              href="/manuals"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-4 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูคู่มือทั้งหมด</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <DocumentsBoard
            items={USER_MANUALS}
            showFilters={false}
            detailBasePath="/manuals"
            detailLinkLabel="เปิดหน้าเนื้อหาคู่มือ"
            sliderAriaLabel="สไลเดอร์คู่มือการใช้งาน"
          />
        </ScrollReveal>
      </section>

      {/* 06 · สื่อประชาสัมพันธ์ (โปสเตอร์ / อินโฟกราฟิกความรู้ไอที) */}
      <section
        id="home-pr-media"
        aria-labelledby="home-pr-media-heading"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-12 sm:px-6 sm:py-16 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:mb-10">
            <h2
              id="home-pr-media-heading"
              className="text-balance text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl lg:text-4xl lg:leading-[1.25] dark:text-slate-100"
            >
              สื่อประชาสัมพันธ์
            </h2>

            <Link
              href="/pr-media"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-4 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูสื่อประชาสัมพันธ์ทั้งหมด</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <PrMediaBoard items={homePrMedia} layout="slider" />
        </ScrollReveal>
      </section>
    </div>
  );
}
