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
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="space-y-6">
        <div className="h-4 w-48 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-10 w-4/5 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-5 w-3/4 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
        <div className="mx-auto aspect-[210/297] w-full max-w-2xl animate-pulse bg-slate-200 dark:bg-dark-elevated" />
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
    <span className="line-clamp-1 font-semibold text-medical-600 dark:text-medical-300">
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
    <article className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="animate-hero-in">
        {/* ส่วนหัวสื่อประชาสัมพันธ์สไตล์นิตยสาร */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            <span className="font-semibold text-medical-600 dark:text-medical-400">
              {media.category}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={media.publishedAt}>{media.publishedAtLabel}</time>
          </div>

          <h1 className="mt-4 text-3xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-4xl sm:leading-[1.26] lg:text-5xl lg:leading-[1.24] dark:text-slate-100">
            {media.title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {media.description}
          </p>
        </header>

        {/* ภาพสื่อประชาสัมพันธ์ขนาดเต็มไม่ครอป พร้อมซูมขยายและดาวน์โหลด */}
        <div className="mt-8 sm:mt-12">
          <PrMediaDetailPoster imageUrl={media.imageUrl} title={media.title} />
        </div>

        {/* รายละเอียดเพิ่มเติม (แสดงเมื่อมีการกรอกข้อมูลใน data/pr-media.ts) */}
        {media.details && media.details.length > 0 && (
          <div className="mx-auto mt-10 max-w-3xl space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
            {media.details.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        )}

        {/* ลิงก์กลับหน้ารวมสื่อประชาสัมพันธ์ */}
        <div className="mt-12 flex items-center justify-end border-t border-slate-200 pt-6 dark:border-dark-border">
          <Link
            href="/pr-media"
            className="inline-flex items-center gap-1.5 border-b border-medical-600 pb-0.5 text-sm font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>กลับหน้ารวมสื่อประชาสัมพันธ์</span>
          </Link>
        </div>
      </div>

      {/* สื่อประชาสัมพันธ์อื่นจากงานเทคโนโลยีสารสนเทศ */}
      <ScrollReveal>
        <section
          aria-labelledby="related-pr-media-heading"
          className="mt-16 border-t border-slate-200 pt-12 dark:border-dark-border"
        >
          <div className="flex items-end justify-between gap-4">
            <h2
              id="related-pr-media-heading"
              className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100"
            >
              สื่อประชาสัมพันธ์อื่นจากงานเทคโนโลยีสารสนเทศ
            </h2>
            <Link
              href="/pr-media"
              className="group inline-flex items-center gap-1.5 border-b border-navy-900 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-300 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-slate-200 pt-8 sm:grid-cols-3 dark:border-dark-border">
            {relatedItems.map((item) => {
              const isSvg = item.imageUrl.toLowerCase().endsWith(".svg");
              return (
                <article
                  key={item.id}
                  className="group flex flex-col border-b border-slate-200/80 pb-6 dark:border-dark-border"
                >
                  <Link
                    href={`/pr-media/${item.id}`}
                    className="group/media relative block aspect-[210/297] w-full overflow-hidden bg-slate-50 dark:bg-dark-surface"
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      unoptimized={isSvg}
                      className="object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[2px]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-950/40 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100"
                    >
                      <span className="border-b border-white/75 pb-0.5 text-xs font-semibold tracking-wide">
                        ดูรายละเอียด
                      </span>
                    </span>
                  </Link>

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <span className="text-xs font-semibold text-medical-600 dark:text-medical-400">
                        {item.category}
                      </span>
                      <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                        <Link href={`/pr-media/${item.id}`}>{item.title}</Link>
                      </h3>
                    </div>
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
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
              href="/pr-media"
              className="hover:text-navy-900 dark:hover:text-white"
            >
              สื่อประชาสัมพันธ์
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-44 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
              }
            >
              <PrMediaBreadcrumbTitle params={params} />
            </Suspense>
          </nav>
        </div>
      </div>

      <Suspense fallback={<PrMediaDetailSkeleton />}>
        <PrMediaDetailContent params={params} />
      </Suspense>
    </div>
  );
}
