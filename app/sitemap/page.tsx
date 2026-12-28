import type { Metadata } from "next";
import Link from "next/link";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { getAllDocuments } from "@/data/documents";
import { getAllManuals } from "@/data/manuals";
import { getAllNews } from "@/data/news";
import { getAllPortfolio } from "@/data/portfolio";
import { getAllPrMedia } from "@/data/pr-media";
import { getAllServiceForms } from "@/data/service-forms";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "แผนผังเว็บไซต์ (Sitemap)",
  description:
    "แผนผังโครงสร้างหน้าทั้งหมด ข่าวสาร ผลงาน เอกสารเผยแพร่ แบบฟอร์มขอใช้บริการ คู่มือการใช้งาน สื่อประชาสัมพันธ์ และข้อมูลสำคัญของเว็บไซต์งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี",
};

export default function SitemapPage() {
  const newsItems = getAllNews();
  const portfolioItems = getAllPortfolio();
  const publicDocuments = getAllDocuments();
  const serviceForms = getAllServiceForms();
  const manuals = getAllManuals();
  const prMediaItems = getAllPrMedia();
  const totalUrls =
    PRIMARY_NAV_ITEMS.length +
    7 +
    newsItems.length +
    portfolioItems.length +
    publicDocuments.length +
    serviceForms.length +
    manuals.length +
    prMediaItems.length;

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
            แผนผังเว็บไซต์
          </span>
        </nav>

        <div className="animate-hero-in mt-6 flex flex-col gap-5 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-dark-border">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold leading-[1.28] tracking-tight text-navy-900 sm:text-4xl sm:leading-[1.24] lg:text-5xl lg:leading-[1.22] dark:text-slate-100">
              แผนผังเว็บไซต์ (Sitemap)
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              รวมลิงก์ทุกหน้าของเว็บไซต์งานเทคโนโลยีสารสนเทศ
            </p>
          </div>

          <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            หน้าเว็บทั้งหมด{" "}
            <span className="text-lg font-bold text-medical-600 dark:text-medical-300">
              {totalUrls}
            </span>{" "}
            หน้า
          </p>
        </div>
      </section>

      {/* โครงสร้างแผนผังเว็บไซต์แบบดัชนีคั่นเส้นแนวนอนบาง */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* 01 · หน้าหลักและเครื่องมือ */}
          <ScrollReveal className="lg:col-span-5">
            <div>
              <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                หน้าหลักและเมนูนำทาง
              </h2>

              <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                    >
                      <div>
                        <p className="text-base font-bold text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                        {item.href}
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/team"
                    className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                  >
                    <div>
                      <p className="text-base font-bold text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                        บุคลากร
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        ทำเนียบบุคลากรงานเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      /team
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/documents"
                    className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                  >
                    <div>
                      <p className="text-base font-bold text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                        เอกสารเผยแพร่
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        นโยบาย มาตรฐาน แบบฟอร์ม และเอกสารประชาสัมพันธ์ (PDF)
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      /documents
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/service-forms"
                    className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                  >
                    <div>
                      <p className="text-base font-bold text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                        แบบฟอร์มขอใช้บริการระบบสารสนเทศ
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        ยื่นคำขอใช้บริการด้านไอทีออนไลน์สำหรับบุคลากรภายใน
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      /service-forms
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/manuals"
                    className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                  >
                    <div>
                      <p className="text-base font-bold text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                        คู่มือการใช้งาน
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        คู่มือติดตั้ง ตั้งค่า และแก้ไขปัญหาโปรแกรมและอุปกรณ์ (PDF)
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      /manuals
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pr-media"
                    className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                  >
                    <div>
                      <p className="text-base font-bold text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                        สื่อประชาสัมพันธ์
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        โปสเตอร์ อินโฟกราฟิก และสื่อความรู้ด้านเทคโนโลยีสารสนเทศ
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      /pr-media
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/search"
                    className="group flex items-baseline justify-between gap-4 py-4 transition-colors"
                  >
                    <div>
                      <p className="text-base font-bold text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                        ค้นหาข้อมูลในเว็บไซต์
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        ค้นหาข่าวสาร ผลงาน เอกสาร และคู่มือ
                      </p>
                    </div>
                    <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                      /search
                    </span>
                  </Link>
                </li>
              </ul>

              <div className="mt-8">
                <div className="flex flex-wrap items-center gap-6">
                  <a
                    href="/sitemap.xml"
                    className="inline-flex items-center gap-1.5 border-b border-navy-900/50 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-400/50 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
                  >
                    <span>/sitemap.xml</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </a>
                  <a
                    href="/robots.txt"
                    className="inline-flex items-center gap-1.5 border-b border-navy-900/50 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-400/50 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
                  >
                    <span>/robots.txt</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 02 & 03 · ข่าวสารและบอร์ดผลงานทั้งหมด */}
          <div className="space-y-14 lg:col-span-7">
            <ScrollReveal delayMs={70}>
              <div>
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                    ข่าวสารและประกาศทั้งหมด ({newsItems.length})
                  </h2>
                  <Link
                    href="/news"
                    className="border-b border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                  >
                    ไปหน้ารวมข่าว →
                  </Link>
                </div>

                <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                  {newsItems.map((item) => (
                    <li key={item.slug} className="py-3.5">
                      <Link
                        href={`/news/${item.slug}`}
                        className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                      >
                        <span className="text-sm font-semibold text-navy-900 transition-colors group-hover:text-medical-600 sm:text-base dark:text-slate-200 dark:group-hover:text-medical-300">
                          {item.title}
                        </span>
                        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                          {item.publishedAtLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={120}>
              <div>
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                    บอร์ดแสดงผลงาน IT ทั้งหมด ({portfolioItems.length})
                  </h2>
                  <Link
                    href="/portfolio"
                    className="border-b border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                  >
                    ไปบอร์ดผลงาน →
                  </Link>
                </div>

                <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                  {portfolioItems.map((project) => (
                    <li key={project.slug} className="py-3.5">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                      >
                        <span className="text-sm font-semibold text-navy-900 transition-colors group-hover:text-medical-600 sm:text-base dark:text-slate-200 dark:group-hover:text-medical-300">
                          {project.title}
                        </span>
                        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                          {project.publishedAtLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={130}>
              <div>
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                    เอกสารเผยแพร่ทั้งหมด ({publicDocuments.length})
                  </h2>
                  <Link
                    href="/documents"
                    className="border-b border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                  >
                    ไปหน้าเอกสารเผยแพร่ →
                  </Link>
                </div>

                <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                  {publicDocuments.map((doc) => (
                    <li key={doc.id} className="py-3.5">
                      <Link
                        href={`/documents/${doc.id}`}
                        className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                      >
                        <span className="text-sm font-semibold text-navy-900 transition-colors group-hover:text-medical-600 sm:text-base dark:text-slate-200 dark:group-hover:text-medical-300">
                          {doc.title}
                        </span>
                        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                          {doc.publishedAtLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={140}>
              <div>
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                    แบบฟอร์มขอใช้บริการระบบสารสนเทศทั้งหมด ({serviceForms.length})
                  </h2>
                  <Link
                    href="/service-forms"
                    className="border-b border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                  >
                    ไปหน้าแบบฟอร์มขอใช้บริการ →
                  </Link>
                </div>

                <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                  {serviceForms.map((form) => (
                    <li key={form.id} className="py-3.5">
                      <Link
                        href={`/service-forms/${form.id}`}
                        className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                      >
                        <span className="text-sm font-semibold text-navy-900 transition-colors group-hover:text-medical-600 sm:text-base dark:text-slate-200 dark:group-hover:text-medical-300">
                          {form.title}
                        </span>
                        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                          Google Forms
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={160}>
              <div>
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                    คู่มือการใช้งานทั้งหมด ({manuals.length})
                  </h2>
                  <Link
                    href="/manuals"
                    className="border-b border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                  >
                    ไปหน้าคู่มือการใช้งาน →
                  </Link>
                </div>

                <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                  {manuals.map((manual) => (
                    <li key={manual.id} className="py-3.5">
                      <Link
                        href={`/manuals/${manual.id}`}
                        className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                      >
                        <span className="text-sm font-semibold text-navy-900 transition-colors group-hover:text-medical-600 sm:text-base dark:text-slate-200 dark:group-hover:text-medical-300">
                          {manual.title}
                        </span>
                        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                          {manual.publishedAtLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={180}>
              <div>
                <div className="flex items-end justify-between gap-4">
                  <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                    สื่อประชาสัมพันธ์ทั้งหมด ({prMediaItems.length})
                  </h2>
                  <Link
                    href="/pr-media"
                    className="border-b border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                  >
                    ไปหน้าสื่อประชาสัมพันธ์ →
                  </Link>
                </div>

                <ul className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                  {prMediaItems.map((media) => (
                    <li key={media.id} className="py-3.5">
                      <Link
                        href={`/pr-media/${media.id}`}
                        className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                      >
                        <span className="text-sm font-semibold text-navy-900 transition-colors group-hover:text-medical-600 sm:text-base dark:text-slate-200 dark:group-hover:text-medical-300">
                          {media.title}
                        </span>
                        <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                          {media.publishedAtLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
