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
} as const;
