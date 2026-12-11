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
}: ItLogoProps) {
  const { logo, shortName, hospitalName } = SITE_CONFIG;
  const dims = SIZE_MAP[size];

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className={`relative ${dims.box} shrink-0 overflow-hidden rounded-xl ring-1 transition-transform duration-200 group-hover:scale-[1.03] ${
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
        <div className="flex flex-col leading-tight">
          <span
            className={`${dims.title} font-semibold tracking-tight ${
              inverted
                ? "text-white"
                : "text-navy-900 dark:text-slate-100"
            }`}
          >
            {shortName}
          </span>
          <span
            className={`${dims.subtitle} font-normal ${
              inverted
                ? "text-teal-200/90"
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
