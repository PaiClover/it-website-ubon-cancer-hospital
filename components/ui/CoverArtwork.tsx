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
    badgeBg: string;
    lineStroke: string;
  }
> = {
  navy: {
    bg: "bg-dark-coffee-500",
    badgeBg: "border-camel-500/45 bg-camel-500/20 text-light-apricot-500",
    lineStroke: "rgba(255, 230, 167, 0.22)",
  },
  teal: {
    bg: "bg-dark-wine-500",
    badgeBg: "border-light-apricot-500/35 bg-light-apricot-500/15 text-light-apricot-700",
    lineStroke: "rgba(255, 230, 167, 0.24)",
  },
  cyan: {
    bg: "bg-chocolate-brown-500",
    badgeBg: "border-light-apricot-500/40 bg-dark-coffee-300/30 text-light-apricot-600",
    lineStroke: "rgba(255, 230, 167, 0.26)",
  },
  slate: {
    bg: "bg-dark-coffee-300",
    badgeBg: "border-camel-600/35 bg-camel-500/15 text-camel-800",
    lineStroke: "rgba(214, 192, 155, 0.22)",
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
      <div className={`relative w-full overflow-hidden bg-navy-900 ${aspectClassName}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized={src.toLowerCase().endsWith(".svg")}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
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
      {/* ลายเส้นโครงข่ายไอทีน้ำหนักเบา (Inline SVG) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 225"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M0 170 H110 L145 135 H255 L290 100 H400"
          stroke={style.lineStroke}
          strokeWidth="1.5"
        />
        <path
          d="M0 72 H82 L116 106 H210 L238 78 H400"
          stroke={style.lineStroke}
          strokeWidth="1.2"
          strokeDasharray="4 4"
          className="circuit-dash-flow"
        />
        <circle cx="145" cy="135" r="4" fill="#FFE6A7" fillOpacity="0.7" />
        <circle cx="290" cy="100" r="4" fill="#BB9457" fillOpacity="0.8" />
        <circle cx="116" cy="106" r="3.5" fill="#F1EADE" fillOpacity="0.6" />
        <rect
          x="324"
          y="26"
          width="48"
          height="48"
          rx="12"
          stroke={style.lineStroke}
          strokeWidth="1.2"
        />
        <path
          d="M348 40 V60 M338 50 H358"
          stroke="#FFE6A7"
          strokeOpacity="0.65"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* ป้ายหมวดหมู่และรหัส */}
      <div className="relative flex h-full flex-col justify-between p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-xs ${style.badgeBg}`}
          >
            {badge}
          </span>
          {code && (
            <span className="font-mono text-[11px] font-semibold tracking-wider text-white/75">
              {code}
            </span>
          )}
        </div>

        <div className="flex items-end justify-between">
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/55">
            IT · UBON RATCHATHANI CANCER HOSPITAL
          </span>
        </div>
      </div>
    </div>
  );
}
