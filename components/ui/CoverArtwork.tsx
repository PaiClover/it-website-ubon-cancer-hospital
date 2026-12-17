import Image from "next/image";

export type CoverTheme = "navy" | "teal" | "cyan" | "slate";

interface CoverArtworkProps {
  /** หากมีไฟล์รูปจริงใน public/images/ ให้ส่งพาธมาที่ prop นี้ */
  src?: string;
  alt: string;
  badge: string;
  code?: string;
  theme?: CoverTheme;
  aspectClassName?: string;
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

export function CoverArtwork({
  src,
  alt,
  badge,
  code,
  theme = "navy",
  aspectClassName = "aspect-[16/9]",
}: CoverArtworkProps) {
  if (src) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-navy-900 ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized={src.toLowerCase().endsWith(".svg")}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const style = THEME_STYLES[theme];

  return (
    <div
      className={`relative w-full overflow-hidden ${style.bg} ${aspectClassName}`}
      role="img"
      aria-label={alt}
    >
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
      <div className="relative flex h-full flex-col justify-between p-5">
        <div className="flex items-baseline justify-between gap-2 border-b border-white/15 pb-2.5">
          <span
            className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${style.accentText}`}
          >
            {badge}
          </span>
          {code && (
            <span className="font-mono text-[11px] tracking-wider text-white/75">
              {code}
            </span>
          )}
        </div>

        <div className="flex items-end justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
            IT · UBON RATCHATHANI CANCER HOSPITAL
          </span>
        </div>
      </div>
    </div>
  );
}
