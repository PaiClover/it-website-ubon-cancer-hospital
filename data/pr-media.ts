/**
 * ข้อมูล "สื่อประชาสัมพันธ์" งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * วิธีเปลี่ยนเป็นรูปภาพสื่อประชาสัมพันธ์จริง (.jpg / .png / .webp):
 * 1. นำไฟล์รูปภาพจริงไปวางในโฟลเดอร์ public/images/pr-media/
 *    เช่น public/images/pr-media/poster-01.jpg
 * 2. แก้ไขค่า imageUrl, title, description, category และ publishedAtLabel ในรายการด้านล่าง
 * 3. เพิ่มหรือลบรายการได้ทันที หน้าแรกจะอัปเดตสไลเดอร์และหน้าต่างพรีวิวให้อัตโนมัติ
 */

export type PrMediaCategory =
  | "ความปลอดภัยไซเบอร์"
  | "มาตรฐานและนโยบาย"
  | "ประชาสัมพันธ์บริการ"
  | "เกร็ดความรู้ไอที";

export interface PrMediaItem {
  id: string;
  code: string;
  title: string;
  description: string;
  category: PrMediaCategory;
  /** พาธรูปภาพในโฟลเดอร์ public/images/pr-media/ (รองรับ .jpg, .png, .webp, .svg) */
  imageUrl: string;
  publishedAt: string;
  publishedAtLabel: string;
  tags: readonly string[];
}

export const PR_MEDIA_ITEMS: readonly PrMediaItem[] = [
  {
    id: "pr-phishing-awareness",
    code: "PR-IT-001",
    title: "รู้ทันภัยอีเมลปลอม (Phishing) และลิงก์อันตราย",
    description:
      "แนวทางตรวจสอบอีเมลน่าสงสัยและวิธีป้องกันการรั่วไหลของรหัสผ่านภายในโรงพยาบาล",
    category: "ความปลอดภัยไซเบอร์",
    imageUrl: "/images/pr-media/pr-sample-01.svg",
    publishedAt: "2026-12-18",
    publishedAtLabel: "18 ธ.ค. 2569",
    tags: ["Phishing", "อีเมลปลอม", "ความปลอดภัยไซเบอร์", "สื่อประชาสัมพันธ์"],
  },
  {
    id: "pr-password-hygiene",
    code: "PR-IT-002",
    title: "ตั้งรหัสผ่านให้ปลอดภัยและยืนยันตัวตน 2 ชั้น",
    description:
      "ข้อแนะนำการตั้งรหัสผ่านที่คาดเดายากและการเปิดใช้งาน Two-Factor Authentication",
    category: "ความปลอดภัยไซเบอร์",
    imageUrl: "/images/pr-media/pr-sample-02.svg",
    publishedAt: "2026-12-16",
    publishedAtLabel: "16 ธ.ค. 2569",
    tags: ["รหัสผ่าน", "2FA", "Password", "ความปลอดภัยไซเบอร์", "สื่อประชาสัมพันธ์"],
  },
  {
    id: "pr-pdpa-hospital",
    code: "PR-IT-003",
    title: "แนวปฏิบัติคุ้มครองข้อมูลส่วนบุคคลผู้ป่วย (PDPA)",
    description:
      "หลักการปกป้องข้อมูลสุขภาพและภาพหน้าจอเวชระเบียนไม่ให้เผยแพร่โดยไม่ได้รับอนุญาต",
    category: "มาตรฐานและนโยบาย",
    imageUrl: "/images/pr-media/pr-sample-03.svg",
    publishedAt: "2026-12-12",
    publishedAtLabel: "12 ธ.ค. 2569",
    tags: ["PDPA", "คุ้มครองข้อมูลส่วนบุคคล", "ข้อมูลผู้ป่วย", "สื่อประชาสัมพันธ์"],
  },
  {
    id: "pr-it-service-desk",
    code: "PR-IT-004",
    title: "ช่องทางแจ้งซ่อมและขอใช้บริการงานเทคโนโลยีสารสนเทศ",
    description:
      "ขั้นตอนการแจ้งปัญหาคอมพิวเตอร์ เครือข่าย และเครื่องพิมพ์ ผ่านระบบและเบอร์ภายใน 8122",
    category: "ประชาสัมพันธ์บริการ",
    imageUrl: "/images/pr-media/pr-sample-04.svg",
    publishedAt: "2026-12-08",
    publishedAtLabel: "8 ธ.ค. 2569",
    tags: ["แจ้งซ่อม", "8122", "Service Desk", "บริการ IT", "สื่อประชาสัมพันธ์"],
  },
  {
    id: "pr-hospital-wifi",
    code: "PR-IT-005",
    title: "การเชื่อมต่อเครือข่าย Wi-Fi และอินเทอร์เน็ตโรงพยาบาล",
    description:
      "วิธีการลงทะเบียนขอรับ Internet Account (UBCH) และใช้งานเครือข่ายโรงพยาบาลอย่างปลอดภัย",
    category: "ประชาสัมพันธ์บริการ",
    imageUrl: "/images/pr-media/pr-sample-05.svg",
    publishedAt: "2026-12-04",
    publishedAtLabel: "4 ธ.ค. 2569",
    tags: ["Wi-Fi", "Internet Account", "UBCH", "เครือข่าย", "สื่อประชาสัมพันธ์"],
  },
  {
    id: "pr-backup-321",
    code: "PR-IT-006",
    title: "สำรองข้อมูลสำคัญให้ปลอดภัยตามหลัก 3-2-1",
    description:
      "คำแนะนำการจัดเก็บไฟล์งานสำคัญบน NAS ส่วนกลางและ Cloud Storage เพื่อป้องกันข้อมูลสูญหาย",
    category: "เกร็ดความรู้ไอที",
    imageUrl: "/images/pr-media/pr-sample-06.svg",
    publishedAt: "2026-12-01",
    publishedAtLabel: "1 ธ.ค. 2569",
    tags: ["Backup", "สำรองข้อมูล", "3-2-1", "NAS", "Cloud", "สื่อประชาสัมพันธ์"],
  },
] as const;

export function getAllPrMedia(): readonly PrMediaItem[] {
  return [...PR_MEDIA_ITEMS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}
