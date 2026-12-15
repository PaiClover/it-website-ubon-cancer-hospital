/**
 * ข้อมูล "แบบฟอร์มขอใช้บริการระบบสารสนเทศ" งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * วิธีเพิ่มหรือแก้ไขรายการแบบฟอร์ม:
 * 1. แก้ไขหรือเพิ่มรายการใน SERVICE_REQUEST_FORMS ด้านล่าง
 * 2. ระบุชื่อบริการ (title), คำอธิบาย (description) และลิงก์แบบฟอร์ม (formUrl) เช่น Google Forms
 * 3. เลือกไอคอน (icon): "mail" | "workspace" | "wifi" | "nas" | "cloud"
 */

export type ServiceFormIconKey =
  | "mail"
  | "workspace"
  | "wifi"
  | "nas"
  | "cloud";

export interface ServiceRequestForm {
  id: string;
  code: string;
  title: string;
  description: string;
  formUrl: string;
  icon: ServiceFormIconKey;
  /** คำสำคัญสำหรับช่วยค้นหาข้อมูลในเว็บไซต์ */
  tags: readonly string[];
}

export const SERVICE_REQUEST_FORMS: readonly ServiceRequestForm[] = [
  {
    id: "hospital-email",
    code: "FORM-01",
    title: "Email โรงพยาบาล",
    description:
      "ขอบัญชีอีเมลทางการของโรงพยาบาล ภายใต้โดเมน @uboncancer.go.th (สำหรับบุคลากรภายใน)",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdTrcSuOl5SDuNItyuD2tTWbu6nVFasnmLhjtQ1XJ1PNx5uMw/viewform",
    icon: "mail",
    tags: ["Email", "อีเมล", "@uboncancer.go.th", "บัญชีอีเมล", "บุคลากร"],
  },
  {
    id: "gmail-google-workspace",
    code: "FORM-02",
    title: "Gmail (Google Workspace)",
    description:
      "ขอบัญชี Gmail สำหรับหน่วยงานภายใน เพื่อใช้รับ-ส่งอีเมลและบริการของ Google",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc5-hMRHxMIUxCcBjh5SLLu2CmAmgt0EDAqnYxpdcBq4J4m2Q/viewform",
    icon: "workspace",
    tags: ["Gmail", "Google Workspace", "อีเมลหน่วยงาน", "Google"],
  },
  {
    id: "internet-account",
    code: "FORM-03",
    title: "Internet Account",
    description:
      "ขอบัญชีและรหัสผ่านสำหรับเชื่อมต่ออินเทอร์เน็ตเครือข่ายโรงพยาบาล (UBCH)",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc5-hMRHxMIUxCcBjh5SLLu2CmAmgt0EDAqnYxpdcBq4J4m2Q/viewform",
    icon: "wifi",
    tags: ["Internet", "Internet Account", "Wi-Fi", "อินเทอร์เน็ต", "เครือข่าย", "UBCH"],
  },
  {
    id: "nas-shared-storage",
    code: "FORM-04",
    title: "NAS (พื้นที่เก็บข้อมูลส่วนกลาง)",
    description:
      "ขอพื้นที่จัดเก็บและแชร์ไฟล์ข้อมูลร่วมกันภายในหน่วยงานผ่านเครือข่ายโรงพยาบาล",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfPfwh318A8qag5zr_PqZFXOrULNvYpKWN71-1SmBWwcj_8SA/viewform",
    icon: "nas",
    tags: ["NAS", "พื้นที่เก็บข้อมูลส่วนกลาง", "แชร์ไฟล์", "เครือข่าย", "Storage"],
  },
  {
    id: "cloud-storage",
    code: "FORM-05",
    title: "Cloud (พื้นที่เก็บข้อมูลออนไลน์)",
    description:
      "ขอพื้นที่จัดเก็บและสำรองข้อมูลออนไลน์ (Cloud Storage) สำหรับงานของหน่วยงาน",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdVD8dZyKnAd2fwNhRyE0fdjDzQDo-jXoclHrttVMiG74yXhw/viewform",
    icon: "cloud",
    tags: ["Cloud", "Cloud Storage", "สำรองข้อมูล", "พื้นที่เก็บข้อมูลออนไลน์"],
  },
] as const;
