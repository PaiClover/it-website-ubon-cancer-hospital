import type { PublicDocument } from "@/data/documents";

/**
 * ข้อมูล "คู่มือการใช้งาน" งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * วิธีเปลี่ยนเป็นไฟล์คู่มือ .pdf จริงของหน่วยงาน:
 * 1. นำไฟล์ .pdf จริงไปวางทับในโฟลเดอร์ public/manuals/ โดยใช้ชื่อไฟล์เดิม เช่น:
 *    - public/manuals/q-system-manual.pdf
 *    - public/manuals/printer-oki-b412-manual.pdf
 *    - public/manuals/gfmis-manual.pdf
 *    - public/manuals/aya-printer-manual.pdf
 *    หรือวางไฟล์ใหม่แล้วแก้ค่า fileUrl ในรายการด้านล่าง
 * 2. อัปเดต fileSize และ publishedAtLabel ตามเอกสารจริงได้ทันที
 */

export const USER_MANUALS: readonly PublicDocument[] = [
  {
    id: "manual-q-system",
    code: "MAN-IT-001",
    title: "โปรแกรมคิว",
    description: "การตั้งค่าและใช้งานระบบ Q-System",
    category: "คู่มือการใช้งาน",
    fileUrl: "/manuals/คู่มือการใช้งานระบบQ.pdf",
    fileSize: "PDF ตัวอย่าง",
    publishedAt: "2026-12-15",
    publishedAtLabel: "15 ธ.ค. 2569",
    tags: ["โปรแกรมคิว", "Q-System", "ระบบคิว", "คู่มือการใช้งาน", "PDF"],
  },
  {
    id: "manual-printer-oki-b412",
    code: "MAN-IT-002",
    title: "Printer Oki B412",
    description: "แก้ไขปัญหาเบื้องต้นและการตั้งค่ากระดาษ",
    category: "คู่มือการใช้งาน",
    fileUrl: "/manuals/แก้ไขปัญหาเครื่องพรินเตอร์%20พรินต์งานเอง.pdf",
    fileSize: "PDF ตัวอย่าง",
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
    code: "MAN-IT-003",
    title: "โปรแกรม GFMIS",
    description: "ขั้นตอนการติดตั้งและตั้งค่าการเชื่อมต่อ",
    category: "คู่มือการใช้งาน",
    fileUrl: "/manuals/คู่มือลงโปรแกรม%20Gfmis%20ติดต่อธนาคาร.pdf",
    fileSize: "PDF ตัวอย่าง",
    publishedAt: "2026-12-15",
    publishedAtLabel: "15 ธ.ค. 2569",
    tags: ["GFMIS", "ติดตั้งโปรแกรม", "ตั้งค่าการเชื่อมต่อ", "คู่มือการใช้งาน", "PDF"],
  },
  {
    id: "manual-aya-printer",
    code: "MAN-IT-004",
    title: "โปรแกรม AYA",
    description: "คู่มือการตั้งค่าเครื่องพิมพ์สำหรับ AYA",
    category: "คู่มือการใช้งาน",
    fileUrl: "/manuals/AYAMTF.pdf",
    fileSize: "PDF ตัวอย่าง",
    publishedAt: "2026-12-15",
    publishedAtLabel: "15 ธ.ค. 2569",
    tags: ["AYA", "ตั้งค่าเครื่องพิมพ์", "Printer", "คู่มือการใช้งาน", "PDF"],
  },
] as const;
