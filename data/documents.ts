/**
 * ข้อมูล "เอกสารเผยแพร่" งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * วิธีเพิ่มหรือเปลี่ยนไฟล์เอกสารจริง (รองรับ .pdf, .docx, .xlsx, .pptx, .png, .jpg, .webp, .zip ฯลฯ):
 * 1. นำไฟล์เอกสารไปวางในโฟลเดอร์ public/documents/ เช่น public/documents/my-guide.pdf
 * 2. เพิ่มหรือแก้ไขรายการใน PUBLIC_DOCUMENTS ด้านล่าง โดยระบุ fileUrl เป็น "/documents/ชื่อไฟล์.pdf"
 * 3. ระบบจะตรวจสอบนามสกุลไฟล์อัตโนมัติ:
 *    - ไฟล์ .pdf และไฟล์รูปภาพ (.png, .jpg, .webp, .svg) สามารถกด "เปิดดูเอกสาร" ในหน้าเว็บได้ทันที + เปิดแท็บใหม่ + ดาวน์โหลด
 *    - ไฟล์เอกสารสำนักงาน (.docx, .xlsx, .pptx, .zip ฯลฯ) จะแสดงป้ายประเภทไฟล์และปุ่มเปิด/ดาวน์โหลดให้อัตโนมัติ
 * 4. เพิ่มหรือแก้ไขแล้ว หน้าแรก หน้า /documents หน้าเนื้อหา และระบบค้นหาจะอัปเดตให้อัตโนมัติ
 */

export type DocumentCategory =
  | "คู่มือการใช้งาน"
  | "นโยบายและมาตรฐาน"
  | "แบบฟอร์ม"
  | "รายงานและแผนงาน";

export interface PublicDocument {
  id: string;
  title: string;
  description: string;
  category: DocumentCategory;
  /** รูปภาพประกอบสี่เหลี่ยมจัตุรัส 1:1 (ใส่หรือไม่ใส่ก็ได้ เช่น "/images/manuals/ชื่อไฟล์.jpg") */
  coverImage?: string;
  /** พาธไฟล์ภายใน public/documents/ หรือลิงก์เอกสารภายนอก */
  fileUrl: string;
  /** วันที่เผยแพร่รูปแบบ ISO (YYYY-MM-DD) สำหรับเรียงลำดับ */
  publishedAt: string;
  /** วันที่เผยแพร่ภาษาไทยสำหรับแสดงผล */
  publishedAtLabel: string;
  /** รายละเอียดเพิ่มเติมสำหรับแสดงในหน้าเนื้อหา (ใส่หรือไม่ใส่ก็ได้) */
  details?: readonly string[];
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
    title: "คู่มือการใช้งานระบบแจ้งซ่อมและบริการ IT Service Desk",
    description:
      "ขั้นตอนการแจ้งซ่อมคอมพิวเตอร์ เครือข่าย ระบบสารสนเทศ และการติดตามสถานะงาน",
    category: "คู่มือการใช้งาน",
    fileUrl: "/documents/it-service-desk-guide.pdf",
    publishedAt: "2026-12-08",
    publishedAtLabel: "8 ธ.ค. 2569",
    tags: ["IT Service Desk", "คู่มือ", "แจ้งซ่อม", "PDF"],
  },
  {
    id: "cybersecurity-pdpa-guideline",
    title: "แนวปฏิบัติความมั่นคงปลอดภัยไซเบอร์และการคุ้มครองข้อมูลส่วนบุคคล (PDPA)",
    description:
      "แนวทางตั้งรหัสผ่าน ตรวจสอบฟิชชิง ปกป้องข้อมูลผู้ป่วย และแจ้งเหตุผิดปกติทางไซเบอร์",
    category: "นโยบายและมาตรฐาน",
    fileUrl: "/documents/cybersecurity-pdpa-guideline.pdf",
    publishedAt: "2026-11-24",
    publishedAtLabel: "24 พ.ย. 2569",
    tags: ["Cybersecurity", "PDPA", "ความปลอดภัยข้อมูล", "นโยบาย", "PDF"],
  },
  {
    id: "his-access-request-form",
    title: "แบบฟอร์มขอเปิดสิทธิ์ใช้งานระบบสารสนเทศโรงพยาบาล (HIS / เครือข่าย)",
    description:
      "แบบคำขอเปิดบัญชี ปรับสิทธิ์ระบบ HIS, Wi-Fi ภายใน และอีเมลหน่วยงาน",
    category: "แบบฟอร์ม",
    fileUrl: "/documents/his-access-request-form.pdf",
    publishedAt: "2026-10-18",
    publishedAtLabel: "18 ต.ค. 2569",
    tags: ["HIS", "แบบฟอร์ม", "ขอเปิดสิทธิ์", "เครือข่าย", "PDF"],
  },
  {
    id: "digital-health-plan-2569",
    title: "สรุปแผนพัฒนาโครงสร้างพื้นฐานดิจิทัลการแพทย์ ประจำปีงบประมาณ 2569",
    description:
      "ภาพรวมแผนยกระดับเครือข่าย 10 Gbps ระบบ Smart Cancer Service และความปลอดภัยไซเบอร์",
    category: "รายงานและแผนงาน",
    fileUrl: "/documents/digital-health-plan-2569.pdf",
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
}

/** ดึงนามสกุลไฟล์จาก URL (ไม่รวม query string หรือ hash) */
function getDocumentExtension(fileUrl: string): string {
  const cleanUrl = fileUrl.split(/[?#]/)[0] ?? "";
  const lastDot = cleanUrl.lastIndexOf(".");
  if (lastDot === -1) return "";
  return cleanUrl.slice(lastDot + 1).toLowerCase();
}

/** จำแนกรูปแบบไฟล์และสิทธิ์พรีวิวในหน้าเว็บอัตโนมัติ */
export function getDocumentFormatInfo(fileUrl: string): DocumentFormatInfo {
  const ext = getDocumentExtension(fileUrl);

  if (ext === "pdf") {
    return { ext, label: "PDF", previewMode: "pdf" };
  }

  if (["png", "jpg", "jpeg", "webp", "svg", "gif"].includes(ext)) {
    return { ext, label: ext.toUpperCase(), previewMode: "image" };
  }

  if (ext === "txt") {
    return { ext, label: "TXT", previewMode: "text" };
  }

  return {
    ext: ext || "file",
    label: ext ? ext.toUpperCase() : "FILE",
    previewMode: "download",
  };
}

export function getAllDocuments(): readonly PublicDocument[] {
  return [...PUBLIC_DOCUMENTS].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function getDocumentBySlug(slug: string): PublicDocument | undefined {
  return PUBLIC_DOCUMENTS.find((item) => item.id === slug);
}
