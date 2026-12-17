import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPortfolio, getPortfolioBySlug } from "@/data/portfolio";
import { CoverArtwork } from "@/components/ui/CoverArtwork";
import { ContentRenderer } from "@/components/media/ContentRenderer";
import { ImageGallery } from "@/components/media/ImageGallery";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronRightIcon,
} from "@/components/ui/Icons";

export function generateStaticParams() {
  return getAllPortfolio().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);

  if (!project) {
    return { title: "ไม่พบผลงาน" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

function PortfolioDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="space-y-6">
        <div className="h-4 w-56 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-10 w-3/4 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-5 w-4/5 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
        <div className="aspect-[21/8] w-full animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-9">
            <div className="h-24 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
            <div className="h-24 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
          </div>
          <div className="space-y-4 lg:col-span-3">
            <div className="h-24 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

async function PortfolioBreadcrumbTitle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) return null;

  return (
    <span className="line-clamp-1 font-semibold text-medical-600 dark:text-medical-300">
      {project.code} · {project.title}
    </span>
  );
}

async function PortfolioDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = getAllPortfolio()
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <article className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="animate-hero-in">
        {/* ส่วนหัวกรณีศึกษา */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-bold uppercase tracking-[0.14em] text-medical-600 dark:text-medical-400">
              {project.code}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-navy-900 dark:text-slate-200">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-medical-600 dark:text-medical-300">
              {project.status}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">ปี พ.ศ. {project.year}</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl dark:text-slate-100">
            {project.title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
            {project.summary}
          </p>
        </header>

        {/* ภาพปกผลงาน */}
        <div className="mt-8 sm:mt-10">
          <CoverArtwork
            src={project.coverImage}
            alt={project.title}
            badge={project.category}
            code={`${project.code} · ปี ${project.year}`}
            theme={project.accentTheme}
            aspectClassName="aspect-[21/8]"
          />
        </div>

        {/* เนื้อหาหลัก 9 คอลัมน์ + ข้อมูลจำเพาะ 3 คอลัมน์ คั่นด้วยพื้นที่ว่างและเส้นบาง */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="divide-y divide-slate-200 border-t border-slate-200 lg:col-span-9 dark:divide-dark-border dark:border-dark-border">
            <section className="py-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                01 — Challenge
              </p>
              <h2 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-slate-100">
                โจทย์และความท้าทายเดิม
              </h2>
              <p className="mt-3 text-sm leading-8 text-slate-700 sm:text-base dark:text-slate-300">
                {project.challenge}
              </p>
            </section>

            <section className="py-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                02 — Solution
              </p>
              <h2 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-slate-100">
                แนวทางการออกแบบและพัฒนา
              </h2>
              <p className="mt-3 text-sm leading-8 text-slate-700 sm:text-base dark:text-slate-300">
                {project.solution}
              </p>

              {project.details && project.details.length > 0 && (
                <div className="mt-8 border-t border-slate-200/80 pt-8 dark:border-dark-border">
                  <ContentRenderer
                    blocks={project.details}
                    className="space-y-5 text-sm leading-8 text-slate-700 sm:text-base dark:text-slate-300"
                  />
                </div>
              )}
            </section>

            <section className="py-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                03 — Key Outcomes
              </p>
              <h2 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-slate-100">
                ผลลัพธ์และประโยชน์ที่เกิดขึ้น
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.outcomes.map((outcome, idx) => (
                  <li
                    key={outcome}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200"
                  >
                    <span className="font-mono text-xs font-bold text-medical-600 dark:text-medical-400">
                      0{idx + 1}
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* คอลัมน์ข้อมูลจำเพาะสไตล์สารบัญนิตยสาร */}
          <aside className="divide-y divide-slate-200 border-t border-slate-200 lg:col-span-3 dark:divide-dark-border dark:border-dark-border">
            <div className="py-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                Tech Stack
              </p>
              <h2 className="mt-1 text-sm font-bold text-navy-900 dark:text-slate-100">
                เทคโนโลยีและมาตรฐานที่ใช้
              </h2>
              <ul className="mt-3 space-y-1.5 font-mono text-xs text-slate-600 dark:text-slate-300">
                {project.techStack.map((tech) => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="h-px w-2.5 bg-medical-500" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="py-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                Target Users
              </p>
              <h2 className="mt-1 text-sm font-bold text-navy-900 dark:text-slate-100">
                กลุ่มผู้ใช้งานหลัก
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.targetUsers}
              </p>
            </div>

            <div className="py-6">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-1.5 border-b border-medical-600 pb-0.5 text-sm font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                <span>กลับหน้าบอร์ดแสดงผลงาน</span>
              </Link>
            </div>
          </aside>
        </div>

        {/* แกลเลอรีภาพหน้าจอและภาพประกอบผลงาน */}
        {project.gallery && project.gallery.length > 0 && (
          <ImageGallery
            images={project.gallery}
            title="ภาพหน้าจอและภาพประกอบผลงาน"
            subtitle="คลิกที่ภาพเพื่อขยายขนาดใหญ่"
          />
        )}
      </div>

      {/* ผลงานอื่นจากทีมงานเทคโนโลยีสารสนเทศ */}
      <ScrollReveal>
        <section
          aria-labelledby="other-projects-heading"
          className="mt-16 border-t border-slate-200 pt-12 dark:border-dark-border"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                More Projects
              </p>
              <h2
                id="other-projects-heading"
                className="mt-1.5 text-2xl font-bold text-navy-900 dark:text-slate-100"
              >
                ผลงานอื่นจากงานเทคโนโลยีสารสนเทศ
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1.5 border-b border-navy-900 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-300 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
            >
              <span>ดูผลงานทั้งหมด</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-slate-200 pt-8 sm:grid-cols-3 dark:border-dark-border">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}`}
                className="group flex flex-col justify-between border-b border-slate-200/80 pb-6 dark:border-dark-border"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-medical-600 dark:text-medical-400">
                    {item.code} · {item.category}
                  </span>
                  <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                  {item.status} · ปี {item.year}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </article>
  );
}

export default function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex flex-col">
      <div className="border-b border-slate-200 dark:border-dark-border">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="ตำแหน่งหน้าปัจจุบัน"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
          >
            <Link
              href="/"
              className="hover:text-navy-900 dark:hover:text-white"
            >
              หน้าแรก
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
            <Link
              href="/portfolio"
              className="hover:text-navy-900 dark:hover:text-white"
            >
              บอร์ดแสดงผลงาน
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-40 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
              }
            >
              <PortfolioBreadcrumbTitle params={params} />
            </Suspense>
          </nav>
        </div>
      </div>

      <Suspense fallback={<PortfolioDetailSkeleton />}>
        <PortfolioDetailContent params={params} />
      </Suspense>
    </div>
  );
}
