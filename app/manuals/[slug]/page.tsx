import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDocumentFormatInfo } from "@/data/documents";
import { getAllManuals, getManualBySlug } from "@/data/manuals";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  DownloadIcon,
  ExternalLinkIcon,
} from "@/components/ui/Icons";

export function generateStaticParams() {
  return getAllManuals().map((item) => ({
    slug: item.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const manual = getManualBySlug(slug);

  if (!manual) {
    return { title: "ไม่พบคู่มือการใช้งาน" };
  }

  return {
    title: `คู่มือการใช้งาน ${manual.title}`,
    description: manual.description,
    openGraph: {
      title: `คู่มือการใช้งาน ${manual.title}`,
      description: manual.description,
      type: "article",
      publishedTime: manual.publishedAt,
      ...(manual.coverImage ? { images: [manual.coverImage] } : {}),
    },
  };
}

function ManualDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="space-y-6">
        <div className="h-4 w-48 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-10 w-3/4 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-5 w-2/3 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
        <div className="h-[62svh] w-full animate-pulse bg-slate-200 sm:h-[68svh] dark:bg-dark-elevated" />
      </div>
    </div>
  );
}

async function ManualBreadcrumbTitle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const manual = getManualBySlug(slug);
  if (!manual) return null;

  return (
    <span className="min-w-0 truncate font-semibold text-medical-600 dark:text-medical-300">
      {manual.title}
    </span>
  );
}

async function ManualDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const manual = getManualBySlug(slug);

  if (!manual) {
    notFound();
  }

  const format = getDocumentFormatInfo(manual.fileUrl);
  const canEmbed = format.previewMode !== "download";
  const isCoverSvg = manual.coverImage
    ? manual.coverImage.toLowerCase().endsWith(".svg")
    : false;

  const relatedManuals = getAllManuals()
    .filter((item) => item.id !== manual.id)
    .slice(0, 3);

  return (
    <article className="mx-auto w-full max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pb-16 sm:pt-7 lg:px-8 lg:pb-20 lg:pt-8">
      <div className="animate-hero-in">
        {/* ส่วนหัวคู่มือสไตล์นิตยสารพร้อมภาพประกอบ 1:1 */}
        <header className="flex items-start gap-4 sm:gap-6 lg:gap-8">
          {manual.coverImage && (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-50 p-1.5 sm:h-24 sm:w-24 sm:p-2 dark:bg-dark-surface">
              <Image
                src={manual.coverImage}
                alt={manual.title}
                width={192}
                height={192}
                sizes="(max-width: 640px) 64px, 96px"
                unoptimized={isCoverSvg}
                className="h-auto max-h-full w-auto max-w-full shrink-0 rounded-md object-contain"
                priority
              />
            </div>
          )}

          <div className="min-w-0 max-w-4xl flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 sm:gap-x-3 sm:text-sm dark:text-slate-400">
              <span className="font-semibold text-medical-600 dark:text-medical-400">
                {manual.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-bold uppercase tracking-wider text-navy-900 dark:text-slate-200">
                {format.label}
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={manual.publishedAt}>
                {manual.publishedAtLabel}
              </time>
            </div>

            <h1 className="mt-2 text-balance text-2xl font-bold leading-[1.32] tracking-tight text-navy-900 sm:mt-3 sm:text-4xl sm:leading-[1.26] lg:text-5xl lg:leading-[1.24] dark:text-slate-100">
              {manual.title}
            </h1>

            <p className="mt-2.5 text-pretty text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base lg:text-lg dark:text-slate-300">
              {manual.description}
            </p>
          </div>
        </header>

        {/* แถบคำสั่งเปิดแท็บใหม่และดาวน์โหลด */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-3.5 sm:mt-8 sm:gap-4 sm:py-4 dark:border-dark-border">
          <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            ไฟล์เอกสารรูปแบบ{" "}
            <strong className="font-bold text-navy-900 dark:text-slate-100">
              {format.label}
            </strong>
          </p>

          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:gap-3 sm:text-sm">
            <a
              href={manual.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 sm:px-4 dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:text-medical-300"
            >
              <ExternalLinkIcon className="h-4 w-4 shrink-0" />
              <span>เปิดแท็บใหม่</span>
            </a>

            <a
              href={manual.fileUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-lg bg-medical-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-medical-700 sm:px-4.5 dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
            >
              <DownloadIcon className="h-4 w-4 shrink-0" />
              <span>ดาวน์โหลดเอกสาร</span>
            </a>
          </div>
        </div>

        {/* กรอบแสดงเอกสารคู่มือ (.pdf / รูปภาพ / .txt) */}
        {canEmbed && (
          <div className="mt-6 border border-slate-200 bg-slate-100 sm:mt-8 dark:border-dark-border dark:bg-black">
            {format.previewMode === "image" ? (
              <div className="flex h-[62svh] min-h-[340px] w-full items-center justify-center p-4 sm:h-[70svh]">
                <Image
                  src={manual.fileUrl}
                  alt={manual.title}
                  width={1600}
                  height={1600}
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  unoptimized={format.ext === "svg"}
                  className="h-auto max-h-full w-auto max-w-full shrink-0 rounded-lg object-contain sm:rounded-xl"
                  priority
                />
              </div>
            ) : (
              <iframe
                src={
                  format.previewMode === "pdf"
                    ? `${manual.fileUrl}#view=FitH`
                    : manual.fileUrl
                }
                title={manual.title}
                className="h-[62svh] min-h-[380px] w-full border-0 bg-white sm:h-[70svh] sm:min-h-[460px] lg:h-[75svh] dark:bg-navy-950"
              />
            )}
          </div>
        )}

        {/* รายละเอียดเพิ่มเติม (แสดงเมื่อมีการกรอกข้อมูลใน data/manuals.ts) */}
        {manual.details && manual.details.length > 0 && (
          <div className="mt-8 max-w-3xl space-y-5 text-sm leading-relaxed text-slate-700 sm:mt-10 sm:text-base dark:text-slate-200">
            {manual.details.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        )}

        {/* ลิงก์กลับหน้ารวมคู่มือการใช้งาน */}
        <div className="mt-10 flex items-center justify-end sm:mt-12">
          <Link
            href="/manuals"
            className="group inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
          >
            <ArrowLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>กลับหน้ารวมคู่มือการใช้งาน</span>
          </Link>
        </div>
      </div>

      {/* คู่มือการใช้งานอื่นจากงานเทคโนโลยีสารสนเทศ */}
      <ScrollReveal>
        <section
          aria-labelledby="related-manuals-heading"
          className="mt-14 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12 dark:border-dark-border"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
            <h2
              id="related-manuals-heading"
              className="text-lg font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100"
            >
              คู่มือการใช้งานอื่นจากงานเทคโนโลยีสารสนเทศ
            </h2>
            <Link
              href="/manuals"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-3.5 sm:text-[13px] dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8">
            {relatedManuals.map((item) => {
              const itemFormat = getDocumentFormatInfo(item.fileUrl);
              const isItemSvg = item.coverImage
                ? item.coverImage.toLowerCase().endsWith(".svg")
                : false;

              return (
                <article
                  key={item.id}
                  className="group flex flex-col border-b border-slate-200/80 pb-5 sm:pb-6 dark:border-dark-border"
                >
                  {item.coverImage && (
                    <Link
                      href={`/manuals/${item.id}`}
                      className="group/media relative isolate block aspect-square w-full overflow-hidden rounded-lg bg-slate-50 sm:rounded-xl dark:bg-dark-surface"
                    >
                      <span className="absolute inset-0 flex items-center justify-center">
                        <Image
                          src={item.coverImage}
                          alt={item.title}
                          width={800}
                          height={800}
                          sizes="(max-width: 640px) 50vw, 33vw"
                          unoptimized={isItemSvg}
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
                  )}

                  <div className="mt-3 flex flex-1 flex-col justify-between sm:mt-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500 sm:gap-x-2 sm:text-xs dark:text-slate-400">
                        <span className="font-semibold text-medical-600 dark:text-medical-400">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold uppercase text-navy-900 dark:text-slate-200">
                          {itemFormat.label}
                        </span>
                      </div>
                      <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-2 sm:text-base dark:text-slate-100 dark:group-hover:text-medical-300">
                        <Link href={`/manuals/${item.id}`}>{item.title}</Link>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:mt-1.5 dark:text-slate-300">
                        {item.description}
                      </p>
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

export default function ManualDetailPage({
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
              href="/manuals"
              className="shrink-0 hover:text-navy-900 dark:hover:text-white"
            >
              คู่มือการใช้งาน
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-44 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
              }
            >
              <ManualBreadcrumbTitle params={params} />
            </Suspense>
          </nav>
      </div>

      <Suspense fallback={<ManualDetailSkeleton />}>
        <ManualDetailContent params={params} />
      </Suspense>
    </div>
  );
}
