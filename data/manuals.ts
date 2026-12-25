import type { PublicDocument } from "@/data/documents";

/**
 * ข้อมูล "คู่มือการใช้งาน" งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * วิธีเปลี่ยนเป็นไฟล์คู่มือ .pdf จริงของหน่วยงาน:
 * 1. นำไฟล์ .pdf จริงไปวางในโฟลเดอร์ public/manuals/ แล้วแก้ค่า fileUrl ในรายการด้านล่าง
 * 2. วิธีเปลี่ยนรูปภาพประกอบคู่มือ (แนะนำสัดส่วน 1:1 สี่เหลี่ยมจัตุรัส เช่น .jpg / .png / .webp):
 *    นำไฟล์รูปไปวางใน public/images/manuals/ แล้วแก้พาธที่ฟิลด์ coverImage ในแต่ละรายการ
 * 3. อัปเดต publishedAtLabel ตามเอกสารจริงได้ทันที หน้าแรก หน้า /manuals หน้าเนื้อหา และระบบค้นหาจะอัปเดตให้อัตโนมัติ
 */

export const USER_MANUALS: readonly PublicDocument[] = [
  {
    id: "manual-q-system",
    title: "โปรแกรมคิว",
    description: "การตั้งค่าและใช้งานระบบ Q-System",
    category: "คู่มือการใช้งาน",
    coverImage: "/images/manuals/icon_user_group.png",
    fileUrl: "/manuals/คู่มือการใช้งานระบบQ.pdf",
    publishedAt: "2026-12-15",
    publishedAtLabel: "15 ธ.ค. 2569",
    tags: ["โปรแกรมคิว", "Q-System", "ระบบคิว", "คู่มือการใช้งาน", "PDF"],
  },
  {
    id: "manual-printer-oki-b412",
    title: "Printer Oki B412",
    description: "แก้ไขปัญหาเบื้องต้นและการตั้งค่ากระดาษ",
    category: "คู่มือการใช้งาน",
    coverImage: "/images/manuals/okib412.png",
    fileUrl: "/manuals/แก้ไขปัญหาเครื่องพรินเตอร์%20พรินต์งานเอง.pdf",
    publishedAt: "2026-12-15",
    publishedAtLabel: "15 ธ.ค. 2569",
    tags: [
      "Printer",
      "Oki B412",
      "เครื่องพิมพ์",
      "ตั้งค่ากระดาษ",
      "แก้ไขปัญหาเบื้องต้น",
      "PDF",
    ],
  },
  {
    id: "manual-gfmis",
    title: "โปรแกรม GFMIS",
    description: "ขั้นตอนการติดตั้งและตั้งค่าการเชื่อมต่อ",
    category: "คู่มือการใช้งาน",
    coverImage: "/images/manuals/logo_gfmis.png",
    fileUrl: "/manuals/คู่มือลงโปรแกรม%20Gfmis%20ติดต่อธนาคาร.pdf",
    publishedAt: "2026-12-15",
    publishedAtLabel: "15 ธ.ค. 2569",
    tags: ["GFMIS", "ติดตั้งโปรแกรม", "ตั้งค่าการเชื่อมต่อ", "คู่มือการใช้งาน", "PDF"],
  },
  {
    id: "manual-aya-printer",
    title: "โปรแกรม AYA",
    description: "คู่มือการตั้งค่าเครื่องพิมพ์สำหรับ AYA",
    category: "คู่มือการใช้งาน",
    coverImage: "/images/manuals/aya.png",
    fileUrl: "/manuals/AYAMTF.pdf",
    publishedAt: "2026-12-15",
    publishedAtLabel: "15 ธ.ค. 2569",
    tags: ["AYA", "ตั้งค่าเครื่องพิมพ์", "Printer", "คู่มือการใช้งาน", "PDF"],
  },
] as const;

export function getAllManuals(): readonly PublicDocument[] {
  return [...USER_MANUALS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function getManualBySlug(slug: string): PublicDocument | undefined {
  return USER_MANUALS.find((item) => item.id === slug);
}
