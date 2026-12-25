import Image from "next/image";
import Link from "next/link";
import type {
  ServiceFormIconKey,
  ServiceRequestForm,
} from "@/data/service-forms";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import {
  ArrowRightIcon,
  CloudIcon,
  ExternalLinkIcon,
  LayoutGridIcon,
  MailIcon,
  ServerIcon,
  WifiIcon,
} from "@/components/ui/Icons";

export function ServiceFormIcon({
  icon,
  className = "h-4 w-4",
}: {
  icon: ServiceFormIconKey;
  className?: string;
}) {
  switch (icon) {
    case "mail":
      return <MailIcon className={className} />;
    case "workspace":
      return <LayoutGridIcon className={className} />;
    case "wifi":
      return <WifiIcon className={className} />;
    case "nas":
      return <ServerIcon className={className} />;
    case "cloud":
      return <CloudIcon className={className} />;
  }
}

export const SERVICE_FORM_ICON_COLORS: Record<ServiceFormIconKey, string> = {
  mail: "text-light-sea-green-300 dark:text-light-sea-green-500",
  workspace: "text-amber-glow-300 dark:text-amber-glow-500",
  wifi: "text-light-sea-green-400 dark:text-frozen-water-400",
  nas: "text-honey-bronze-300 dark:text-honey-bronze-500",
  cloud: "text-frozen-water-200 dark:text-frozen-water-500",
};

interface ServiceFormsBoardProps {
  items: readonly ServiceRequestForm[];
  /** รูปแบบการจัดวาง: ตารางคอลัมน์ (grid) หรือแถบสไลเดอร์เลื่อนซ้าย-ขวา (slider) */
  layout?: "grid" | "slider";
}

export function ServiceFormsBoard({
  items,
  layout = "grid",
}: ServiceFormsBoardProps) {
  if (items.length === 0) {
    return (
      <p className="border-y border-slate-200 py-14 text-center text-sm text-slate-500 dark:border-dark-border dark:text-slate-400">
        ยังไม่มีแบบฟอร์มขอใช้บริการในขณะนี้
      </p>
    );
  }

  const renderCard = (
    form: ServiceRequestForm,
    index: number,
    isSlider: boolean
  ) => {
    const isCoverSvg = form.coverImage
      ? form.coverImage.toLowerCase().endsWith(".svg")
      : false;
    const detailHref = `/service-forms/${form.id}`;

    return (
      <article
        key={form.id}
        className={`group flex flex-col justify-between ${
          isSlider ? "h-full" : ""
        } ${
          form.coverImage
            ? `border-b border-slate-200 dark:border-dark-border ${
                isSlider ? "pb-5 sm:pb-8" : "pb-8"
              }`
            : `border-y border-slate-200 dark:border-dark-border ${
                isSlider ? "py-4 sm:py-6" : "py-6"
              }`
        }`}
      >
        <div>
          {/* ภาพประกอบสี่เหลี่ยมจัตุรัส 1:1 (ใช้ลิงก์เพื่อให้ลากเมาส์ปัดสไลเดอร์ได้ลื่น) */}
          {form.coverImage && (
            <a
              href={form.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`เปิดแบบฟอร์มขอใช้บริการ ${form.title} (เปิดในแท็บใหม่)`}
              className={`group/media relative block aspect-square w-full overflow-hidden bg-slate-50 dark:bg-dark-surface ${
                isSlider ? "mb-3 sm:mb-5" : "mb-5"
              }`}
            >
              <Image
                src={form.coverImage}
                alt={form.title}
                fill
                sizes={
                  isSlider
                    ? "(max-width: 1024px) 50vw, 33vw"
                    : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                }
                unoptimized={isCoverSvg}
                className="object-contain transition-all duration-300 ease-out group-hover/media:scale-[1.03] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.03] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.03] group-active/media:blur-[3px]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100 group-focus-visible/media:opacity-100 group-active/media:opacity-100"
              >
                <ExternalLinkIcon className="h-5 w-5 translate-y-1.5 transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:h-6 sm:w-6" />
                <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-[11px] font-semibold tracking-wide transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:text-xs">
                  กรอกแบบฟอร์ม
                </span>
              </span>
            </a>
          )}

          {/* ลำดับและไอคอนไร้กรอบ */}
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-xs font-bold text-amber-glow-300 sm:text-sm dark:text-amber-glow-500">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={SERVICE_FORM_ICON_COLORS[form.icon]}>
              <ServiceFormIcon icon={form.icon} />
            </span>
            <span className="text-[11px] text-slate-500 sm:text-xs dark:text-slate-400">
              Google Forms
            </span>
          </div>

          {/* ชื่อบริการและคำอธิบาย */}
          <h3
            className={`line-clamp-2 font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 dark:text-slate-100 dark:group-hover:text-medical-300 ${
              isSlider
                ? "mt-2.5 text-sm sm:mt-4 sm:text-lg"
                : "mt-4 text-lg sm:text-xl"
            }`}
          >
            <Link href={detailHref}>{form.title}</Link>
          </h3>

          <p
            className={`leading-relaxed text-slate-600 dark:text-slate-300 ${
              isSlider
                ? "mt-1.5 line-clamp-2 text-xs sm:mt-2.5 sm:line-clamp-3 sm:text-sm"
                : "mt-3 line-clamp-3 text-sm"
            }`}
          >
            {form.description}
          </p>
        </div>

        {/* แถบลิงก์กรอกแบบฟอร์มและดูรายละเอียดด้านล่าง */}
        <div
          className={`flex flex-wrap items-center justify-between border-t border-slate-200/80 dark:border-dark-border ${
            isSlider
              ? "mt-4 gap-x-2 gap-y-1.5 pt-3 sm:mt-6 sm:gap-4 sm:pt-4"
              : "mt-6 gap-4 pt-4"
          }`}
        >
          <a
            href={form.formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center font-semibold text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline dark:text-slate-300 dark:hover:text-medical-300 ${
              isSlider
                ? "gap-1 text-[11px] sm:gap-1.5 sm:text-xs"
                : "gap-1.5 text-xs"
            }`}
          >
            <ExternalLinkIcon className="h-3.5 w-3.5" />
            <span>
              {isSlider ? (
                <>
                  กรอก<span className="hidden sm:inline">แบบฟอร์ม</span>
                </>
              ) : (
                "กรอกแบบฟอร์ม"
              )}
            </span>
          </a>

          <Link
            href={detailHref}
            className={`inline-flex items-center font-bold text-navy-900 transition-colors hover:text-medical-600 dark:text-slate-100 dark:hover:text-medical-300 ${
              isSlider
                ? "gap-1 text-[11px] sm:gap-1.5 sm:text-xs"
                : "gap-1.5 text-xs"
            }`}
          >
            <span>
              {isSlider ? (
                <>
                  ดู<span className="hidden sm:inline">รายละเอียด</span>
                </>
              ) : (
                "ดูรายละเอียด"
              )}
            </span>
            <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </article>
    );
  };

  if (layout === "slider") {
    return (
      <EditorialSlider ariaLabel="สไลเดอร์แบบฟอร์มขอใช้บริการระบบสารสนเทศ">
        {items.map((form, index) => renderCard(form, index, true))}
      </EditorialSlider>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      {items.map((form, index) => renderCard(form, index, false))}
    </div>
  );
}
