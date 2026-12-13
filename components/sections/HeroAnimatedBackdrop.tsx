interface HeroAnimatedBackdropProps {
  /** ลดความเข้มของลายเส้นลงเมื่อซ้อนทับบนภาพถ่ายจริง */
  subtle?: boolean;
}

/**
 * ภาพพื้นหลังแอนิเมชันเต็มหน้าจอสไตล์ดิจิทัลการแพทย์และโครงข่าย IT
 * พัฒนาด้วย Inline SVG + CSS GPU Keyframes (โหลดทันที 0ms ไม่เพิ่ม JavaScript)
 */
export function HeroAnimatedBackdrop({
  subtle = false,
}: HeroAnimatedBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
        subtle ? "opacity-45" : "opacity-100"
      }`}
    >
      {/* แสงออร่า Medical Teal & Cyber Cyan เคลื่อนไหวช้าๆ */}
      <div className="animate-ambient-slow absolute -right-28 -top-28 h-[28rem] w-[28rem] rounded-full bg-medical-500/20 blur-3xl" />
      <div className="animate-ambient-alt absolute -bottom-32 left-1/4 h-[26rem] w-[26rem] rounded-full bg-cyber-500/15 blur-3xl" />
      <div className="animate-ambient-slow absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-medical-600/12 blur-3xl" />

      {/* ฉากโครงข่ายดิจิทัลการแพทย์เต็มหน้าจอ (Vector SVG) */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="heroLineTeal" x1="0" y1="0" x2="1440" y2="820" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.05" />
            <stop offset="50%" stopColor="#2DD4BF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="heroLineCyan" x1="1440" y1="0" x2="0" y2="820" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#5EEAD4" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0.08" />
          </linearGradient>
          <linearGradient id="heroPulseGrad" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0" />
            <stop offset="28%" stopColor="#2DD4BF" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#5EEAD4" stopOpacity="0.55" />
            <stop offset="82%" stopColor="#38BDF8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="heroHubGlow" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#0EA5E9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#091B2D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* วงแหวนศูนย์กลางโครงข่ายดิจิทัลกึ่งกลางหน้าจอ (หมุนช้าๆ นุ่มนวล) */}
        <g transform="translate(720 385)">
          <circle r="290" fill="url(#heroHubGlow)" />
          <circle
            r="260"
            stroke="#5EEAD4"
            strokeOpacity="0.14"
            strokeWidth="1.2"
            strokeDasharray="6 10"
            className="hero-ring-spin"
          />
          <circle
            r="205"
            stroke="#38BDF8"
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeDasharray="24 14 4 14"
            className="hero-ring-spin-reverse"
          />
          <circle
            r="142"
            stroke="#2DD4BF"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          {/* สัญลักษณ์กากบาทการแพทย์ดิจิทัลบางๆ ตรงศูนย์กลาง */}
          <path
            d="M0 -34V34M-34 0H34"
            stroke="#5EEAD4"
            strokeOpacity="0.18"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* เส้นใยนำแสงโครงข่ายหลัก (ฐานคงที่) */}
        <g stroke="url(#heroLineTeal)" strokeWidth="1.2" opacity="0.55">
          <path d="M-40 180 H230 L310 260 H620 L710 190 H980 L1060 270" />
          <path d="M-40 520 H190 L270 440 H540 L630 530 H920 L1060 390" />
          <path d="M1480 150 H1220 L1140 230 H1060" />
          <path d="M1480 610 H1190 L1110 530 H880 L810 600 H460 L380 520" />
        </g>

        {/* แสงสัญญาณข้อมูลไหลตามเส้นใยนำแสง */}
        <path
          d="M-40 180 H230 L310 260 H620 L710 190 H980 L1060 270"
          stroke="#5EEAD4"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="hero-stream-line"
        />
        <path
          d="M-40 520 H190 L270 440 H540 L630 530 H920 L1060 390"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeLinecap="round"
          className="hero-stream-line-slow"
        />
        <path
          d="M1480 610 H1190 L1110 530 H880 L810 600 H460 L380 520"
          stroke="#2DD4BF"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="hero-stream-line"
        />

        {/* เส้นสัญญาณชีพดิจิทัลการแพทย์ (Digital Health Pulse Horizon) */}
        <path
          d="M0 688 H420 L446 688 L462 652 L480 718 L500 622 L520 704 L538 688 H890 L912 688 L926 664 L942 708 L958 648 L974 688 H1440"
          stroke="url(#heroPulseGrad)"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path
          d="M0 688 H420 L446 688 L462 652 L480 718 L500 622 L520 704 L538 688 H890 L912 688 L926 664 L942 708 L958 648 L974 688 H1440"
          stroke="#99F6E4"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="hero-stream-line"
        />

        {/* โหนดเชื่อมต่อโครงข่ายเรืองแสงเป็นจังหวะนุ่มนวล */}
        <g>
          <circle cx="230" cy="180" r="4" fill="#5EEAD4" className="hero-node-glow" />
          <circle cx="310" cy="260" r="5" fill="#2DD4BF" className="hero-node-glow" style={{ animationDelay: "0.9s" }} />
          <circle cx="620" cy="260" r="4.5" fill="#38BDF8" className="hero-node-glow" style={{ animationDelay: "1.6s" }} />
          <circle cx="710" cy="190" r="4" fill="#99F6E4" className="hero-node-glow" style={{ animationDelay: "2.3s" }} />
          <circle cx="270" cy="440" r="4.5" fill="#38BDF8" className="hero-node-glow" style={{ animationDelay: "0.5s" }} />
          <circle cx="630" cy="530" r="5" fill="#2DD4BF" className="hero-node-glow" style={{ animationDelay: "1.9s" }} />
          <circle cx="880" cy="530" r="4" fill="#5EEAD4" className="hero-node-glow" style={{ animationDelay: "2.8s" }} />
          <circle cx="1140" cy="230" r="4.5" fill="#38BDF8" className="hero-node-glow" style={{ animationDelay: "1.2s" }} />
        </g>

        {/* กรอบเรขาคณิตตกแต่งมุมซ้ายบน */}
        <g stroke="url(#heroLineCyan)" strokeWidth="1" opacity="0.55">
          <rect x="62" y="76" width="84" height="84" rx="16" />
          <rect x="78" y="92" width="52" height="52" rx="10" />
        </g>
      </svg>

      {/* เลเยอร์ไล่เฉดขอบล่างให้กลมกลืนก่อนเข้าสู่ส่วนถัดไป */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/70 to-transparent" />
    </div>
  );
}
