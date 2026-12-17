import type { Metadata } from "next";
import Link from "next/link";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { getAllNews } from "@/data/news";
import { getAllPortfolio } from "@/data/portfolio";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/ui/Icons";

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
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              Site Architecture &amp; Sitemap
            </p>
            <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl dark:text-slate-100">
              แผนผังเว็บไซต์ (Sitemap)
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              รวมลิงก์ทุกหน้าของเว็บไซต์งานเทคโนโลยีสารสนเทศ
            </p>
          </div>

          <p className="font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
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
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                01 — Core Pages
              </p>
              <h2 className="mt-1.5 text-2xl font-bold text-navy-900 dark:text-slate-100">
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
                      <span className="shrink-0 font-mono text-xs text-slate-400">
                        {item.href}
                      </span>
                    </Link>
                  </li>
                ))}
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
                    <span className="shrink-0 font-mono text-xs text-slate-400">
                      /search
                    </span>
                  </Link>
                </li>
              </ul>

              <div className="mt-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Search Engine Index (SEO)
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-6">
                  <a
                    href="/sitemap.xml"
                    className="inline-flex items-center gap-1.5 border-b border-navy-900/50 pb-0.5 font-mono text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-400/50 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
                  >
                    <span>/sitemap.xml</span>
                    <ArrowRightIcon className="h-3 w-3" />
                  </a>
                  <a
                    href="/robots.txt"
                    className="inline-flex items-center gap-1.5 border-b border-navy-900/50 pb-0.5 font-mono text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-400/50 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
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
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                      02 — /news/[slug]
                    </p>
                    <h2 className="mt-1.5 text-2xl font-bold text-navy-900 dark:text-slate-100">
                      ข่าวสารและประกาศทั้งหมด ({newsItems.length})
                    </h2>
                  </div>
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
                        <span className="shrink-0 font-mono text-xs text-slate-400">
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
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                      03 — /portfolio/[slug]
                    </p>
                    <h2 className="mt-1.5 text-2xl font-bold text-navy-900 dark:text-slate-100">
                      บอร์ดแสดงผลงาน IT ทั้งหมด ({portfolioItems.length})
                    </h2>
                  </div>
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
                          <span className="mr-2.5 font-mono text-xs font-bold text-medical-600 dark:text-medical-400">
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
