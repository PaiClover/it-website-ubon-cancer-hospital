import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllNews, getNewsBySlug } from "@/data/news";
import { CoverArtwork } from "@/components/ui/CoverArtwork";
import { ContentRenderer } from "@/components/media/ContentRenderer";
import { ImageGallery } from "@/components/media/ImageGallery";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  ClockIcon,
  TagIcon,
} from "@/components/ui/Icons";

export function generateStaticParams() {
  return getAllNews().map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    return { title: "ไม่พบข่าวสาร" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
    },
  };
}

function NewsDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-dark-border dark:bg-dark-surface">
        <div className="aspect-[21/9] w-full animate-pulse bg-navy-900/15 dark:bg-dark-elevated" />
        <div className="space-y-4 p-6 sm:p-8 lg:p-10">
          <div className="flex gap-3">
            <div className="h-6 w-28 animate-pulse rounded-full bg-slate-200 dark:bg-dark-elevated" />
            <div className="h-6 w-32 animate-pulse rounded-full bg-slate-100 dark:bg-dark-elevated/70" />
          </div>
          <div className="h-8 w-4/5 animate-pulse rounded-lg bg-slate-200 dark:bg-dark-elevated" />
          <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-dark-elevated/70" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-dark-elevated/70" />
          <div className="mt-6 h-32 animate-pulse rounded-xl bg-medical-50/70 dark:bg-medical-600/15" />
          <div className="space-y-3 pt-2">
            <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-dark-elevated/70" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-dark-elevated/70" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-100 dark:bg-dark-elevated/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

async function NewsBreadcrumbTitle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) return null;

  return (
    <span className="line-clamp-1 font-medium text-medical-700 dark:text-medical-400">
      {article.title}
    </span>
  );
}

async function NewsDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedNews = getAllNews()
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3);

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="animate-hero-in overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-dark-border dark:bg-dark-surface">
        <CoverArtwork
          src={article.coverImage}
          alt={article.title}
          badge={article.category}
          code={article.isUrgent ? "IMPORTANT NOTICE" : "IT NEWS"}
          theme={article.accentTheme}
          aspectClassName="aspect-[21/9]"
        />

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="rounded-full bg-navy-50 px-3 py-1 font-semibold text-navy-900 dark:bg-dark-elevated dark:text-slate-100">
              {article.category}
            </span>
            {article.isUrgent && (
              <span className="rounded-full bg-amber-50 px-2.5 py-1 font-semibold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/35">
                แจ้งเตือนสำคัญ
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <CalendarIcon className="h-3.5 w-3.5 text-medical-600 dark:text-medical-400" />
              <time dateTime={article.publishedAt}>
                {article.publishedAtLabel}
              </time>
            </span>
            <span className="inline-flex items-center gap-1">
              <ClockIcon className="h-3.5 w-3.5 text-slate-400" />
              <span>ใช้เวลาอ่าน {article.readTime}</span>
            </span>
            <span>เผยแพร่โดย {article.author}</span>
          </div>

          <h1 className="mt-5 text-2xl font-bold leading-snug tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100">
            {article.title}
          </h1>

          <p className="mt-4 text-base font-medium leading-relaxed text-slate-700 dark:text-slate-200">
            {article.excerpt}
          </p>

          <div className="mt-6 rounded-xl border border-medical-200 bg-medical-50/60 p-5 dark:border-medical-500/30 dark:bg-medical-600/12">
            <h2 className="text-sm font-bold text-navy-900 dark:text-medical-300">
              สรุปประเด็นสำคัญ
            </h2>
            <ul className="mt-3 space-y-2.5">
              {article.previewHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                >
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-medical-600 dark:text-medical-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* เนื้อหาข่าวแต่ละย่อหน้าพร้อมรองรับรูปภาพแทรกระหว่างย่อหน้า */}
          <div className="mt-8">
            <ContentRenderer blocks={article.content} />
          </div>

          {/* แกลเลอรีภาพประกอบเพิ่มเติมพร้อม Lightbox */}
          {article.gallery && article.gallery.length > 0 && (
            <ImageGallery
              images={article.gallery}
              title="แกลเลอรีภาพประกอบข่าว"
              subtitle="คลิกที่ภาพเพื่อขยายดูขนาดใหญ่และเลื่อนดูภาพทั้งหมด"
            />
          )}

          <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-dark-border">
            <div className="flex flex-wrap items-center gap-1.5">
              <TagIcon className="mr-1 h-4 w-4 text-slate-400" />
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-600 dark:bg-dark-elevated dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-medical-700 hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              กลับหน้ารวมข่าวสาร
            </Link>
          </div>
        </div>
      </div>

      {/* ข่าวสารอื่นที่น่าสนใจ */}
      <ScrollReveal>
        <section aria-labelledby="related-news-heading" className="mt-12">
          <div className="flex items-center justify-between">
            <h2
              id="related-news-heading"
              className="text-lg font-bold text-navy-900 dark:text-slate-100"
            >
              ข่าวสารอื่นจากงานเทคโนโลยีสารสนเทศ
            </h2>
            <Link
              href="/news"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-medical-700 hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
            >
              ดูทั้งหมด
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedNews.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="card-lift group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50"
              >
                <div>
                  <span className="text-[11px] font-semibold text-medical-700 dark:text-medical-400">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-navy-900 group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  {item.publishedAtLabel}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </ScrollReveal>
    </article>
  );
}

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex flex-col">
      <div className="border-b border-slate-200 bg-white dark:border-dark-border dark:bg-dark-surface">
        <div className="mx-auto max-w-4xl px-4 py-3.5 sm:px-6 lg:px-8">
          <nav
            aria-label="ตำแหน่งหน้าปัจจุบัน"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
          >
            <Link href="/" className="hover:text-navy-900 dark:hover:text-white">
              หน้าแรก
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <Link href="/news" className="hover:text-navy-900 dark:hover:text-white">
              ข่าวสาร
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-44 animate-pulse rounded bg-slate-200 dark:bg-dark-elevated" />
              }
            >
              <NewsBreadcrumbTitle params={params} />
            </Suspense>
          </nav>
        </div>
      </div>

      <Suspense fallback={<NewsDetailSkeleton />}>
        <NewsDetailContent params={params} />
      </Suspense>
    </div>
  );
}
