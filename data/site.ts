export interface SiteLogoConfig {
  /**
   * วิธีเปลี่ยนเป็นโลโก้จริงของหน่วยงาน:
   * 1. นำไฟล์โลโก้ไปวางในโฟลเดอร์ public/images/ (เช่น public/images/it-logo.png หรือ .svg)
   * 2. เปลี่ยนค่า src ด้านล่างเป็น "/images/it-logo.png"
   * 3. เปลี่ยน isPlaceholder เป็น false
   */
  src: string;
  alt: string;
  width: number;
  height: number;
  isPlaceholder: boolean;
}

export interface HeroSlideImage {
  /** พาธไฟล์รูปในโฟลเดอร์ public/images/hero/ เช่น "/images/hero/hospital-01.jpg" */
  src: string;
  alt: string;
  /** คำบรรยายสั้นๆ มุมล่างขวาของสไลด์ (ใส่หรือไม่ใส่ก็ได้) */
  caption?: string;
}

export interface HeroBackgroundConfig {
  /**
   * วิธีเปลี่ยนเป็นรูปภาพถ่ายจริงหลายภาพในหน้าแรก (Crossfade Slideshow):
   * 1. นำไฟล์รูปแนวนอน (แนะนำ 1920x1080 ขึ้นไป .jpg / .webp / .png) วางใน public/images/hero/
   * 2. แก้ไขหรือเพิ่มรายการในอาเรย์ images ด้านล่าง (ใส่ได้ไม่จำกัดจำนวนภาพ)
   * 3. หากลบออกจนเป็น [] ระบบจะแสดงภาพแอนิเมชันโครงข่ายดิจิทัลการแพทย์เต็มหน้าจออัตโนมัติ
   */
  images: readonly HeroSlideImage[];
  /** ระยะเวลาสลับภาพอัตโนมัติ (มิลลิวินาที เช่น 6000 = 6 วินาที) */
  intervalMs: number;
  /** แสดงเอฟเฟกต์เส้นแอนิเมชันดิจิทัลบางๆ ซ้อนทับภาพสไลด์ด้วยหรือไม่ */
  showAnimatedOverlay: boolean;
}

export const SITE_CONFIG = {
  shortName: "งานเทคโนโลยีสารสนเทศ",
  shortCode: "IT · UBCH",
  fullName: "งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี",
  groupName: "กลุ่มงานดิจิทัลการแพทย์",
  missionName: "ภารกิจด้านการพัฒนาระบบสุขภาพ",
  hospitalName: "โรงพยาบาลมะเร็งอุบลราชธานี",
  departmentName: "กรมการแพทย์ กระทรวงสาธารณสุข",
  tagline:
    "ขับเคลื่อนเทคโนโลยีสารสนเทศและนวัตกรรมดิจิทัลการแพทย์ เพื่อยกระดับบริการสุขภาพโรคมะเร็งอย่างมั่นคง ปลอดภัย และรวดเร็ว",
  description:
    "เว็บไซต์อย่างเป็นทางการของงานเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์ ภารกิจด้านการพัฒนาระบบสุขภาพ โรงพยาบาลมะเร็งอุบลราชธานี ศูนย์รวมข่าวสารด้านไอที ผลงานพัฒนาระบบ และช่องทางการติดต่อ",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://it-uboncancer.vercel.app",
  locale: "th_TH",
  logo: {
    src: "/images/it-logo-placeholder.svg",
    alt: "โลโก้งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี",
    width: 44,
    height: 44,
    isPlaceholder: true,
  } satisfies SiteLogoConfig,
  heroBackground: {
    images: [
      {
        src: "/images/hero/slide-01-smart-hospital.svg",
        alt: "Smart Cancer Hospital โรงพยาบาลมะเร็งอุบลราชธานี",
        caption: "Smart Cancer Hospital · ดิจิทัลการแพทย์",
      },
      {
        src: "/images/hero/slide-02-datacenter.svg",
        alt: "ศูนย์คอมพิวเตอร์และโครงข่ายความเร็วสูง 24/7",
        caption: "High Availability Network & Data Center",
      },
      {
        src: "/images/hero/slide-03-cybersecurity.svg",
        alt: "มาตรฐานความมั่นคงปลอดภัยไซเบอร์และข้อมูลสุขภาพ PDPA",
        caption: "Cybersecurity & PDPA Compliance",
      },
    ],
    intervalMs: 6000,
    showAnimatedOverlay: true,
  } satisfies HeroBackgroundConfig,
} as const;
