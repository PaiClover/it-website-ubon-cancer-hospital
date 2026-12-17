import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

interface ItLogoProps {
  /** ขนาดของกรอบโลโก้ */
  size?: "sm" | "md" | "lg";
  /** แสดงข้อความชื่อหน่วยงานข้างโลโก้ */
  showText?: boolean;
  /** ใช้บนพื้นหลังสีเข้ม เช่น Footer */
  inverted?: boolean;
  /** โหลดภาพแบบ priority สำหรับโลโก้ส่วนบนของหน้า */
  priority?: boolean;
  /** ย่อขนาดโลโก้และตัวอักษรเล็กน้อยบนมือถือจอเล็ก (< sm) เพื่อไม่ให้เบียดปุ่มบน Navbar */
  compactOnMobile?: boolean;
}

const SIZE_MAP = {
  sm: { box: "h-9 w-9", px: 36, title: "text-sm", subtitle: "text-[11px]" },
  md: { box: "h-11 w-11", px: 44, title: "text-base", subtitle: "text-xs" },
  lg: { box: "h-14 w-14", px: 56, title: "text-lg", subtitle: "text-xs" },
} as const;

export function ItLogo({
  size = "md",
  showText = true,
  inverted = false,
  priority = false,
  compactOnMobile = false,
}: ItLogoProps) {
  const { logo, shortName, hospitalName } = SITE_CONFIG;
  const dims = SIZE_MAP[size];
  const boxClass =
    compactOnMobile && size === "md" ? "h-9 w-9 sm:h-11 sm:w-11" : dims.box;
  const gapClass = compactOnMobile ? "gap-2 sm:gap-3" : "gap-3";
  const titleClass =
    compactOnMobile && size === "md"
      ? "text-[13px] sm:text-base"
      : dims.title;
  const subtitleClass =
    compactOnMobile && size === "md"
      ? "text-[10px] sm:text-xs"
      : dims.subtitle;

  return (
    <div className={`inline-flex max-w-full min-w-0 items-center ${gapClass} select-none`}>
      <div
        className={`relative ${boxClass} shrink-0 overflow-hidden rounded-xl ring-1 transition-transform duration-200 group-hover:scale-[1.03] ${
          inverted
            ? "bg-white/10 ring-white/20"
            : "bg-slate-100 ring-slate-200/90 shadow-xs dark:bg-white/10 dark:ring-white/20"
        }`}
      >
        <Image
          src={logo.src}
          alt={logo.alt}
          width={dims.px}
          height={dims.px}
          priority={priority}
          className="h-full w-full object-contain"
        />
      </div>

      {showText && (
        <div className="flex min-w-0 flex-col leading-tight">
          <span
            className={`truncate ${titleClass} font-semibold tracking-tight ${
              inverted
                ? "text-white"
                : "text-navy-900 dark:text-slate-100"
            }`}
          >
            {shortName}
          </span>
          <span
            className={`truncate ${subtitleClass} font-normal ${
              inverted
                ? "text-medical-300/90"
                : "text-slate-600 dark:text-medical-300/90"
            }`}
          >
            {hospitalName}
          </span>
        </div>
      )}
    </div>
  );
}
