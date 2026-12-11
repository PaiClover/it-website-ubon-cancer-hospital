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
    orbPrimary: string;
    orbSecondary: string;
    badgeBg: string;
    lineStroke: string;
  }
> = {
  navy: {
    bg: "from-navy-950 via-navy-900 to-navy-800",
    orbPrimary: "bg-medical-500/25",
    orbSecondary: "bg-cyber-500/20",
    badgeBg: "border-medical-500/40 bg-medical-600/25 text-medical-100",
    lineStroke: "rgba(94, 234, 212, 0.22)",
  },
  teal: {
    bg: "from-navy-900 via-[#0d4a5a] to-medical-700",
    orbPrimary: "bg-medical-200/25",
    orbSecondary: "bg-navy-950/35",
    badgeBg: "border-white/25 bg-white/15 text-white",
    lineStroke: "rgba(204, 251, 241, 0.24)",
  },
  cyan: {
    bg: "from-navy-950 via-[#0e3a5c] to-cyber-600",
    orbPrimary: "bg-cyber-500/30",
    orbSecondary: "bg-medical-500/20",
    badgeBg: "border-sky-300/35 bg-sky-400/20 text-sky-100",
    lineStroke: "rgba(186, 230, 253, 0.24)",
  },
  slate: {
    bg: "from-slate-900 via-navy-900 to-slate-800",
    orbPrimary: "bg-medical-500/20",
    orbSecondary: "bg-slate-400/15",
    badgeBg: "border-slate-300/25 bg-white/10 text-slate-100",
    lineStroke: "rgba(148, 163, 184, 0.22)",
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
      className={`relative w-full overflow-hidden bg-gradient-to-br ${style.bg} ${aspectClassName}`}
      role="img"
      aria-label={alt}
    >
      {/* แสงฟุ้งนุ่มตาแบบดิจิทัล */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl ${style.orbPrimary}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-10 -left-8 h-32 w-32 rounded-full blur-2xl ${style.orbSecondary}`}
      />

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
        <circle cx="145" cy="135" r="4" fill="#5EEAD4" fillOpacity="0.65" />
        <circle cx="290" cy="100" r="4" fill="#38BDF8" fillOpacity="0.7" />
        <circle cx="116" cy="106" r="3.5" fill="#CCFBF1" fillOpacity="0.55" />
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
          stroke="#5EEAD4"
          strokeOpacity="0.55"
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
