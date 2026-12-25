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
} from "@/components/sections/ServiceFormsBoard";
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
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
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
    <span className="line-clamp-1 font-semibold text-medical-600 dark:text-medical-300">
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
    <article className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="animate-hero-in">
        {/* ส่วนหัวแบบฟอร์มสไตล์นิตยสารพร้อมภาพประกอบ 1:1 */}
        <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          {form.coverImage && (
            <div className="relative h-24 w-24 shrink-0 overflow-hidden bg-slate-50 sm:h-28 sm:w-28 dark:bg-dark-surface">
              <Image
                src={form.coverImage}
                alt={form.title}
                fill
                sizes="112px"
                unoptimized={isCoverSvg}
                className="object-contain p-2.5"
                priority
              />
            </div>
          )}

          <div className="min-w-0 max-w-4xl flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              <span className={SERVICE_FORM_ICON_COLORS[form.icon]}>
                <ServiceFormIcon icon={form.icon} />
              </span>
              <span className="font-semibold text-medical-600 dark:text-medical-400">
                แบบฟอร์มขอใช้บริการ
              </span>
              <span aria-hidden="true">·</span>
              <span>Google Forms</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-4xl sm:leading-[1.26] lg:text-5xl lg:leading-[1.24] dark:text-slate-100">
              {form.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {form.description}
            </p>
          </div>
        </header>

        {/* แถบเปิดแบบฟอร์มออนไลน์และข้อมูลการประสานงาน (สไตล์เส้นคั่นบาง ไร้การ์ด ไร้กล่อง) */}
        <section className="mt-10 border-y border-slate-200 py-8 dark:border-dark-border">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-bold text-medical-600 sm:text-base dark:text-medical-400">
                ยื่นคำขอใช้บริการออนไลน์
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                คลิกเพื่อเข้าสู่แบบฟอร์ม Google Forms สำหรับกรอกรายละเอียดคำขอใช้บริการ
              </p>
            </div>

            <a
              href={form.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 self-start border-b-2 border-medical-600 pb-1 text-sm font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 sm:self-auto sm:text-base dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
            >
              <span>เปิดแบบฟอร์มกรอกข้อมูล</span>
              <ExternalLinkIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-200/80 pt-6 sm:grid-cols-2 dark:border-dark-border">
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
          <div className="mt-10 max-w-3xl space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200">
            {form.details.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        )}

        {/* ลิงก์กลับหน้ารวมแบบฟอร์มขอใช้บริการ */}
        <div className="mt-12 flex items-center justify-end border-t border-slate-200 pt-6 dark:border-dark-border">
          <Link
            href="/service-forms"
            className="inline-flex items-center gap-1.5 border-b border-medical-600 pb-0.5 text-sm font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>กลับหน้ารวมแบบฟอร์มขอใช้บริการ</span>
          </Link>
        </div>
      </div>

      {/* แบบฟอร์มขอใช้บริการอื่นจากงานเทคโนโลยีสารสนเทศ */}
      <ScrollReveal>
        <section
          aria-labelledby="related-service-forms-heading"
          className="mt-16 border-t border-slate-200 pt-12 dark:border-dark-border"
        >
          <div className="flex items-end justify-between gap-4">
            <h2
              id="related-service-forms-heading"
              className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100"
            >
              แบบฟอร์มขอใช้บริการอื่นจากงานเทคโนโลยีสารสนเทศ
            </h2>
            <Link
              href="/service-forms"
              className="group inline-flex items-center gap-1.5 border-b border-navy-900 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-300 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-slate-200 pt-8 sm:grid-cols-3 dark:border-dark-border">
            {relatedForms.map((item) => {
              const isItemSvg = item.coverImage
                ? item.coverImage.toLowerCase().endsWith(".svg")
                : false;

              return (
                <article
                  key={item.id}
                  className="group flex flex-col border-b border-slate-200/80 pb-6 dark:border-dark-border"
                >
                  {item.coverImage && (
                    <Link
                      href={`/service-forms/${item.id}`}
                      className="group/media relative block aspect-square w-full overflow-hidden bg-slate-50 dark:bg-dark-surface"
                    >
                      <Image
                        src={item.coverImage}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        unoptimized={isItemSvg}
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
                  )}

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className={SERVICE_FORM_ICON_COLORS[item.icon]}>
                          <ServiceFormIcon icon={item.icon} />
                        </span>
                        <span>Google Forms</span>
                      </div>
                      <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                        <Link href={`/service-forms/${item.id}`}>
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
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
              href="/service-forms"
              className="hover:text-navy-900 dark:hover:text-white"
            >
              แบบฟอร์มขอใช้บริการระบบสารสนเทศ
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-44 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
              }
            >
              <ServiceFormBreadcrumbTitle params={params} />
            </Suspense>
          </nav>
        </div>
      </div>

      <Suspense fallback={<ServiceFormDetailSkeleton />}>
        <ServiceFormDetailContent params={params} />
      </Suspense>
    </div>
  );
}
