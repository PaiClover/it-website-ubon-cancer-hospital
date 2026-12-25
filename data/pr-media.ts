/**
 * ข้อมูล "สื่อประชาสัมพันธ์" งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * วิธีเปลี่ยนเป็นรูปภาพสื่อประชาสัมพันธ์จริง (.jpg / .png / .webp):
 * 1. นำไฟล์รูปภาพจริงไปวางในโฟลเดอร์ public/images/pr-media/
 *    เช่น public/images/pr-media/poster-01.jpg
 * 2. แก้ไขค่า imageUrl, title, description, category และ publishedAtLabel ในรายการด้านล่าง
 * 3. เพิ่มหรือลบรายการได้ทันที หน้าแรก หน้า /pr-media หน้าเนื้อหา และระบบค้นหาจะอัปเดตให้อัตโนมัติ
 */

export type PrMediaCategory =
  | "ความปลอดภัยไซเบอร์"
  | "มาตรฐานและนโยบาย"
  | "ประชาสัมพันธ์บริการ"
  | "เกร็ดความรู้ไอที";

export const PR_MEDIA_CATEGORIES: readonly PrMediaCategory[] = [
  "ความปลอดภัยไซเบอร์",
  "มาตรฐานและนโยบาย",
  "ประชาสัมพันธ์บริการ",
  "เกร็ดความรู้ไอที",
] as const;

export interface PrMediaItem {
  id: string;
  title: string;
  description: string;
  category: PrMediaCategory;
  /** พาธรูปภาพในโฟลเดอร์ public/images/pr-media/ (รองรับ .jpg, .png, .webp, .svg) */
  imageUrl: string;
  publishedAt: string;
  publishedAtLabel: string;
  /** รายละเอียดเพิ่มเติมสำหรับแสดงในหน้าเนื้อหาสื่อประชาสัมพันธ์ (ใส่หรือไม่ใส่ก็ได้) */
  details?: readonly string[];
}

export const PR_MEDIA_ITEMS: readonly PrMediaItem[] = [
  {
    id: "pr-service-level-agreement-sla",
    title: "ข้อตกลงการให้บริการ (Service Level Agreement : SLA)",
    description:
      "มาตรฐานระยะเวลารับประกันการแก้ไขปัญหาเครื่องพิมพ์ คอมพิวเตอร์ ซอฟต์แวร์ เครือข่าย และบริการข้อมูลสถิติ โทร. ภายใน 8122",
    category: "ประชาสัมพันธ์บริการ",
    imageUrl: "/images/pr-media/sla.jpg",
    publishedAt: "2026-12-24",
    publishedAtLabel: "24 ธ.ค. 2569",
  },
  {
    id: "pr-it-security-policy",
    title: "ระเบียบปฏิบัติด้านความมั่นคงในระบบเทคโนโลยีสารสนเทศ",
    description:
      "แนวปฏิบัติ 7 ข้อในการรักษาความมั่นคงปลอดภัยสารสนเทศ การใช้รหัสผ่าน อีเมล LINE การล็อกหน้าจอ และการรักษาความลับผู้ป่วย",
    category: "ความปลอดภัยไซเบอร์",
    imageUrl: "/images/pr-media/policy.jpg",
    publishedAt: "2026-12-23",
    publishedAtLabel: "23 ธ.ค. 2569",
  },
  {
    id: "pr-pdpa-overview-3p",
    title: "รู้จัก PDPA (พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล) และหลัก 3P",
    description:
      "คำศัพท์สำคัญเกี่ยวกับนโยบายความเป็นส่วนตัว หลัก 3P (Personal, Privacy, Protection) และระดับการเข้าถึงและคุ้มครองข้อมูลส่วนบุคคล",
    category: "มาตรฐานและนโยบาย",
    imageUrl: "/images/pr-media/pdpa.jpg",
    publishedAt: "2026-12-22",
    publishedAtLabel: "22 ธ.ค. 2569",
  },
  {
    id: "pr-phishing-awareness",
    title: "รู้ทันภัยอีเมลปลอม (Phishing) และลิงก์อันตราย",
    description:
      "แนวทางตรวจสอบอีเมลน่าสงสัยและวิธีป้องกันการรั่วไหลของรหัสผ่านภายในโรงพยาบาล",
    category: "ความปลอดภัยไซเบอร์",
    imageUrl: "/images/pr-media/pr-sample-01.svg",
    publishedAt: "2026-12-18",
    publishedAtLabel: "18 ธ.ค. 2569",
  },
  {
    id: "pr-password-hygiene",
    title: "ตั้งรหัสผ่านให้ปลอดภัยและยืนยันตัวตน 2 ชั้น",
    description:
      "ข้อแนะนำการตั้งรหัสผ่านที่คาดเดายากและการเปิดใช้งาน Two-Factor Authentication",
    category: "ความปลอดภัยไซเบอร์",
    imageUrl: "/images/pr-media/pr-sample-02.svg",
    publishedAt: "2026-12-16",
    publishedAtLabel: "16 ธ.ค. 2569",
  },
  {
    id: "pr-pdpa-hospital",
    title: "แนวปฏิบัติคุ้มครองข้อมูลส่วนบุคคลผู้ป่วย (PDPA)",
    description:
      "หลักการปกป้องข้อมูลสุขภาพและภาพหน้าจอเวชระเบียนไม่ให้เผยแพร่โดยไม่ได้รับอนุญาต",
    category: "มาตรฐานและนโยบาย",
    imageUrl: "/images/pr-media/pr-sample-03.svg",
    publishedAt: "2026-12-12",
    publishedAtLabel: "12 ธ.ค. 2569",
  },
  {
    id: "pr-it-service-desk",
    title: "ช่องทางแจ้งซ่อมและขอใช้บริการงานเทคโนโลยีสารสนเทศ",
    description:
      "ขั้นตอนการแจ้งปัญหาคอมพิวเตอร์ เครือข่าย และเครื่องพิมพ์ ผ่านระบบและเบอร์ภายใน 8122",
    category: "ประชาสัมพันธ์บริการ",
    imageUrl: "/images/pr-media/pr-sample-04.svg",
    publishedAt: "2026-12-08",
    publishedAtLabel: "8 ธ.ค. 2569",
  },
  {
    id: "pr-hospital-wifi",
    title: "การเชื่อมต่อเครือข่าย Wi-Fi และอินเทอร์เน็ตโรงพยาบาล",
    description:
      "วิธีการลงทะเบียนขอรับ Internet Account (UBCH) และใช้งานเครือข่ายโรงพยาบาลอย่างปลอดภัย",
    category: "ประชาสัมพันธ์บริการ",
    imageUrl: "/images/pr-media/pr-sample-05.svg",
    publishedAt: "2026-12-04",
    publishedAtLabel: "4 ธ.ค. 2569",
  },
  {
    id: "pr-backup-321",
    title: "สำรองข้อมูลสำคัญให้ปลอดภัยตามหลัก 3-2-1",
    description:
      "คำแนะนำการจัดเก็บไฟล์งานสำคัญบน NAS ส่วนกลางและ Cloud Storage เพื่อป้องกันข้อมูลสูญหาย",
    category: "เกร็ดความรู้ไอที",
    imageUrl: "/images/pr-media/pr-sample-06.svg",
    publishedAt: "2026-12-01",
    publishedAtLabel: "1 ธ.ค. 2569",
  },
] as const;

export function getAllPrMedia(): readonly PrMediaItem[] {
  return [...PR_MEDIA_ITEMS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function getPrMediaBySlug(slug: string): PrMediaItem | undefined {
  return PR_MEDIA_ITEMS.find((item) => item.id === slug);
}
