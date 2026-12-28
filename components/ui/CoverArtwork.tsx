import Image from "next/image";
import { ArrowRightIcon } from "@/components/ui/Icons";

export type CoverTheme = "navy" | "teal" | "cyan" | "slate";

interface CoverArtworkProps {
  /** หากมีไฟล์รูปจริงใน public/images/ ให้ส่งพาธมาที่ prop นี้ */
  src?: string;
  alt: string;
  badge: string;
  code?: string;
  theme?: CoverTheme;
  aspectClassName?: string;
  sizes?: string;
  /** ข้อความแสดงกลางภาพพร้อมเบลอพื้นหลังเมื่อชี้เมาส์หรือกดบนภาพปกที่คลิกได้ */
  hoverLabel?: string;
}

const THEME_STYLES: Record<
  CoverTheme,
  {
    bg: string;
    accentText: string;
    lineStroke: string;
  }
> = {
  navy: {
    bg: "bg-light-sea-green-200",
    accentText: "text-frozen-water-500",
    lineStroke: "rgba(203, 243, 240, 0.24)",
  },
  teal: {
    bg: "bg-light-sea-green-300",
    accentText: "text-honey-bronze-500",
    lineStroke: "rgba(255, 191, 105, 0.24)",
  },
  cyan: {
    bg: "bg-amber-glow-300",
    accentText: "text-amber-glow-900",
    lineStroke: "rgba(255, 236, 209, 0.26)",
  },
  slate: {
    bg: "bg-light-sea-green-100",
    accentText: "text-light-sea-green-600",
    lineStroke: "rgba(46, 196, 182, 0.24)",
  },
};

function CoverHoverOverlay({ label }: { label: string }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/cover:opacity-100 group-focus-visible/cover:opacity-100 group-active/cover:opacity-100"
    >
      <span className="inline-flex translate-y-1.5 items-center gap-1.5 border-b border-white/75 pb-0.5 text-[11px] font-semibold tracking-wide transition-transform duration-300 ease-out group-hover/cover:translate-y-0 group-focus-visible/cover:translate-y-0 group-active/cover:translate-y-0 sm:text-xs">
        <span>{label}</span>
        <ArrowRightIcon className="h-3.5 w-3.5" />
      </span>
    </span>
  );
}

export function CoverArtwork({
  src,
  alt,
  badge,
  code,
  theme = "navy",
  aspectClassName = "aspect-[16/9]",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  hoverLabel,
}: CoverArtworkProps) {
  const interactiveBlurClass = hoverLabel
    ? "transition-all duration-300 ease-out group-hover/cover:scale-[1.04] group-hover/cover:blur-[3px] group-focus-visible/cover:scale-[1.04] group-focus-visible/cover:blur-[3px] group-active/cover:scale-[1.04] group-active/cover:blur-[3px]"
    : "transition-transform duration-500 ease-out group-hover:scale-[1.03]";

  if (src) {
    return (
      <div
        className={`relative isolate w-full overflow-hidden rounded-lg bg-navy-900 sm:rounded-xl ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          unoptimized={src.toLowerCase().endsWith(".svg")}
          className={`object-cover ${interactiveBlurClass}`}
        />
        {hoverLabel && <CoverHoverOverlay label={hoverLabel} />}
      </div>
    );
  }

  const style = THEME_STYLES[theme];

  return (
    <div
      className={`relative isolate w-full overflow-hidden rounded-lg sm:rounded-xl ${style.bg} ${aspectClassName}`}
      role="img"
      aria-label={alt}
    >
      <div className={`relative h-full w-full ${interactiveBlurClass}`}>
        {/* ลายเส้นบางสไตล์กราฟิกนิตยสาร (Inline SVG ไม่ใช้กรอบกล่อง) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 400 225"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M0 165 H115 L150 130 H255 L290 95 H400"
            stroke={style.lineStroke}
            strokeWidth="1.2"
          />
          <path
            d="M0 72 H85 L120 106 H215 L245 76 H400"
            stroke={style.lineStroke}
            strokeWidth="1"
            strokeDasharray="4 4"
            className="circuit-dash-flow"
          />
          <circle cx="150" cy="130" r="3" fill="#CBF3F0" fillOpacity="0.7" />
          <circle cx="290" cy="95" r="3" fill="#FF9F1C" fillOpacity="0.85" />
        </svg>

        {/* ตัวอักษรกำกับมุมภาพสไตล์เพลตนิตยสาร */}
        <div className="relative flex h-full flex-col justify-between p-3 sm:p-5">
          <div className="flex items-baseline justify-between gap-2 border-b border-white/15 pb-1.5 sm:pb-2.5">
            <span
              className={`truncate text-[9px] font-semibold uppercase tracking-[0.12em] sm:text-[11px] sm:tracking-[0.14em] ${style.accentText}`}
            >
              {badge}
            </span>
            {code && (
              <span className="shrink-0 text-[9px] tracking-wider text-white/90 sm:text-[11px]">
                {code}
              </span>
            )}
          </div>

          <div className="flex items-end justify-between">
            <span className="truncate text-[8px] uppercase tracking-[0.14em] text-white/80 sm:text-[10px] sm:tracking-[0.2em]">
              IT · UBON RATCHATHANI CANCER HOSPITAL
            </span>
          </div>
        </div>
      </div>

      {hoverLabel && <CoverHoverOverlay label={hoverLabel} />}
    </div>
  );
}
