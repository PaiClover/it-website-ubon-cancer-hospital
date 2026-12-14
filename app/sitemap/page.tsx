import type { Metadata } from "next";
import Link from "next/link";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { getAllNews } from "@/data/news";
import { getAllPortfolio } from "@/data/portfolio";
import { PageHeaderAura } from "@/components/motion/PageHeaderAura";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowRightIcon,
  ChevronRightIcon,
  CpuIcon,
  GlobeIcon,
  LayersIcon,
  NewspaperIcon,
  SearchIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "แผนผังเว็บไซต์ (Sitemap)",
  description:
    "แผนผังโครงสร้างหน้าทั้งหมด ข่าวสาร บอร์ดแสดงผลงาน และข้อมูลสำคัญของเว็บไซต์งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี",
};

export default function SitemapPage() {
  const newsItems = getAllNews();
  const portfolioItems = getAllPortfolio();
  const totalUrls =
    PRIMARY_NAV_ITEMS.length + 2 + newsItems.length + portfolioItems.length;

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
            <span className="font-medium text-medical-200">แผนผังเว็บไซต์</span>
          </nav>

          <div className="animate-hero-in mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-medical-500/40 bg-medical-600/20 px-3 py-1 font-mono text-xs text-medical-200">
                <LayersIcon className="h-3.5 w-3.5" />
                <span>SITE ARCHITECTURE &amp; SITEMAP</span>
              </div>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                แผนผังเว็บไซต์ (Sitemap)
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                รวบรวมลิงก์หน้าทั้งหมดในเว็บไซต์งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี เพื่อการเข้าถึงข้อมูลอย่างรวดเร็วและครบถ้วน
              </p>
            </div>

            <div className="self-start rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-xs backdrop-blur-xs lg:self-auto">
              <span className="text-slate-300">หน้าเว็บทั้งหมด</span>
              <span className="ml-2 font-mono text-base font-bold text-medical-200">
                {totalUrls}
              </span>
              <span className="ml-1 text-slate-300">หน้า</span>
            </div>
          </div>
        </div>
      </section>

      {/* โครงสร้างแผนผังเว็บไซต์ */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* 1. หน้าหลักและเครื่องมือ */}
          <ScrollReveal className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-dark-border dark:bg-dark-surface">
              <div className="flex items-center gap-2.5 text-navy-900 dark:text-slate-100">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50 text-medical-700 ring-1 ring-navy-100 dark:bg-dark-elevated dark:text-medical-400 dark:ring-dark-border">
                  <LayersIcon className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold">หน้าหลักและเมนูนำทาง</h2>
                  <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Core Pages
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {PRIMARY_NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-medical-500/50 hover:bg-medical-50/50 dark:border-dark-border dark:bg-dark-elevated/70 dark:hover:border-medical-400/50 dark:hover:bg-medical-600/12"
                    >
                      <div>
                        <p className="text-sm font-semibold text-navy-900 group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                          {item.label}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {item.description}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-slate-400">
                        {item.href}
                      </span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/search"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-medical-500/50 hover:bg-medical-50/50 dark:border-dark-border dark:bg-dark-elevated/70 dark:hover:border-medical-400/50 dark:hover:bg-medical-600/12"
                  >
                    <div className="flex items-center gap-2.5">
                      <SearchIcon className="h-4 w-4 text-medical-600 dark:text-medical-400" />
                      <div>
                        <p className="text-sm font-semibold text-navy-900 group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                          ค้นหาข้อมูลในเว็บไซต์
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          ค้นหาข่าวสาร ผลงาน IT และข้อมูลหน่วยงานแบบทันที
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-slate-400">
                      /search
                    </span>
                  </Link>
                </li>
              </ul>

              <div className="mt-6 rounded-xl border border-slate-200/80 bg-canvas p-4 dark:border-dark-border dark:bg-dark-elevated/60">
                <div className="flex items-center gap-2 text-navy-900 dark:text-slate-100">
                  <GlobeIcon className="h-4 w-4 text-medical-600 dark:text-medical-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider">
                    ไฟล์แผนผังสำหรับ Search Engine (SEO)
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href="/sitemap.xml"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-navy-900 transition-colors hover:border-medical-500/50 hover:text-medical-700 dark:border-dark-border dark:bg-dark-surface dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
                  >
                    /sitemap.xml
                    <ArrowRightIcon className="h-3 w-3" />
                  </a>
                  <a
                    href="/robots.txt"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-navy-900 transition-colors hover:border-medical-500/50 hover:text-medical-700 dark:border-dark-border dark:bg-dark-surface dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
                  >
                    /robots.txt
                    <ArrowRightIcon className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 2. ข่าวสารและบอร์ดผลงานทั้งหมด */}
          <div className="space-y-6 lg:col-span-7">
            <ScrollReveal delayMs={80}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-dark-border dark:bg-dark-surface">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-navy-900 dark:text-slate-100">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-400 dark:ring-medical-500/35">
                      <NewspaperIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold">
                        ข่าวสารและประกาศทั้งหมด ({newsItems.length})
                      </h2>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        /news/[slug]
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/news"
                    className="text-xs font-semibold text-medical-700 hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
                  >
                    ไปหน้ารวมข่าว →
                  </Link>
                </div>

                <ul className="mt-4 divide-y divide-slate-100 dark:divide-dark-border">
                  {newsItems.map((item) => (
                    <li key={item.slug} className="py-2.5">
                      <Link
                        href={`/news/${item.slug}`}
                        className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-center"
                      >
                        <span className="text-sm font-medium text-navy-900 transition-colors group-hover:text-medical-700 dark:text-slate-200 dark:group-hover:text-medical-300">
                          {item.title}
                        </span>
                        <span className="shrink-0 text-xs text-slate-400">
                          {item.publishedAtLabel}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={140}>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-dark-border dark:bg-dark-surface">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-navy-900 dark:text-slate-100">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-50 text-cyber-600 ring-1 ring-navy-100 dark:bg-dark-elevated dark:text-cyber-400 dark:ring-dark-border">
                      <CpuIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold">
                        บอร์ดแสดงผลงาน IT ทั้งหมด ({portfolioItems.length})
                      </h2>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        /portfolio/[slug]
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/portfolio"
                    className="text-xs font-semibold text-medical-700 hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
                  >
                    ไปบอร์ดผลงาน →
                  </Link>
                </div>

                <ul className="mt-4 divide-y divide-slate-100 dark:divide-dark-border">
                  {portfolioItems.map((project) => (
                    <li key={project.slug} className="py-2.5">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-center"
                      >
                        <span className="text-sm font-medium text-navy-900 transition-colors group-hover:text-medical-700 dark:text-slate-200 dark:group-hover:text-medical-300">
                          <span className="mr-2 font-mono text-xs text-medical-700 dark:text-medical-400">
                            {project.code}
                          </span>
                          {project.title}
                        </span>
                        <span className="shrink-0 text-xs text-slate-400">
                          {project.category}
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
