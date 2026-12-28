import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CONTACT_INFO } from "@/data/contact";
import {
  getAllServiceForms,
  getServiceFormBySlug,
} from "@/data/service-forms";
import {
  SERVICE_FORM_ICON_COLORS,
  ServiceFormIcon,
} from "@/components/sections/ServiceFormIcon";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
} from "@/components/ui/Icons";

export function generateStaticParams() {
  return getAllServiceForms().map((form) => ({
    slug: form.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const form = getServiceFormBySlug(slug);

  if (!form) {
    return { title: "ไม่พบแบบฟอร์มขอใช้บริการ" };
  }

  return {
    title: `แบบฟอร์มขอใช้บริการ ${form.title}`,
    description: form.description,
    openGraph: {
      title: `แบบฟอร์มขอใช้บริการ ${form.title}`,
      description: form.description,
      type: "article",
      ...(form.coverImage ? { images: [form.coverImage] } : {}),
    },
  };
}

function ServiceFormDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="space-y-6">
        <div className="h-4 w-56 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-10 w-3/4 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-5 w-2/3 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
        <div className="h-24 w-full animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
      </div>
    </div>
  );
}

async function ServiceFormBreadcrumbTitle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const form = getServiceFormBySlug(slug);
  if (!form) return null;

  return (
    <span className="min-w-0 truncate font-semibold text-medical-600 dark:text-medical-300">
      {form.title}
    </span>
  );
}

async function ServiceFormDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const form = getServiceFormBySlug(slug);

  if (!form) {
    notFound();
  }

  const isCoverSvg = form.coverImage
    ? form.coverImage.toLowerCase().endsWith(".svg")
    : false;

  const relatedForms = getAllServiceForms()
    .filter((item) => item.id !== form.id)
    .slice(0, 3);

  return (
    <article className="mx-auto w-full max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pb-16 sm:pt-7 lg:px-8 lg:pb-20 lg:pt-8">
      <div className="animate-hero-in">
        {/* ส่วนหัวแบบฟอร์มสไตล์นิตยสารพร้อมภาพประกอบ 1:1 */}
        <header className="flex items-start gap-4 sm:gap-6 lg:gap-8">
          {form.coverImage && (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-slate-50 p-1.5 sm:h-24 sm:w-24 sm:rounded-xl sm:p-2.5 lg:h-28 lg:w-28 dark:bg-dark-surface">
              <Image
                src={form.coverImage}
                alt={form.title}
                width={224}
                height={224}
                sizes="(max-width: 640px) 64px, (max-width: 1024px) 96px, 112px"
                unoptimized={isCoverSvg}
                className="h-auto max-h-full w-auto max-w-full shrink-0 rounded-md object-contain"
                priority
              />
            </div>
          )}

          <div className="min-w-0 max-w-4xl flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 sm:gap-x-2.5 sm:text-sm dark:text-slate-400">
              <span className={SERVICE_FORM_ICON_COLORS[form.icon]}>
                <ServiceFormIcon icon={form.icon} />
              </span>
              <span className="font-semibold text-medical-600 dark:text-medical-400">
                แบบฟอร์มขอใช้บริการ
              </span>
              <span aria-hidden="true">·</span>
              <span>Google Forms</span>
            </div>

            <h1 className="mt-2 text-balance text-2xl font-bold leading-[1.32] tracking-tight text-navy-900 sm:mt-3 sm:text-4xl sm:leading-[1.26] lg:text-5xl lg:leading-[1.24] dark:text-slate-100">
              {form.title}
            </h1>

            <p className="mt-2.5 text-pretty text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base lg:text-lg dark:text-slate-300">
              {form.description}
            </p>
          </div>
        </header>

        {/* แถบเปิดแบบฟอร์มออนไลน์และข้อมูลการประสานงาน (สไตล์เส้นคั่นบาง ไร้การ์ด ไร้กล่อง) */}
        <section className="mt-8 border-y border-slate-200 py-6 sm:mt-10 sm:py-8 dark:border-dark-border">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <h2 className="text-sm font-bold text-medical-600 sm:text-base dark:text-medical-400">
              ยื่นคำขอใช้บริการออนไลน์
            </h2>

            <a
              href={form.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-medical-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-medical-700 sm:self-auto sm:text-[15px] dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
            >
              <span>เปิดแบบฟอร์มกรอกข้อมูล</span>
              <ExternalLinkIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-200/80 pt-5 sm:mt-8 sm:grid-cols-2 sm:gap-6 sm:pt-6 dark:border-dark-border">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                รูปแบบการให้บริการ
              </p>
              <p className="mt-1 text-sm font-medium text-navy-900 dark:text-slate-100">
                แบบฟอร์มออนไลน์ผ่าน Google Forms (สำหรับบุคลากรภายในโรงพยาบาล)
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                สอบถามข้อมูลเพิ่มเติม
              </p>
              <p className="mt-1 text-sm text-navy-900 dark:text-slate-100">
                โทร. ภายใน{" "}
                <strong className="font-bold text-medical-600 dark:text-medical-300">
                  {CONTACT_INFO.phoneInternal}
                </strong>{" "}
                หรือ{" "}
                <Link
                  href="/contact"
                  className="border-b border-navy-900/40 pb-0.5 font-semibold transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-400/50 dark:hover:border-medical-300 dark:hover:text-medical-300"
                >
                  ดูช่องทางติดต่อเรา
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* รายละเอียดเพิ่มเติม (แสดงเมื่อมีการกรอกข้อมูลใน data/service-forms.ts) */}
        {form.details && form.details.length > 0 && (
          <div className="mt-8 max-w-3xl space-y-5 text-sm leading-relaxed text-slate-700 sm:mt-10 sm:text-base dark:text-slate-200">
            {form.details.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        )}

        {/* ลิงก์กลับหน้ารวมแบบฟอร์มขอใช้บริการ */}
        <div className="mt-10 flex items-center justify-end sm:mt-12">
          <Link
            href="/service-forms"
            className="group inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
          >
            <ArrowLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>กลับหน้ารวมแบบฟอร์มขอใช้บริการ</span>
          </Link>
        </div>
      </div>

      {/* แบบฟอร์มขอใช้บริการอื่นจากงานเทคโนโลยีสารสนเทศ */}
      <ScrollReveal>
        <section
          aria-labelledby="related-service-forms-heading"
          className="mt-14 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12 dark:border-dark-border"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
            <h2
              id="related-service-forms-heading"
              className="text-lg font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100"
            >
              แบบฟอร์มขอใช้บริการอื่นจากงานเทคโนโลยีสารสนเทศ
            </h2>
            <Link
              href="/service-forms"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-3.5 sm:text-[13px] dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8">
            {relatedForms.map((item) => {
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
                      href={`/service-forms/${item.id}`}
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
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 sm:gap-2 sm:text-xs dark:text-slate-400">
                        <span className={SERVICE_FORM_ICON_COLORS[item.icon]}>
                          <ServiceFormIcon icon={item.icon} />
                        </span>
                        <span>Google Forms</span>
                      </div>
                      <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-2 sm:text-base dark:text-slate-100 dark:group-hover:text-medical-300">
                        <Link href={`/service-forms/${item.id}`}>
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:mt-1.5 dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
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

export default function ServiceFormDetailPage({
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
              href="/service-forms"
              className="shrink-0 hover:text-navy-900 dark:hover:text-white"
            >
              แบบฟอร์มขอใช้บริการ
              <span className="hidden sm:inline">ระบบสารสนเทศ</span>
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-44 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
              }
            >
              <ServiceFormBreadcrumbTitle params={params} />
            </Suspense>
          </nav>
      </div>

      <Suspense fallback={<ServiceFormDetailSkeleton />}>
        <ServiceFormDetailContent params={params} />
      </Suspense>
    </div>
  );
}
