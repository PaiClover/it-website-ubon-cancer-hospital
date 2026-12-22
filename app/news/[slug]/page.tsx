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
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="space-y-6">
        <div className="h-4 w-48 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-10 w-4/5 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
        <div className="h-5 w-3/4 animate-pulse bg-slate-100 dark:bg-dark-elevated/70" />
        <div className="aspect-[21/8] w-full animate-pulse bg-slate-200 dark:bg-dark-elevated" />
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
    <span className="line-clamp-1 font-semibold text-medical-600 dark:text-medical-300">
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
    <article className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="animate-hero-in">
        {/* ส่วนหัวบทความสไตล์นิตยสาร */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-mono font-semibold uppercase tracking-[0.14em] text-medical-600 dark:text-medical-400">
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

          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl dark:text-slate-100">
            {article.title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-xl dark:text-slate-300">
            {article.excerpt}
          </p>
        </header>

        {/* ภาพปกบทความคมชัดแบบไร้กรอบ */}
        <div className="mt-8 sm:mt-10">
          <CoverArtwork
            src={article.coverImage}
            alt={article.title}
            badge={article.category}
            code={article.isUrgent ? "IMPORTANT NOTICE" : "IT NEWS"}
            theme={article.accentTheme}
            aspectClassName="aspect-[21/8]"
          />
        </div>

        {/* สรุปประเด็นสำคัญคั่นด้วยเส้นแนวนอนบาง */}
        <section className="mt-10 border-y border-slate-200 py-7 dark:border-dark-border">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
            Key Highlights — สรุปประเด็นสำคัญ
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-2">
            {article.previewHighlights.map((point, idx) => (
              <li
                key={point}
                className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-200"
              >
                <span className="font-mono text-xs font-bold text-medical-600 dark:text-medical-400">
                  0{idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* เนื้อหาข่าวแต่ละย่อหน้าพร้อมรูปภาพแทรกระหว่างย่อหน้า */}
        <div className="mt-10">
          <ContentRenderer blocks={article.content} />
        </div>

        {/* แกลเลอรีภาพประกอบเพิ่มเติมพร้อม Lightbox */}
        {article.gallery && article.gallery.length > 0 && (
          <ImageGallery
            images={article.gallery}
            title="แกลเลอรีภาพประกอบข่าว"
            subtitle="คลิกที่ภาพเพื่อขยายขนาดใหญ่"
          />
        )}

        {/* ลิงก์กลับหน้ารวมข่าวสาร */}
        <div className="mt-12 flex items-center justify-end border-t border-slate-200 pt-6 dark:border-dark-border">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 border-b border-medical-600 pb-0.5 text-sm font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>กลับหน้ารวมข่าวสาร</span>
          </Link>
        </div>
      </div>

      {/* ข่าวสารอื่นที่น่าสนใจ */}
      <ScrollReveal>
        <section
          aria-labelledby="related-news-heading"
          className="mt-16 border-t border-slate-200 pt-12 dark:border-dark-border"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                Continue Reading
              </p>
              <h2
                id="related-news-heading"
                className="mt-1.5 text-2xl font-bold text-navy-900 dark:text-slate-100"
              >
                ข่าวสารอื่นจากงานเทคโนโลยีสารสนเทศ
              </h2>
            </div>
            <Link
              href="/news"
              className="group inline-flex items-center gap-1.5 border-b border-navy-900 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-300 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-slate-200 pt-8 sm:grid-cols-3 dark:border-dark-border">
            {relatedNews.map((item) => (
              <article
                key={item.slug}
                className="group flex flex-col border-b border-slate-200/80 pb-6 dark:border-dark-border"
              >
                <Link href={`/news/${item.slug}`} className="group/cover block">
                  <CoverArtwork
                    src={item.coverImage}
                    alt={item.title}
                    badge={item.category}
                    code={item.isUrgent ? "ALERT" : undefined}
                    theme={item.accentTheme}
                    hoverLabel="อ่านรายละเอียด"
                  />
                </Link>

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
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
                  <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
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
              href="/news"
              className="hover:text-navy-900 dark:hover:text-white"
            >
              ข่าวสาร
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
            <Suspense
              fallback={
                <span className="inline-block h-3.5 w-44 animate-pulse bg-slate-200 dark:bg-dark-elevated" />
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
