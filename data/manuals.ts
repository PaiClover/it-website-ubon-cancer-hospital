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
  {
    id: "manual-hospital-email-setup",
    title: "อีเมลโรงพยาบาล (@uboncancer.go.th)",
    description:
      "ขั้นตอนการเข้าใช้งาน Webmail การตั้งค่าบนมือถือ และการเปลี่ยนรหัสผ่าน",
    category: "คู่มือการใช้งาน",
    coverImage: "/images/manuals/cover-hospital-email.svg",
    fileUrl: "/manuals/manual-hospital-email.pdf",
    publishedAt: "2026-12-12",
    publishedAtLabel: "12 ธ.ค. 2569",
    details: [
      "คู่มือแนะนำการเข้าใช้งานอีเมลทางการของโรงพยาบาลมะเร็งอุบลราชธานี ภายใต้โดเมน @uboncancer.go.th ตั้งแต่การลงชื่อเข้าใช้ครั้งแรก การเปลี่ยนรหัสผ่านให้ปลอดภัย ไปจนถึงการตั้งค่าการรับ–ส่งอีเมลบนคอมพิวเตอร์และสมาร์ตโฟน",
      "แนะนำให้ตรวจสอบพื้นที่จัดเก็บกล่องจดหมายอย่างสม่ำเสมอ และไม่คลิกลิงก์หรือเปิดไฟล์แนบจากผู้ส่งที่ไม่น่าเชื่อถือ หากลืมรหัสผ่านหรือพบปัญหาการเข้าใช้งาน สามารถติดต่อแจ้งงานเทคโนโลยีสารสนเทศ โทร. ภายใน 8122",
    ],
    tags: [
      "Email",
      "อีเมลโรงพยาบาล",
      "@uboncancer.go.th",
      "Webmail",
      "เปลี่ยนรหัสผ่าน",
      "คู่มือการใช้งาน",
      "PDF",
    ],
  },
  {
    id: "manual-ubch-wifi-login",
    title: "การเชื่อมต่อ Wi-Fi โรงพยาบาล (UBCH)",
    description:
      "วิธีลงชื่อเข้าใช้งานอินเทอร์เน็ตเครือข่ายโรงพยาบาลและการแก้ปัญหาเบื้องต้น",
    category: "คู่มือการใช้งาน",
    coverImage: "/images/manuals/cover-ubch-wifi.svg",
    fileUrl: "/manuals/manual-ubch-wifi.pdf",
    publishedAt: "2026-12-10",
    publishedAtLabel: "10 ธ.ค. 2569",
    details: [
      "อธิบายขั้นตอนการเชื่อมต่อเครือข่ายไร้สายของโรงพยาบาล (UBCH) การลงชื่อเข้าใช้ด้วยบัญชี Internet Account บนคอมพิวเตอร์ แท็บเล็ต และสมาร์ตโฟน รวมถึงการออกจากระบบเมื่อเลิกใช้งาน",
      "รวบรวมวิธีแก้ไขปัญหาเบื้องต้นกรณีหน้าล็อกอินไม่แสดงผล สัญญาณเชื่อมต่อไม่เสถียร หรืออุปกรณ์เชื่อมต่อเกินจำนวนที่กำหนด พร้อมช่องทางขอบัญชีใหม่ผ่านหน้าแบบฟอร์มขอใช้บริการ",
    ],
    tags: [
      "Wi-Fi",
      "Internet Account",
      "UBCH",
      "เครือข่าย",
      "อินเทอร์เน็ต",
      "คู่มือการใช้งาน",
      "PDF",
    ],
  },
  {
    id: "manual-nas-shared-drive",
    title: "การเชื่อมต่อพื้นที่เก็บข้อมูลส่วนกลาง (NAS)",
    description:
      "วิธี Map Network Drive เพื่อแชร์และสำรองไฟล์งานของหน่วยงานอย่างปลอดภัย",
    category: "คู่มือการใช้งาน",
    coverImage: "/images/manuals/cover-nas-drive.svg",
    fileUrl: "/manuals/manual-nas-drive.pdf",
    publishedAt: "2026-12-08",
    publishedAtLabel: "8 ธ.ค. 2569",
    details: [
      "แนะนำขั้นตอนการเชื่อมต่อไดรฟ์เครือข่ายส่วนกลาง (Map Network Drive) บนระบบปฏิบัติการ Windows เพื่อจัดเก็บและแชร์ไฟล์เอกสารร่วมกันภายในกลุ่มงานได้อย่างสะดวกและปลอดภัยแทนการใช้ USB Flash Drive",
      "กรณีเผลอลบไฟล์สำคัญหรือต้องการกู้คืนข้อมูลย้อนหลังจากระบบ Snapshot อัตโนมัติ สามารถแจ้งชื่อโฟลเดอร์และช่วงเวลาที่ต้องการกู้คืนมายังงานเทคโนโลยีสารสนเทศ โทร. ภายใน 8122",
    ],
    tags: [
      "NAS",
      "Map Network Drive",
      "พื้นที่เก็บข้อมูลส่วนกลาง",
      "แชร์ไฟล์",
      "สำรองข้อมูล",
      "คู่มือการใช้งาน",
      "PDF",
    ],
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
