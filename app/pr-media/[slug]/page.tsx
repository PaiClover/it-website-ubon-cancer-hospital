import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPrMedia, getPrMediaBySlug } from "@/data/pr-media";
import { PrMediaDetailPoster } from "@/components/pr/PrMediaDetailPoster";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronRightIcon,
} from "@/components/ui/Icons";

export function generateStaticParams() {
  return getAllPrMedia().map((item) => ({
    slug: item.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const media = getPrMediaBySlug(slug);

  if (!media) {
    return { title: "ไม่พบสื่อประชาสัมพันธ์" };
  }

  return {
    title: media.title,
    description: media.description,
    openGraph: {
      title: media.title,
      description: media.description,
      type: "article",
      publishedTime: media.publishedAt,
      images: [media.imageUrl],
    },
  };
}

function PrMediaDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="space-y-4 lg:col-span-5">
          <div className="h-4 w-40 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
          <div className="h-10 w-5/6 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
          <div className="h-5 w-full animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
          <div className="h-5 w-3/4 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
        </div>
        <div className="lg:col-span-7">
          <div className="mx-auto aspect-[210/297] w-full max-w-lg animate-pulse rounded-lg bg-slate-200 sm:rounded-xl lg:max-w-xl dark:bg-dark-elevated" />
        </div>
      </div>
    </div>
  );
}

async function PrMediaBreadcrumbTitle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const media = getPrMediaBySlug(slug);
  if (!media) return null;

  return (
    <span className="min-w-0 truncate font-semibold text-medical-600 dark:text-medical-300">
      {media.title}
    </span>
  );
}

async function PrMediaDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const media = getPrMediaBySlug(slug);

  if (!media) {
    notFound();
  }

  const relatedItems = getAllPrMedia()
    .filter((item) => item.id !== media.id)
    .slice(0, 3);

  return (
    <article className="mx-auto w-full max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pb-16 sm:pt-7 lg:px-8 lg:pb-20 lg:pt-8">
      {/* จัดวางแบบ Responsive 2 คอลัมน์บนจอใหญ่ (ข้อมูลซ้าย + โปสเตอร์ขวา) และเรียงบน-ล่างบนมือถือ */}
      <div className="animate-hero-in grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
        {/* คอลัมน์ข้อมูลและรายละเอียด */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <header>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              <span className="font-semibold text-medical-600 dark:text-medical-400">
                {media.category}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={media.publishedAt}>{media.publishedAtLabel}</time>
            </div>

            <h1 className="mt-3 text-balance text-2xl font-bold leading-[1.32] tracking-tight text-navy-900 sm:mt-4 sm:text-3xl sm:leading-[1.28] lg:text-4xl lg:leading-[1.24] dark:text-slate-100">
              {media.title}
            </h1>

            <p className="mt-4 text-pretty text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base lg:text-lg dark:text-slate-300">
              {media.description}
            </p>
          </header>

          {/* รายละเอียดเพิ่มเติม (แสดงเมื่อมีการกรอกข้อมูลใน data/pr-media.ts) */}
          {media.details && media.details.length > 0 && (
            <div className="mt-6 space-y-4 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-700 sm:text-base dark:border-dark-border dark:text-slate-200">
              {media.details.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          )}

          {/* ลิงก์กลับหน้ารวมสื่อประชาสัมพันธ์บนจอใหญ่ */}
          <div className="mt-8 hidden lg:block">
            <Link
              href="/pr-media"
              className="group inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <ArrowLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>กลับหน้ารวมสื่อประชาสัมพันธ์</span>
            </Link>
          </div>
        </div>

        {/* คอลัมน์ภาพสื่อประชาสัมพันธ์ขนาดเต็มไม่ครอป พร้อมซูมขยายและดาวน์โหลด */}
        <div className="lg:col-span-7">
          <PrMediaDetailPoster imageUrl={media.imageUrl} title={media.title} />
        </div>
      </div>

      {/* ลิงก์กลับหน้ารวมสื่อประชาสัมพันธ์บนมือถือและแท็บเล็ต */}
      <div className="mt-10 flex items-center justify-end lg:hidden">
        <Link
          href="/pr-media"
          className="group inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
        >
          <ArrowLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>กลับหน้ารวมสื่อประชาสัมพันธ์</span>
        </Link>
      </div>

      {/* สื่อประชาสัมพันธ์อื่นจากงานเทคโนโลยีสารสนเทศ */}
      <ScrollReveal>
        <section
          aria-labelledby="related-pr-media-heading"
          className="mt-14 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12 dark:border-dark-border"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="related-pr-media-heading"
              className="text-lg font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100"
            >
              สื่อประชาสัมพันธ์อื่นจากงานเทคโนโลยีสารสนเทศ
            </h2>
            <Link
              href="/pr-media"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-3.5 sm:text-[13px] dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8">
            {relatedItems.map((item) => {
              const isSvg = item.imageUrl.toLowerCase().endsWith(".svg");
              return (
                <article
                  key={item.id}
                  className="group flex flex-col border-b border-slate-200/80 pb-5 sm:pb-6 dark:border-dark-border"
                >
                  <Link
                    href={`/pr-media/${item.id}`}
                    className="group/media relative isolate block aspect-[210/297] w-full overflow-hidden rounded-lg bg-slate-50 sm:rounded-xl dark:bg-dark-surface"
                  >
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        width={1200}
                        height={1697}
                        sizes="(max-width: 640px) 50vw, 33vw"
                        unoptimized={isSvg}
                        className="h-auto max-h-full w-auto max-w-full shrink-0 rounded-lg object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[2px] sm:rounded-xl"
                      />
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-950/40 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100"
                    >
                      <span className="border-b border-white/75 pb-0.5 text-xs font-semibold tracking-wide">
                        ดูรายละเอียด
                      </span>
                    </span>
                  </Link>

                  <div className="mt-3 flex flex-1 flex-col justify-between sm:mt-4">
                    <div>
                      <span className="text-[11px] font-semibold text-medical-600 sm:text-xs dark:text-medical-400">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-2 sm:text-base dark:text-slate-100 dark:group-hover:text-medical-300">
                        <Link href={`/pr-media/${item.id}`}>{item.title}</Link>
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[11px] text-slate-500 sm:mt-3 sm:text-xs dark:text-slate-400">
                      <time dateTime={item.publishedAt}>
                        {item.publishedAtLabel}
                      </time>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>
    </article>
  );
}

export default function PrMediaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex flex-col">
      <div className="mx-auto w-full max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <nav
            aria-label="ตำแหน่งหน้าปัจจุบัน"
            className="flex items-center gap-1.5 overflow-hidden text-xs text-slate-500 dark:text-slate-400"
          >
            <Link
              href="/"
              className="shrink-0 hover:text-navy-900 dark:hover:text-white"
            >
              หน้าแรก
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <Link
              href="/pr-media"
              className="shrink-0 hover:text-navy-900 dark:hover:text-white"
            >
              สื่อประชาสัมพันธ์
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-44 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
              }
            >
              <PrMediaBreadcrumbTitle params={params} />
            </Suspense>
          </nav>
      </div>

      <Suspense fallback={<PrMediaDetailSkeleton />}>
        <PrMediaDetailContent params={params} />
      </Suspense>
    </div>
  );
}
