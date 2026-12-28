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
  ChevronRightIcon,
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
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      <div className="space-y-6">
        <div className="h-4 w-48 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-10 w-4/5 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-5 w-3/4 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
        <div className="aspect-[16/9] w-full animate-pulse rounded-lg bg-slate-200 sm:rounded-xl dark:bg-dark-elevated" />
        <div className="space-y-3 pt-4">
          <div className="h-4 w-full animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
          <div className="h-4 w-full animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
          <div className="h-4 w-2/3 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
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
    <span className="min-w-0 truncate font-semibold text-medical-600 dark:text-medical-300">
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
    <article className="mx-auto w-full max-w-7xl px-4 pb-12 pt-5 sm:px-6 sm:pb-16 sm:pt-7 lg:px-8 lg:pb-20 lg:pt-8">
      <div className="animate-hero-in">
        {/* ส่วนหัวบทความสไตล์นิตยสาร */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 sm:gap-x-3 sm:text-sm dark:text-slate-400">
            <span className="font-semibold text-medical-600 dark:text-medical-400">
              {article.category}
            </span>
            {article.isUrgent && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-amber-glow-300 dark:text-amber-glow-500">
                  แจ้งเตือนสำคัญ
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>
              {article.publishedAtLabel}
            </time>
            <span aria-hidden="true">·</span>
            <span>โดย {article.author}</span>
          </div>

          <h1 className="mt-3 text-balance text-2xl font-bold leading-[1.32] tracking-tight text-navy-900 sm:mt-4 sm:text-4xl sm:leading-[1.26] lg:text-5xl lg:leading-[1.24] dark:text-slate-100">
            {article.title}
          </h1>

          <p className="mt-4 text-pretty text-sm leading-relaxed text-slate-600 sm:mt-5 sm:text-base lg:text-lg dark:text-slate-300">
            {article.excerpt}
          </p>
        </header>

        {/* ภาพปกบทความคมชัดแบบไร้กรอบ */}
        <div className="mt-6 sm:mt-10">
          <CoverArtwork
            src={article.coverImage}
            alt={article.title}
            badge={article.category}
            code={article.isUrgent ? "IMPORTANT NOTICE" : "IT NEWS"}
            theme={article.accentTheme}
            aspectClassName="aspect-[16/9]"
            sizes="(max-width: 1280px) 100vw, 1216px"
          />
        </div>

        {/* สรุปประเด็นสำคัญคั่นด้วยเส้นแนวนอนบาง */}
        <section className="mt-8 border-y border-slate-200 py-6 sm:mt-10 sm:py-7 dark:border-dark-border">
          <h2 className="text-sm font-bold text-medical-600 sm:text-base dark:text-medical-400">
            สรุปประเด็นสำคัญ
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-2">
            {article.previewHighlights.map((point, idx) => (
              <li
                key={point}
                className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200"
              >
                <span className="text-xs font-bold text-medical-600 dark:text-medical-400">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* เนื้อหาข่าวแต่ละย่อหน้าพร้อมรูปภาพแทรกระหว่างย่อหน้า */}
        <div className="mt-8 sm:mt-10">
          <ContentRenderer blocks={article.content} />
        </div>

        {/* ภาพประกอบเพิ่มเติมพร้อมตัวแสดงภาพขนาดเต็ม */}
        {article.gallery && article.gallery.length > 0 && (
          <ImageGallery images={article.gallery} title="ภาพประกอบ" />
        )}

        {/* ลิงก์กลับหน้ารวมข่าวสาร */}
        <div className="mt-10 flex items-center justify-end sm:mt-12">
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
          >
            <ArrowLeftIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>กลับหน้ารวมข่าวสาร</span>
          </Link>
        </div>
      </div>

      {/* ข่าวสารอื่นที่น่าสนใจ */}
      <ScrollReveal>
        <section
          aria-labelledby="related-news-heading"
          className="mt-14 border-t border-slate-200 pt-10 sm:mt-16 sm:pt-12 dark:border-dark-border"
        >
          <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
            <h2
              id="related-news-heading"
              className="text-lg font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100"
            >
              ข่าวสารอื่นจากงานเทคโนโลยีสารสนเทศ
            </h2>
            <Link
              href="/news"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-3.5 sm:text-[13px] dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:mt-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3 lg:gap-x-8">
            {relatedNews.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col border-b border-slate-200/80 pb-5 sm:pb-6 dark:border-dark-border"
              >
                <Link href={`/news/${item.slug}`} className="group/cover block rounded-lg sm:rounded-xl">
                  <CoverArtwork
                    src={item.coverImage}
                    alt={item.title}
                    badge={item.category}
                    code={item.isUrgent ? "ALERT" : undefined}
                    theme={item.accentTheme}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    hoverLabel="อ่านรายละเอียด"
                  />
                </Link>

                <div className="mt-3.5 flex flex-1 flex-col justify-between sm:mt-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-medical-600 dark:text-medical-400">
                        {item.category}
                      </span>
                      {item.isUrgent && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-bold text-amber-glow-300 dark:text-amber-glow-500">
                            สำคัญ
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300">
                      <Link href={`/news/${item.slug}`}>{item.title}</Link>
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs text-slate-500 sm:mt-3 dark:text-slate-400">
                    <time dateTime={item.publishedAt}>
                      {item.publishedAtLabel}
                    </time>
                  </p>
                </div>
              </article>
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
              href="/news"
              className="shrink-0 hover:text-navy-900 dark:hover:text-white"
            >
              ข่าวสาร
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-44 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
              }
            >
              <NewsBreadcrumbTitle params={params} />
            </Suspense>
          </nav>
      </div>

      <Suspense fallback={<NewsDetailSkeleton />}>
        <NewsDetailContent params={params} />
      </Suspense>
    </div>
  );
}
