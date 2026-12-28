/**
 * ข้อมูล "แบบฟอร์มขอใช้บริการระบบสารสนเทศ" งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * วิธีเพิ่มหรือแก้ไขรายการแบบฟอร์ม:
 * 1. แก้ไขหรือเพิ่มรายการใน SERVICE_REQUEST_FORMS ด้านล่าง
 * 2. ระบุชื่อบริการ (title), คำอธิบาย (description) และลิงก์แบบฟอร์ม (formUrl) เช่น Google Forms
 * 3. เลือกไอคอน (icon): "mail" | "workspace" | "wifi" | "nas" | "cloud"
 * 4. วิธีเปลี่ยนรูปภาพประกอบ (แนะนำสัดส่วน 1:1 สี่เหลี่ยมจัตุรัส เช่น .jpg / .png / .webp):
 *    นำไฟล์รูปไปวางใน public/images/service-forms/ แล้วแก้พาธที่ฟิลด์ coverImage ในแต่ละรายการ
 * 5. เพิ่มหรือแก้ไขแล้ว หน้าแรก หน้า /service-forms หน้าเนื้อหา และระบบค้นหาจะอัปเดตให้อัตโนมัติ
 */

export type ServiceFormIconKey =
  | "mail"
  | "workspace"
  | "wifi"
  | "nas"
  | "cloud";

export interface ServiceRequestForm {
  id: string;
  title: string;
  description: string;
  formUrl: string;
  icon: ServiceFormIconKey;
  /** รูปภาพประกอบสี่เหลี่ยมจัตุรัส 1:1 (ใส่หรือไม่ใส่ก็ได้ เช่น "/images/service-forms/ชื่อไฟล์.png") */
  coverImage?: string;
  /** รายละเอียดเพิ่มเติมสำหรับแสดงในหน้าเนื้อหา (ใส่หรือไม่ใส่ก็ได้) */
  details?: readonly string[];
  /** คำสำคัญสำหรับช่วยค้นหาข้อมูลในเว็บไซต์ */
  tags: readonly string[];
}

export const SERVICE_REQUEST_FORMS: readonly ServiceRequestForm[] = [
  {
    id: "hospital-email",
    title: "Email โรงพยาบาล",
    description:
      "ขอบัญชีอีเมลทางการของโรงพยาบาล ภายใต้โดเมน @uboncancer.go.th (สำหรับบุคลากรภายใน)",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdTrcSuOl5SDuNItyuD2tTWbu6nVFasnmLhjtQ1XJ1PNx5uMw/viewform",
    icon: "mail",
    coverImage: "/images/service-forms/icon_email.png",
    tags: ["Email", "อีเมล", "@uboncancer.go.th", "บัญชีอีเมล", "บุคลากร"],
  },
  {
    id: "gmail-google-workspace",
    title: "Gmail (Google Workspace)",
    description:
      "ขอบัญชี Gmail สำหรับหน่วยงานภายใน เพื่อใช้รับ-ส่งอีเมลและบริการของ Google",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc5-hMRHxMIUxCcBjh5SLLu2CmAmgt0EDAqnYxpdcBq4J4m2Q/viewform",
    icon: "workspace",
    coverImage: "/images/service-forms/logo_gmail.png",
    tags: ["Gmail", "Google Workspace", "อีเมลหน่วยงาน", "Google"],
  },
  {
    id: "internet-account",
    title: "Internet Account",
    description:
      "ขอบัญชีและรหัสผ่านสำหรับเชื่อมต่ออินเทอร์เน็ตเครือข่ายโรงพยาบาล (UBCH)",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSc5-hMRHxMIUxCcBjh5SLLu2CmAmgt0EDAqnYxpdcBq4J4m2Q/viewform",
    icon: "wifi",
    coverImage: "/images/service-forms/icon_wifi.png",
    tags: ["Internet", "Internet Account", "Wi-Fi", "อินเทอร์เน็ต", "เครือข่าย", "UBCH"],
  },
  {
    id: "nas-shared-storage",
    title: "NAS (พื้นที่เก็บข้อมูลส่วนกลาง)",
    description:
      "ขอพื้นที่จัดเก็บและแชร์ไฟล์ข้อมูลร่วมกันภายในหน่วยงานผ่านเครือข่ายโรงพยาบาล",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSfPfwh318A8qag5zr_PqZFXOrULNvYpKWN71-1SmBWwcj_8SA/viewform",
    icon: "nas",
    coverImage: "/images/service-forms/icon_nas.png",
    tags: ["NAS", "พื้นที่เก็บข้อมูลส่วนกลาง", "แชร์ไฟล์", "เครือข่าย", "Storage"],
  },
  {
    id: "cloud-storage",
    title: "Cloud (พื้นที่เก็บข้อมูลออนไลน์)",
    description:
      "ขอพื้นที่จัดเก็บและสำรองข้อมูลออนไลน์ (Cloud Storage) สำหรับงานของหน่วยงาน",
    formUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdVD8dZyKnAd2fwNhRyE0fdjDzQDo-jXoclHrttVMiG74yXhw/viewform",
    icon: "cloud",
    coverImage: "/images/service-forms/icon_cloud.png",
    tags: ["Cloud", "Cloud Storage", "สำรองข้อมูล", "พื้นที่เก็บข้อมูลออนไลน์"],
  },
  {
    id: "his-user-account",
    title: "บัญชีผู้ใช้งานระบบสารสนเทศโรงพยาบาล (HIS)",
    description:
      "ขอเปิดบัญชีผู้ใช้งานใหม่ ปรับเปลี่ยนสิทธิ์การเข้าถึง หรือรีเซ็ตรหัสผ่านระบบสารสนเทศโรงพยาบาล",
    // สามารถเปลี่ยนเป็นลิงก์ Google Forms ฉบับจริงของแบบฟอร์มนี้ได้ทันที
    formUrl: "https://docs.google.com/forms/",
    icon: "nas",
    coverImage: "/images/service-forms/cover-his-account.svg",
    details: [
      "แบบฟอร์มสำหรับบุคลากรทางการแพทย์และเจ้าหน้าที่ใหม่ที่ต้องการขอเปิดบัญชีผู้ใช้งานระบบสารสนเทศโรงพยาบาล (HIS) รวมถึงกรณีขอปรับเพิ่ม–ลดสิทธิ์การใช้งานตามภาระงานที่ได้รับมอบหมาย หรือแจ้งรีเซ็ตรหัสผ่าน",
      "การกำหนดสิทธิ์การเข้าถึงข้อมูลผู้ป่วยจะดำเนินการตามบทบาทหน้าที่ของแต่ละวิชาชีพ (Role-Based Access Control) เพื่อให้สอดคล้องกับมาตรฐานการคุ้มครองข้อมูลส่วนบุคคล (PDPA)",
    ],
    tags: [
      "HIS",
      "บัญชีผู้ใช้งาน",
      "ขอเปิดสิทธิ์",
      "รีเซ็ตรหัสผ่าน",
      "ระบบสารสนเทศโรงพยาบาล",
      "แบบฟอร์ม",
    ],
  },
  {
    id: "teleconference-support",
    title: "ระบบประชุมทางไกลและสนับสนุนโสตทัศนูปกรณ์",
    description:
      "ขอใช้ห้องประชุมออนไลน์ (Zoom / Google Meet) และขอรับการสนับสนุนการเชื่อมต่อภาพและเสียงสำหรับการประชุมวิชาการ",
    // สามารถเปลี่ยนเป็นลิงก์ Google Forms ฉบับจริงของแบบฟอร์มนี้ได้ทันที
    formUrl: "https://docs.google.com/forms/",
    icon: "workspace",
    coverImage: "/images/service-forms/cover-teleconference.svg",
    details: [
      "แบบฟอร์มสำหรับแจ้งขอรับการสนับสนุนระบบประชุมทางไกล (Teleconference) การจัดเตรียมลิงก์ประชุมออนไลน์ Zoom หรือ Google Meet รวมถึงการติดตั้งและทดสอบอุปกรณ์ภาพและเสียงสำหรับการประชุมวิชาการ การอบรม และการประชุม Tumor Board",
      "แนะนำให้ยื่นคำขอล่วงหน้าอย่างน้อย 1–2 วันทำการ เพื่อให้เจ้าหน้าที่งานเทคโนโลยีสารสนเทศสามารถจัดตารางและทดสอบสัญญาณเครือข่ายก่อนเริ่มการประชุมได้อย่างราบรื่น",
    ],
    tags: [
      "ประชุมทางไกล",
      "Teleconference",
      "Zoom",
      "Google Meet",
      "โสตทัศนูปกรณ์",
      "ประชุมออนไลน์",
      "แบบฟอร์ม",
    ],
  },
] as const;

export function getAllServiceForms(): readonly ServiceRequestForm[] {
  return SERVICE_REQUEST_FORMS;
}

export function getServiceFormBySlug(
  slug: string
): ServiceRequestForm | undefined {
  return SERVICE_REQUEST_FORMS.find((item) => item.id === slug);
}
