/**
 * ข้อมูล "เอกสารเผยแพร่" งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * วิธีเพิ่มหรือเปลี่ยนไฟล์เอกสารจริง (รองรับ .pdf, .docx, .xlsx, .pptx, .png, .jpg, .webp, .zip ฯลฯ):
 * 1. นำไฟล์เอกสารไปวางในโฟลเดอร์ public/documents/ เช่น public/documents/my-guide.pdf
 * 2. เพิ่มหรือแก้ไขรายการใน PUBLIC_DOCUMENTS ด้านล่าง โดยระบุ fileUrl เป็น "/documents/ชื่อไฟล์.pdf"
 * 3. ระบบจะตรวจสอบนามสกุลไฟล์อัตโนมัติ:
 *    - ไฟล์ .pdf และไฟล์รูปภาพ (.png, .jpg, .webp, .svg) สามารถกด "พรีวิวเอกสาร" ในหน้าเว็บได้ทันที + เปิดแท็บใหม่ + ดาวน์โหลด
 *    - ไฟล์เอกสารสำนักงาน (.docx, .xlsx, .pptx, .zip ฯลฯ) จะแสดงป้ายประเภทไฟล์และปุ่มเปิด/ดาวน์โหลดให้อัตโนมัติ
 */

export type DocumentCategory =
  | "คู่มือการใช้งาน"
  | "นโยบายและมาตรฐาน"
  | "แบบฟอร์ม"
  | "รายงานและแผนงาน";

export interface PublicDocument {
  id: string;
  code: string;
  title: string;
  description: string;
  category: DocumentCategory;
  /** พาธไฟล์ภายใน public/documents/ หรือลิงก์เอกสารภายนอก */
  fileUrl: string;
  /** ขนาดไฟล์โดยประมาณสำหรับแสดงให้ผู้ใช้ทราบก่อนเปิดหรือดาวน์โหลด */
  fileSize: string;
  /** วันที่เผยแพร่รูปแบบ ISO (YYYY-MM-DD) สำหรับเรียงลำดับ */
  publishedAt: string;
  /** วันที่เผยแพร่ภาษาไทยสำหรับแสดงผล */
  publishedAtLabel: string;
  /** คำสำคัญสำหรับช่วยค้นหาข้อมูลในเว็บไซต์ */
  tags: readonly string[];
}

export const DOCUMENT_CATEGORIES: readonly DocumentCategory[] = [
  "คู่มือการใช้งาน",
  "นโยบายและมาตรฐาน",
  "แบบฟอร์ม",
  "รายงานและแผนงาน",
] as const;

export const PUBLIC_DOCUMENTS: readonly PublicDocument[] = [
  {
    id: "it-service-desk-guide",
    code: "DOC-IT-001",
    title: "คู่มือการใช้งานระบบแจ้งซ่อมและบริการ IT Service Desk",
    description:
      "ขั้นตอนการแจ้งปัญหาคอมพิวเตอร์ เครื่องพิมพ์ เครือข่าย และระบบสารสนเทศ พร้อมการติดตามสถานะงานซ่อมแบบเรียลไทม์สำหรับบุคลากรทุกกลุ่มงาน",
    category: "คู่มือการใช้งาน",
    fileUrl: "/documents/it-service-desk-guide.pdf",
    fileSize: "PDF ตัวอย่าง",
    publishedAt: "2026-12-08",
    publishedAtLabel: "8 ธ.ค. 2569",
    tags: ["IT Service Desk", "คู่มือ", "แจ้งซ่อม", "PDF"],
  },
  {
    id: "cybersecurity-pdpa-guideline",
    code: "DOC-IT-002",
    title: "แนวปฏิบัติความมั่นคงปลอดภัยไซเบอร์และการคุ้มครองข้อมูลส่วนบุคคล (PDPA)",
    description:
      "ข้อควรปฏิบัติในการตั้งรหัสผ่าน การตรวจสอบอีเมลฟิชชิง การป้องกันข้อมูลผู้ป่วย และการแจ้งเหตุผิดปกติด้านไซเบอร์ภายในโรงพยาบาล",
    category: "นโยบายและมาตรฐาน",
    fileUrl: "/documents/cybersecurity-pdpa-guideline.pdf",
    fileSize: "PDF ตัวอย่าง",
    publishedAt: "2026-11-24",
    publishedAtLabel: "24 พ.ย. 2569",
    tags: ["Cybersecurity", "PDPA", "ความปลอดภัยข้อมูล", "นโยบาย", "PDF"],
  },
  {
    id: "his-access-request-form",
    code: "DOC-IT-003",
    title: "แบบฟอร์มขอเปิดสิทธิ์ใช้งานระบบสารสนเทศโรงพยาบาล (HIS / เครือข่าย)",
    description:
      "แบบคำขอสำหรับเปิดบัญชีผู้ใช้งานใหม่ ปรับเปลี่ยนสิทธิ์การเข้าถึงระบบ HIS, Wi-Fi ภายใน และอีเมลหน่วยงาน พร้อมขั้นตอนการอนุมัติ",
    category: "แบบฟอร์ม",
    fileUrl: "/documents/his-access-request-form.pdf",
    fileSize: "PDF ตัวอย่าง",
    publishedAt: "2026-10-18",
    publishedAtLabel: "18 ต.ค. 2569",
    tags: ["HIS", "แบบฟอร์ม", "ขอเปิดสิทธิ์", "เครือข่าย", "PDF"],
  },
  {
    id: "digital-health-plan-2569",
    code: "DOC-IT-004",
    title: "สรุปแผนพัฒนาโครงสร้างพื้นฐานดิจิทัลการแพทย์ ประจำปีงบประมาณ 2569",
    description:
      "ภาพรวมแผนการยกระดับเครือข่ายใยแก้วนำแสง 10 Gbps ระบบ Smart Cancer Service ความมั่นคงปลอดภัยไซเบอร์ และความพร้อมระบบการแพทย์ทางไกล",
    category: "รายงานและแผนงาน",
    fileUrl: "/documents/digital-health-plan-2569.pdf",
    fileSize: "PDF ตัวอย่าง",
    publishedAt: "2026-10-01",
    publishedAtLabel: "1 ต.ค. 2569",
    tags: ["แผนพัฒนา", "ดิจิทัลการแพทย์", "โครงสร้างพื้นฐาน", "2569", "PDF"],
  },
] as const;

export type SupportedPreviewMode = "pdf" | "image" | "text" | "download";

export interface DocumentFormatInfo {
  ext: string;
  label: string;
  previewMode: SupportedPreviewMode;
  badgeClassName: string;
}

/** ดึงนามสกุลไฟล์จาก URL (ไม่รวม query string หรือ hash) */
export function getDocumentExtension(fileUrl: string): string {
  const cleanUrl = fileUrl.split(/[?#]/)[0] ?? "";
  const lastDot = cleanUrl.lastIndexOf(".");
  if (lastDot === -1) return "";
  return cleanUrl.slice(lastDot + 1).toLowerCase();
}

/** จำแนกรูปแบบไฟล์ สิทธิ์พรีวิวในหน้าเว็บ และสีป้ายกำกับอัตโนมัติ */
export function getDocumentFormatInfo(fileUrl: string): DocumentFormatInfo {
  const ext = getDocumentExtension(fileUrl);

  if (ext === "pdf") {
    return {
      ext,
      label: "PDF",
      previewMode: "pdf",
      badgeClassName:
        "bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:ring-rose-400/35",
    };
  }

  if (["png", "jpg", "jpeg", "webp", "svg", "gif"].includes(ext)) {
    return {
      ext,
      label: ext.toUpperCase(),
      previewMode: "image",
      badgeClassName:
        "bg-medical-50 text-medical-700 ring-medical-200 dark:bg-medical-600/20 dark:text-medical-300 dark:ring-medical-500/35",
    };
  }

  if (ext === "txt") {
    return {
      ext,
      label: "TXT",
      previewMode: "text",
      badgeClassName:
        "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-dark-elevated dark:text-slate-300 dark:ring-dark-border",
    };
  }

  if (["doc", "docx"].includes(ext)) {
    return {
      ext,
      label: ext.toUpperCase(),
      previewMode: "download",
      badgeClassName:
        "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/35",
    };
  }

  if (["xls", "xlsx", "csv"].includes(ext)) {
    return {
      ext,
      label: ext.toUpperCase(),
      previewMode: "download",
      badgeClassName:
        "bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/35",
    };
  }

  if (["ppt", "pptx"].includes(ext)) {
    return {
      ext,
      label: ext.toUpperCase(),
      previewMode: "download",
      badgeClassName:
        "bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:ring-amber-400/35",
    };
  }

  return {
    ext: ext || "file",
    label: ext ? ext.toUpperCase() : "FILE",
    previewMode: "download",
    badgeClassName:
      "bg-slate-100 text-slate-700 ring-slate-200 dark:bg-dark-elevated dark:text-slate-300 dark:ring-dark-border",
  };
}

export function getAllDocuments(): readonly PublicDocument[] {
  return [...PUBLIC_DOCUMENTS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}
