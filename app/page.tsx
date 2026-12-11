import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import { DIGITAL_STANDARDS } from "@/data/about";
import { getFeaturedNews } from "@/data/news";
import { getFeaturedPortfolio } from "@/data/portfolio";
import { ItLogo } from "@/components/ui/ItLogo";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { NewsBoard } from "@/components/news/NewsBoard";
import { PortfolioBoard } from "@/components/portfolio/PortfolioBoard";
import { VisitorStatsSection } from "@/components/analytics/VisitorStatsSection";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowRightIcon,
  CpuIcon,
  LayersIcon,
  MapPinIcon,
  NewspaperIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

export default function HomePage() {
  const featuredNews = getFeaturedNews(3);
  const featuredPortfolio = getFeaturedPortfolio(3);

  return (
    <div className="flex flex-col">
      {/* 1. Hero Banner หลักของเว็บไซต์ */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-navy-900 bg-tech-grid-dark text-white dark:border-dark-border dark:bg-[#081524]">
        <div
          aria-hidden="true"
          className="animate-ambient-slow pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-medical-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-ambient-alt pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-cyber-500/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* คอลัมน์ซ้าย: ข้อความหลักและปุ่มนำทาง */}
            <div className="lg:col-span-7">
              <div className="animate-hero-in inline-flex items-center gap-2 rounded-full border border-medical-500/40 bg-medical-600/20 px-3.5 py-1 text-xs font-medium text-medical-200">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                <span>
                  {SITE_CONFIG.groupName} · {SITE_CONFIG.missionName}
                </span>
              </div>

              <h1 className="animate-hero-in animate-delay-100 mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {SITE_CONFIG.shortName}
                <span className="mt-1.5 block text-medical-200">
                  {SITE_CONFIG.hospitalName}
                </span>
              </h1>

              <p className="animate-hero-in animate-delay-200 mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {SITE_CONFIG.tagline}
              </p>

              <div className="animate-hero-in animate-delay-300 mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-xl bg-medical-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-medical-500 hover:shadow-md"
                >
                  แนะนำหน่วยงาน
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/15"
                >
                  บอร์ดแสดงผลงาน IT
                </Link>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-medical-200/40 hover:text-white"
                >
                  ข่าวสารล่าสุด
                </Link>
              </div>
            </div>

            {/* คอลัมน์ขวา: การ์ดอัตลักษณ์ดิจิทัลการแพทย์ */}
            <div className="animate-hero-in animate-delay-200 lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-navy-950/65 p-6 shadow-xl backdrop-blur-sm">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <ItLogo size="md" inverted />
                  <span className="rounded-full bg-medical-600/25 px-2.5 py-1 font-mono text-[11px] font-semibold text-medical-200 ring-1 ring-medical-500/35">
                    DIGITAL HEALTH
                  </span>
                </div>

                <dl className="mt-5 space-y-3 text-xs">
                  <div className="flex items-start justify-between gap-4 rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt className="text-slate-400">สังกัดกลุ่มงาน</dt>
                    <dd className="text-right font-medium text-white">
                      {SITE_CONFIG.groupName}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt className="text-slate-400">สังกัดภารกิจ</dt>
                    <dd className="text-right font-medium text-white">
                      {SITE_CONFIG.missionName}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 rounded-xl bg-white/5 px-3.5 py-2.5">
                    <dt className="text-slate-400">หน่วยงานต้นสังกัด</dt>
                    <dd className="text-right font-medium text-medical-200">
                      {SITE_CONFIG.departmentName}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 grid grid-cols-2 gap-2">
                  {DIGITAL_STANDARDS.map((item) => (
                    <div
                      key={item.code}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
                    >
                      <span className="block font-mono text-[10px] font-semibold tracking-wider text-medical-200">
                        {item.code}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-200">
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ส่วนข้อความแนะนำงานเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์ (Requirement ข้อ 5) */}
      <AboutIntroSection />

      {/* 3. ข่าวสารล่าสุดพร้อมระบบพรีวิวทันที (Requirement ข้อ 1) */}
      <section
        aria-labelledby="home-news-heading"
        className="border-y border-slate-200/80 bg-white dark:border-dark-border dark:bg-dark-surface/55"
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

      {/* 4. บอร์ดแสดงผลงานเด่นของงานเทคโนโลยีสารสนเทศ (Requirement ข้อ 8) */}
      <section
        aria-labelledby="home-portfolio-heading"
        className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18"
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

      {/* 5. สถิติการเข้าชมเว็บไซต์ (Requirement ข้อ 4) */}
      <VisitorStatsSection />

      {/* 6. แถบทางลัดติดต่อหน่วยงานและแผนผังเว็บไซต์ */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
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
