"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import { PureImageViewer } from "@/components/media/ImageLightbox";
import { ExternalLinkIcon, ZoomInIcon } from "@/components/ui/Icons";

interface LineQrContactProps {
  label: string;
  qrImage: string;
  qrAlt: string;
  linkLabel: string;
  url: string;
  className?: string;
}

/**
 * ช่องทางการติดต่อผ่าน LINE ทางการ
 * แสดงรูปภาพ QR Code เต็มสัดส่วน (คลิกเปิดดูขนาดเต็มได้) พร้อมลิงก์ติดต่อเจ้าหน้าที่ผ่าน LINE
 */
export function LineQrContact({
  label,
  qrImage,
  qrAlt,
  linkLabel,
  url,
  className = "",
}: LineQrContactProps) {
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  // ปิดตัวแสดงรูปภาพอัตโนมัติเมื่อเปลี่ยนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setIsViewerOpen(false);
  }, []);

  return (
    <div
      className={`flex flex-col items-center text-center sm:items-start sm:text-left ${className}`}
    >
      <p className="text-xs font-medium text-slate-500 sm:text-[13px] dark:text-slate-400">
        {label}
      </p>

      {/* รูปภาพคิวอาร์โค้ดขนาดเต็มไม่ครอป รองรับคลิกขยายเต็มจอ */}
      <button
        type="button"
        onClick={() => setIsViewerOpen(true)}
        aria-label={`คลิกเพื่อดูรูปภาพ ${qrAlt}`}
        className="group/media relative isolate mt-3 block w-full max-w-[240px] cursor-zoom-in overflow-hidden rounded-lg bg-white text-left sm:max-w-[220px] sm:rounded-xl"
      >
        <Image
          src={qrImage}
          alt={qrAlt}
          width={600}
          height={600}
          sizes="(max-width: 640px) 240px, 220px"
          unoptimized
          className="block h-auto w-full rounded-lg object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.03] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.03] group-active/media:blur-[3px] sm:rounded-xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100 group-focus-visible/media:opacity-100 group-active/media:opacity-100"
        >
          <ZoomInIcon className="h-6 w-6 translate-y-1.5 transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0" />
          <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-xs font-semibold tracking-wide transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0">
            คลิกเพื่อดูรูปภาพ
          </span>
        </span>
      </button>

      {/* ลิงก์เปิดไปยังหน้า LINE ทางการ */}
      <div className="mt-3.5">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border-b-2 border-medical-600 pb-0.5 text-sm font-semibold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
        >
          <span>{linkLabel}</span>
          <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>

      <PureImageViewer
        image={
          isViewerOpen
            ? {
                src: qrImage,
                alt: qrAlt,
                title: label,
              }
            : null
        }
        displayMode="qr"
        onClose={() => setIsViewerOpen(false)}
      />
    </div>
  );
}
