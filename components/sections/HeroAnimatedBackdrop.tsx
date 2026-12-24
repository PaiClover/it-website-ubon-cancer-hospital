interface HeroAnimatedBackdropProps {
  /** ปรับระดับความโปร่งแสงเมื่อซ้อนทับบนภาพถ่ายจริง */
  subtle?: boolean;
}

/**
 * เลเยอร์ลายเส้นแอนิเมชันสไตล์ Responsive Smart-Grid & Orthogonal Data Pathways
 * - ออกแบบแบบ Responsive-First ปรับตามสัดส่วนหน้าจอมือถือ แท็บเล็ต และคอมพิวเตอร์อัตโนมัติ (ไม่โดนตัดขอบ)
 * - พื้นจุดพิกัดสถาปัตยกรรม SVG Pattern คงความคมชัด 1px ทุกความละเอียดหน้าจอ
 * - เส้นใยนำแสงแนวตั้ง–แนวนอนพร้อมแพ็กเก็ตข้อมูลวิ่งสวนทาง (GPU translate3d ล้วน)
 * - จุดตัดโครงข่ายพร้อมสัญลักษณ์กากบาทการแพทย์ (+) และคลื่นสัญญาณรับส่งข้อมูล (Flat Solid ไร้การไล่สี)
 */
export function HeroAnimatedBackdrop({
  subtle = false,
}: HeroAnimatedBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
        subtle ? "opacity-75" : "opacity-100"
      }`}
    >
      {/* 1. พื้นจุดพิกัดไมโครสถาปัตยกรรม (Pattern คมชัดเท่ากันทุกขนาดจอ ไม่ยืด ไม่ครอป) */}
      <svg className="absolute inset-0 h-full w-full" fill="none">
        <defs>
          <pattern
            id="hero-tech-dot-grid"
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1" cy="1" r="1" fill="#CBF3F0" fillOpacity="0.22" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-tech-dot-grid)" />
      </svg>

      {/* 2. เส้นทางข้อมูลแนวนอน (ปรับตามความกว้างจอจริง 100%) */}
      {/* เส้นบนหลัก (แสดงทุกขนาดจอ) */}
      <div className="absolute inset-x-0 top-[15%] h-px bg-frozen-water-500/20">
        <span className="hero-packet-right absolute -left-20 top-0 h-[1.5px] w-16 bg-light-sea-green-500 sm:w-24" />
      </div>

      {/* เส้นล่างหลัก (แสดงทุกขนาดจอ เหนือแถบควบคุมด้านล่าง) */}
      <div className="absolute inset-x-0 bottom-[16%] h-px bg-frozen-water-500/20">
        <span
          className="hero-packet-left absolute -right-20 top-0 h-[1.5px] w-16 bg-amber-glow-500 sm:w-24"
          style={{ animationDelay: "-3.2s" }}
        />
      </div>

      {/* เส้นแนวนอนเสริม (แสดงเฉพาะจอใหญ่ lg+ เพื่อสมดุลบนจอกว้าง) */}
      <div className="absolute inset-x-0 top-[34%] hidden h-px bg-light-sea-green-500/14 lg:block">
        <span
          className="hero-packet-left absolute -right-20 top-0 h-[1.5px] w-20 bg-frozen-water-500"
          style={{ animationDelay: "-6.4s" }}
        />
      </div>
      <div className="absolute inset-x-0 bottom-[34%] hidden h-px bg-light-sea-green-500/14 lg:block">
        <span
          className="hero-packet-right absolute -left-20 top-0 h-[1.5px] w-20 bg-honey-bronze-500"
          style={{ animationDelay: "-4.8s" }}
        />
      </div>

      {/* 3. เส้นทางข้อมูลแนวตั้ง (ปรับตามความสูงจอจริง 100%) */}
      {/* เส้นขอบซ้าย (แสดงทุกขนาดจอ) */}
      <div className="absolute inset-y-0 left-[7%] w-px bg-frozen-water-500/20 sm:left-[9%]">
        <span
          className="hero-packet-down absolute -top-20 left-0 h-16 w-[1.5px] bg-light-sea-green-500 sm:h-24"
          style={{ animationDelay: "-1.5s" }}
        />
      </div>

      {/* เส้นขอบขวา (แสดงทุกขนาดจอ) */}
      <div className="absolute inset-y-0 right-[7%] w-px bg-frozen-water-500/20 sm:right-[9%]">
        <span
          className="hero-packet-up absolute -bottom-20 left-0 h-16 w-[1.5px] bg-honey-bronze-500 sm:h-24"
          style={{ animationDelay: "-5.1s" }}
        />
      </div>

      {/* เส้นแนวตั้งด้านใน (แสดงเฉพาะแท็บเล็ตและคอมพิวเตอร์ md+) */}
      <div className="absolute inset-y-0 left-[21%] hidden w-px bg-light-sea-green-500/14 md:block">
        <span
          className="hero-packet-up absolute -bottom-20 left-0 h-20 w-[1.5px] bg-frozen-water-500"
          style={{ animationDelay: "-2.8s" }}
        />
      </div>
      <div className="absolute inset-y-0 right-[21%] hidden w-px bg-light-sea-green-500/14 md:block">
        <span
          className="hero-packet-down absolute -top-20 left-0 h-20 w-[1.5px] bg-amber-glow-500"
          style={{ animationDelay: "-6.9s" }}
        />
      </div>

      {/* 4. จุดตัดโครงข่ายทั้ง 4 มุมหลัก (ตรงจุดตัดแกน X–Y พอดีทุกขนาดจอ) */}
      {/* มุมซ้ายบน: กากบาทการแพทย์ (+) + โหนดสีเขียวน้ำทะเล */}
      <div className="absolute left-[7%] top-[15%] flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:left-[9%]">
        <span className="absolute h-3.5 w-px bg-frozen-water-500/70" />
        <span className="absolute h-px w-3.5 bg-frozen-water-500/70" />
        <span className="hero-node-breathe relative h-1.5 w-1.5 bg-light-sea-green-500" />
      </div>

      {/* มุมขวาบน: โหนดหลักพร้อมคลื่นสัญญาณแผ่ขยาย */}
      <div className="absolute right-[7%] top-[15%] flex h-4 w-4 translate-x-1/2 -translate-y-1/2 items-center justify-center sm:right-[9%]">
        <span className="hero-node-ping absolute h-4 w-4 border border-amber-glow-500" />
        <span className="absolute h-3.5 w-px bg-amber-glow-500/75" />
        <span className="absolute h-px w-3.5 bg-amber-glow-500/75" />
        <span
          className="hero-node-breathe relative h-1.5 w-1.5 bg-amber-glow-500"
          style={{ animationDelay: "1.2s" }}
        />
      </div>

      {/* มุมซ้ายล่าง: โหนดหลักพร้อมคลื่นสัญญาณแผ่ขยาย */}
      <div className="absolute bottom-[16%] left-[7%] flex h-4 w-4 -translate-x-1/2 translate-y-1/2 items-center justify-center sm:left-[9%]">
        <span
          className="hero-node-ping absolute h-4 w-4 border border-light-sea-green-500"
          style={{ animationDelay: "2.4s" }}
        />
        <span className="absolute h-3.5 w-px bg-light-sea-green-500/75" />
        <span className="absolute h-px w-3.5 bg-light-sea-green-500/75" />
        <span
          className="hero-node-breathe relative h-1.5 w-1.5 bg-light-sea-green-500"
          style={{ animationDelay: "2.4s" }}
        />
      </div>

      {/* มุมขวาล่าง: กากบาทการแพทย์ (+) + โหนดสีอำพันอ่อน */}
      <div className="absolute bottom-[16%] right-[7%] flex h-4 w-4 translate-x-1/2 translate-y-1/2 items-center justify-center sm:right-[9%]">
        <span className="absolute h-3.5 w-px bg-frozen-water-500/70" />
        <span className="absolute h-px w-3.5 bg-frozen-water-500/70" />
        <span
          className="hero-node-breathe relative h-1.5 w-1.5 bg-honey-bronze-500"
          style={{ animationDelay: "0.6s" }}
        />
      </div>

      {/* จุดตัดรองด้านใน (แสดงเฉพาะจอใหญ่ lg+) */}
      <div className="absolute left-[21%] top-[34%] hidden -translate-x-1/2 -translate-y-1/2 lg:block">
        <span
          className="hero-node-breathe block h-1.5 w-1.5 bg-frozen-water-500"
          style={{ animationDelay: "1.8s" }}
        />
      </div>
      <div className="absolute bottom-[34%] right-[21%] hidden translate-x-1/2 translate-y-1/2 lg:block">
        <span
          className="hero-node-breathe block h-1.5 w-1.5 bg-amber-glow-500"
          style={{ animationDelay: "3.1s" }}
        />
      </div>
    </div>
  );
}
