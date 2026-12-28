"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import { PureImageViewer } from "@/components/media/ImageLightbox";
import { DownloadIcon, ZoomInIcon } from "@/components/ui/Icons";

interface PrMediaDetailPosterProps {
  imageUrl: string;
  title: string;
}

export function PrMediaDetailPoster({
  imageUrl,
  title,
}: PrMediaDetailPosterProps) {
  const [viewerOpen, setViewerOpen] = useState(false);
  const isSvg = imageUrl.toLowerCase().endsWith(".svg");

  // ปิดตัวแสดงรูปภาพอัตโนมัติเมื่อซ่อนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setViewerOpen(false);
  }, []);

  return (
    <div className="mx-auto w-full max-w-lg lg:max-w-xl">
      <button
        type="button"
        onClick={() => setViewerOpen(true)}
        aria-label={`คลิกเพื่อขยายดูรูปภาพ ${title}`}
        className="group relative isolate block w-full cursor-zoom-in overflow-hidden rounded-lg bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-4 sm:rounded-xl dark:bg-dark-surface"
      >
        <Image
          src={imageUrl}
          alt={title}
          width={1200}
          height={1697}
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 512px, 576px"
          unoptimized={isSvg}
          className="mx-auto h-auto w-full rounded-lg object-contain transition-all duration-300 ease-out group-hover:scale-[1.01] group-hover:blur-[2px] group-focus-visible:scale-[1.01] group-focus-visible:blur-[2px] sm:rounded-xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/40 px-4 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <ZoomInIcon className="h-6 w-6 translate-y-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0" />
          <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-xs font-semibold tracking-wide transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
            คลิกเพื่อดูภาพขนาดเต็ม
          </span>
        </span>
      </button>

      {/* แถบปุ่มคำสั่งใต้ภาพมุมโค้งมนพอดี */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-slate-200 py-3.5 dark:border-dark-border">
        <button
          type="button"
          onClick={() => setViewerOpen(true)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-medical-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-medical-700 sm:px-4.5 sm:py-2.5 sm:text-sm dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
        >
          <ZoomInIcon className="h-4 w-4" />
          <span>ดูภาพขนาดเต็ม</span>
        </button>

        <a
          href={imageUrl}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 sm:px-4.5 sm:py-2.5 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:text-medical-300"
        >
          <DownloadIcon className="h-4 w-4" />
          <span>ดาวน์โหลดรูปภาพ</span>
        </a>
      </div>

      <PureImageViewer
        image={viewerOpen ? { src: imageUrl, alt: title } : null}
        displayMode="poster"
        onClose={() => setViewerOpen(false)}
      />
    </div>
  );
}
