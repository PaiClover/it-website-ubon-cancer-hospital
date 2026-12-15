/**
 * ข้อมูลแนะนำหน่วยงาน (Requirement ข้อ 5)
 * งานเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์ ภารกิจด้านการพัฒนาระบบสุขภาพ
 * โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * หมายเหตุ: สามารถแก้ไขข้อความ วิสัยทัศน์ พันธกิจ หรือขอบเขตงานได้จากไฟล์นี้ไฟล์เดียว
 */

export type ResponsibilityIconKey = "code" | "server" | "shield" | "headset";

export interface OrgHierarchyLevel {
  level: string;
  name: string;
  highlight?: boolean;
}

export interface CoreResponsibility {
  id: string;
  icon: ResponsibilityIconKey;
  title: string;
  subtitle: string;
  description: string;
  items: readonly string[];
}

export interface DigitalStandard {
  code: string;
  title: string;
  description: string;
}

export const ORG_HIERARCHY: readonly OrgHierarchyLevel[] = [
  {
    level: "หน่วยงานต้นสังกัด",
    name: "กรมการแพทย์ กระทรวงสาธารณสุข",
  },
  {
    level: "สถานพยาบาล",
    name: "โรงพยาบาลมะเร็งอุบลราชธานี",
  },
  {
    level: "ภารกิจ",
    name: "ภารกิจด้านการพัฒนาระบบสุขภาพ",
  },
  {
    level: "กลุ่มงาน",
    name: "กลุ่มงานดิจิทัลการแพทย์",
  },
  {
    level: "หน่วยงานปฏิบัติการ",
    name: "งานเทคโนโลยีสารสนเทศ",
    highlight: true,
  },
] as const;

export const ABOUT_INTRO = {
  eyebrow: "ABOUT IT UNIT",
  heading: "งานเทคโนโลยีสารสนเทศ",
  subheading:
    "กลุ่มงานดิจิทัลการแพทย์ ภารกิจด้านการพัฒนาระบบสุขภาพ โรงพยาบาลมะเร็งอุบลราชธานี",
  summary:
    "หน่วยงานหลักด้านการพัฒนาและดูแลระบบสารสนเทศทางการแพทย์ โครงสร้างพื้นฐานเครือข่าย และความมั่นคงปลอดภัยไซเบอร์ เพื่อสนับสนุนการรักษาผู้ป่วยโรคมะเร็งอย่างแม่นยำ รวดเร็ว และปลอดภัย",
  paragraphs: [
    "มุ่งขับเคลื่อนสู่โรงพยาบาลอัจฉริยะ (Smart Hospital) ผ่านการพัฒนาระบบสารสนเทศโรงพยาบาล (HIS) การเชื่อมโยงข้อมูลสุขภาพ ระบบสำรองข้อมูลที่พร้อมใช้งานตลอด 24 ชั่วโมง และการคุ้มครองข้อมูลผู้ป่วยตามมาตรฐาน PDPA",
  ],
  vision: {
    title: "วิสัยทัศน์",
    content:
      "เป็นศูนย์กลางเทคโนโลยีสารสนเทศทางการแพทย์ที่มั่นคง ปลอดภัย และทันสมัย เพื่อยกระดับการดูแลผู้ป่วยโรคมะเร็งอย่างยั่งยืน",
  },
  missions: [
    "พัฒนาและดูแลระบบสารสนเทศทางการแพทย์ให้ถูกต้อง รวดเร็ว และเชื่อมโยงข้อมูลได้ต่อเนื่อง",
    "บริหารเครือข่าย ศูนย์ข้อมูล (Data Center) และระบบสำรองข้อมูลให้พร้อมใช้งาน 24 ชั่วโมง",
    "ยกระดับความมั่นคงปลอดภัยไซเบอร์และการคุ้มครองข้อมูลสุขภาพตามมาตรฐาน PDPA",
    "ให้บริการ IT Support และส่งเสริมทักษะดิจิทัลแก่บุคลากรทุกกลุ่มงานอย่างทั่วถึง",
  ],
} as const;

export const CORE_RESPONSIBILITIES: readonly CoreResponsibility[] = [
  {
    id: "his-software",
    icon: "code",
    title: "พัฒนาระบบสารสนเทศและซอฟต์แวร์",
    subtitle: "HIS, Web Portal & Digital Health",
    description:
      "พัฒนาและดูแลระบบสารสนเทศทางการแพทย์ เว็บไซต์ และแอปพลิเคชันภายในโรงพยาบาล",
    items: [
      "ดูแลและปรับปรุงระบบสารสนเทศโรงพยาบาล (HIS)",
      "พัฒนาเว็บแอปพลิเคชัน แดชบอร์ด และระบบลดขั้นตอนงาน",
      "เชื่อมโยงข้อมูลสุขภาพกับเครือข่ายกระทรวงสาธารณสุข",
    ],
  },
  {
    id: "infrastructure",
    icon: "server",
    title: "โครงสร้างพื้นฐานเครือข่ายและเซิร์ฟเวอร์",
    subtitle: "Network, Data Center & Backup",
    description:
      "บริหารเครือข่ายความเร็วสูง เครื่องแม่ข่าย และระบบสำรองข้อมูลให้ทำงานต่อเนื่อง",
    items: [
      "ดูแลเครือข่ายภายใน (LAN/Wi-Fi) และใยแก้วนำแสง",
      "บริหารเครื่องแม่ข่ายและเฝ้าระวังระบบ 24 ชั่วโมง",
      "สำรองและกู้คืนข้อมูลฉุกเฉิน (Backup & DR)",
    ],
  },
  {
    id: "cybersecurity",
    icon: "shield",
    title: "ความมั่นคงปลอดภัยไซเบอร์และข้อมูล",
    subtitle: "Cybersecurity, HA IT & PDPA",
    description:
      "เฝ้าระวัง ป้องกันภัยคุกคามทางไซเบอร์ และกำกับดูแลการเข้าถึงข้อมูลผู้ป่วย",
    items: [
      "บริหาร Firewall, Endpoint Protection และระบบ Log",
      "กำกับสิทธิ์เข้าถึงข้อมูลตามมาตรฐาน PDPA และ พ.ร.บ. ไซเบอร์",
      "สื่อสารแจ้งเตือนและสร้างความตระหนักรู้ด้านความปลอดภัย",
    ],
  },
  {
    id: "support-training",
    icon: "headset",
    title: "บริการสนับสนุนด้านไอที (IT Support)",
    subtitle: "IT Service Desk & Digital Literacy",
    description:
      "บริการแจ้งซ่อม ให้คำปรึกษาการใช้งานระบบ อุปกรณ์คอมพิวเตอร์ และอบรมบุคลากร",
    items: [
      "ซ่อมบำรุงคอมพิวเตอร์ เครื่องพิมพ์ และอุปกรณ์ต่อพ่วง",
      "จัดทำคู่มือการใช้งานและแก้ไขปัญหาเบื้องต้น",
      "สนับสนุนระบบประชุมทางไกลและการแพทย์ทางไกล (Telemedicine)",
    ],
  },
] as const;

export const DIGITAL_STANDARDS: readonly DigitalStandard[] = [
  {
    code: "SMART HOSPITAL",
    title: "โรงพยาบาลอัจฉริยะ",
    description: "ลดกระดาษและขั้นตอนซ้ำซ้อนด้วยระบบดิจิทัลที่เชื่อมโยงครบวงจร",
  },
  {
    code: "SECURITY FIRST",
    title: "ปลอดภัยตามมาตรฐาน PDPA",
    description: "คุ้มครองความลับ ความถูกต้อง และความพร้อมใช้งานของข้อมูลผู้ป่วย",
  },
  {
    code: "HIGH AVAILABILITY",
    title: "รวดเร็วและเสถียร",
    description: "ระบบตอบสนองไว ดูแลรักษาง่าย และเฝ้าระวังเพื่อลดเวลาหยุดชะงัก",
  },
  {
    code: "USER-CENTRIC",
    title: "ใช้งานง่ายตอบโจทย์หน้างาน",
    description: "พัฒนาจากปัญหาจริงเพื่ออำนวยความสะดวกแก่บุคลากรและผู้รับบริการ",
  },
] as const;
