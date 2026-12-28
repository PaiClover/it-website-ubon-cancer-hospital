import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";

interface ItLogoProps {
  /** ขนาดของโลโก้ */
  size?: "sm" | "md" | "lg";
  /** แสดงข้อความชื่อหน่วยงานข้างโลโก้ */
  showText?: boolean;
  /** ใช้บนพื้นหลังสีเข้ม */
  inverted?: boolean;
  /** โหลดภาพแบบ priority สำหรับโลโก้ส่วนบนของหน้า */
  priority?: boolean;
  /** ย่อขนาดโลโก้และตัวอักษรเล็กน้อยบนมือถือจอเล็ก (< sm) เพื่อไม่ให้เบียดปุ่มบน Navbar */
  compactOnMobile?: boolean;
}

const SIZE_MAP = {
  sm: {
    box: "h-9 w-9",
    px: 36,
    gap: "gap-2.5",
    title: "text-sm",
    subtitle: "text-[11px] font-medium",
  },
  md: {
    box: "h-11 w-11",
    px: 44,
    gap: "gap-3",
    title: "text-base",
    subtitle: "text-xs font-semibold",
  },
  lg: {
    box: "h-14 w-14 sm:h-16 sm:w-16",
    px: 64,
    gap: "gap-3.5 sm:gap-4",
    title: "text-lg sm:text-xl",
    subtitle: "mt-0.5 text-[13px] font-medium sm:text-sm",
  },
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
  const gapClass = compactOnMobile ? "gap-2.5 sm:gap-3" : dims.gap;
  const titleClass =
    compactOnMobile && size === "md"
      ? "text-[13px] sm:text-base"
      : dims.title;
  const subtitleClass =
    compactOnMobile && size === "md"
      ? "text-[11px] font-semibold sm:text-xs"
      : dims.subtitle;

  return (
    <div
      className={`inline-flex max-w-full min-w-0 items-center ${gapClass} select-none`}
    >
      <div className={`relative ${boxClass} shrink-0`}>
        <Image
          src={logo.src}
          alt={logo.alt}
          width={dims.px}
          height={dims.px}
          priority={priority}
          unoptimized
          className="h-full w-full object-contain"
        />
      </div>

      {showText && (
        <div className="flex min-w-0 flex-col leading-tight">
          <span
            className={`truncate ${titleClass} font-bold tracking-tight ${
              inverted
                ? "text-white"
                : "text-navy-900 dark:text-slate-100"
            }`}
          >
            {shortName}
          </span>
          <span
            className={`truncate ${subtitleClass} ${
              inverted
                ? "text-white/95"
                : "text-slate-700 dark:text-medical-300"
            }`}
          >
            {hospitalName}
          </span>
        </div>
      )}
    </div>
  );
}
