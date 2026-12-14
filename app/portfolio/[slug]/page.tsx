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
  CheckCircleIcon,
  ChevronRightIcon,
  CodeIcon,
  SparklesIcon,
  UsersIcon,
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
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-dark-border dark:bg-dark-surface">
        <div className="aspect-[21/8] w-full animate-pulse bg-navy-900/15 dark:bg-dark-elevated" />
        <div className="space-y-4 p-6 sm:p-8 lg:p-10">
          <div className="flex gap-2">
            <div className="h-6 w-24 animate-pulse rounded-full bg-slate-200 dark:bg-dark-elevated" />
            <div className="h-6 w-36 animate-pulse rounded-full bg-slate-100 dark:bg-dark-elevated/70" />
          </div>
          <div className="h-8 w-3/4 animate-pulse rounded-lg bg-slate-200 dark:bg-dark-elevated" />
          <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-dark-elevated/70" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-dark-elevated/70" />
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="h-28 animate-pulse rounded-xl bg-slate-100 dark:bg-dark-elevated/70" />
              <div className="h-28 animate-pulse rounded-xl bg-slate-100 dark:bg-dark-elevated/70" />
              <div className="h-36 animate-pulse rounded-xl bg-medical-50/70 dark:bg-medical-600/15" />
            </div>
            <div className="space-y-4 lg:col-span-4">
              <div className="h-32 animate-pulse rounded-xl bg-slate-100 dark:bg-dark-elevated/70" />
              <div className="h-24 animate-pulse rounded-xl bg-slate-100 dark:bg-dark-elevated/70" />
            </div>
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
    <span className="line-clamp-1 font-medium text-medical-700 dark:text-medical-400">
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
    <article className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="animate-hero-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-dark-border dark:bg-dark-surface">
        <CoverArtwork
          src={project.coverImage}
          alt={project.title}
          badge={project.category}
          code={`${project.code} · ปี ${project.year}`}
          theme={project.accentTheme}
          aspectClassName="aspect-[21/8]"
        />

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-medical-50 px-3 py-1 font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
              <SparklesIcon className="h-3.5 w-3.5" />
              {project.status}
            </span>
            <span className="rounded-full bg-navy-50 px-3 py-1 font-semibold text-navy-900 dark:bg-dark-elevated dark:text-slate-100">
              {project.category}
            </span>
            <span className="font-mono text-slate-500 dark:text-slate-400">
              รหัสโครงการ: {project.code} · ปี พ.ศ. {project.year}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100">
            {project.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {project.summary}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <section className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-dark-border dark:bg-dark-elevated/70">
                <h2 className="text-sm font-bold text-navy-900 dark:text-slate-100">
                  โจทย์และความท้าทายเดิม (Challenge)
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                  {project.challenge}
                </p>
              </section>

              <section className="rounded-xl border border-slate-200/80 bg-white p-5 dark:border-dark-border dark:bg-dark-surface">
                <h2 className="text-sm font-bold text-navy-900 dark:text-slate-100">
                  แนวทางการออกแบบและพัฒนา (Solution)
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-300">
                  {project.solution}
                </p>

                {project.details && project.details.length > 0 && (
                  <div className="mt-5 border-t border-slate-100 pt-5 dark:border-dark-border">
                    <ContentRenderer
                      blocks={project.details}
                      className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300"
                    />
                  </div>
                )}
              </section>

              <section className="rounded-xl border border-medical-200 bg-medical-50/60 p-5 dark:border-medical-500/30 dark:bg-medical-600/12">
                <h2 className="text-sm font-bold text-navy-900 dark:text-medical-300">
                  ผลลัพธ์และประโยชน์ที่เกิดขึ้น (Key Outcomes)
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {project.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-medical-600 dark:text-medical-400" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-5 dark:border-dark-border dark:bg-dark-elevated/70">
                <div className="flex items-center gap-2 text-navy-900 dark:text-slate-100">
                  <CodeIcon className="h-4 w-4 text-medical-600 dark:text-medical-400" />
                  <h2 className="text-sm font-bold">เทคโนโลยีและมาตรฐานที่ใช้</h2>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-navy-900 dark:border-dark-border dark:bg-dark-surface dark:text-medical-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/75 p-5 dark:border-dark-border dark:bg-dark-elevated/70">
                <div className="flex items-center gap-2 text-navy-900 dark:text-slate-100">
                  <UsersIcon className="h-4 w-4 text-medical-600 dark:text-medical-400" />
                  <h2 className="text-sm font-bold">กลุ่มผู้ใช้งานหลัก</h2>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.targetUsers}
                </p>
              </div>

              <Link
                href="/portfolio"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-medical-500/50 hover:text-medical-700 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-100 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                กลับหน้าบอร์ดแสดงผลงาน
              </Link>
            </aside>
          </div>

          {/* แกลเลอรีภาพหน้าจอและภาพประกอบผลงานพร้อม Lightbox */}
          {project.gallery && project.gallery.length > 0 && (
            <ImageGallery
              images={project.gallery}
              title="ภาพหน้าจอและภาพประกอบผลงาน"
              subtitle="คลิกที่ภาพเพื่อขยายดูรายละเอียดขนาดใหญ่และเลื่อนดูภาพทั้งหมด"
            />
          )}
        </div>
      </div>

      {/* ผลงานอื่นจากทีมงานเทคโนโลยีสารสนเทศ */}
      <ScrollReveal>
        <section aria-labelledby="other-projects-heading" className="mt-12">
          <div className="flex items-center justify-between">
            <h2
              id="other-projects-heading"
              className="text-lg font-bold text-navy-900 dark:text-slate-100"
            >
              ผลงานอื่นจากงานเทคโนโลยีสารสนเทศ
            </h2>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-medical-700 hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
            >
              ดูผลงานทั้งหมด
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/portfolio/${item.slug}`}
                className="card-lift group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-medical-700 dark:text-medical-400">
                    {item.code} · {item.category}
                  </span>
                  <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-navy-900 group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                    {item.title}
                  </h3>
                </div>
                <span className="mt-3 text-xs text-slate-500 dark:text-slate-400">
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
      <div className="border-b border-slate-200 bg-white dark:border-dark-border dark:bg-dark-surface">
        <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="ตำแหน่งหน้าปัจจุบัน"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
          >
            <Link href="/" className="hover:text-navy-900 dark:hover:text-white">
              หน้าแรก
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <Link href="/portfolio" className="hover:text-navy-900 dark:hover:text-white">
              บอร์ดแสดงผลงาน
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-40 animate-pulse rounded bg-slate-200 dark:bg-dark-elevated" />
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
