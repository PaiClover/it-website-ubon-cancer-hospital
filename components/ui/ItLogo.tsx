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
  sm: { box: "h-8 w-8", px: 32, title: "text-sm", subtitle: "text-[11px]" },
  md: { box: "h-10 w-10", px: 40, title: "text-base", subtitle: "text-xs" },
  lg: { box: "h-12 w-12", px: 48, title: "text-lg", subtitle: "text-xs" },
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
    compactOnMobile && size === "md" ? "h-8 w-8 sm:h-10 sm:w-10" : dims.box;
  const gapClass = compactOnMobile ? "gap-2.5 sm:gap-3" : "gap-3";
  const titleClass =
    compactOnMobile && size === "md"
      ? "text-[13px] sm:text-base"
      : dims.title;
  const subtitleClass =
    compactOnMobile && size === "md"
      ? "text-[10px] sm:text-xs"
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
            className={`truncate ${subtitleClass} font-normal ${
              inverted
                ? "text-medical-300/90"
                : "text-slate-500 dark:text-medical-300/90"
            }`}
          >
            {hospitalName}
          </span>
        </div>
      )}
    </div>
  );
}
