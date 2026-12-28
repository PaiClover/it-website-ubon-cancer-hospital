export interface NavbarLinkItem {
  type: "link";
  label: string;
  href: string;
}

export interface NavbarDropdownLinkItem {
  label: string;
  href: string;
}

export interface NavbarDropdownItem {
  type: "dropdown";
  id: string;
  label: string;
  items: readonly NavbarDropdownLinkItem[];
}

export type NavbarItem = NavbarLinkItem | NavbarDropdownItem;

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  items: readonly FooterLinkItem[];
}

/** โครงสร้างเมนูหลักบนแถบ Navbar (รองรับเมนูดรอปดาวน์) */
export const NAVBAR_ITEMS: readonly NavbarItem[] = [
  {
    type: "link",
    label: "หน้าแรก",
    href: "/",
  },
  {
    type: "dropdown",
    id: "about",
    label: "แนะนำหน่วยงาน",
    items: [
      {
        label: "เกี่ยวกับหน่วยงาน",
        href: "/about",
      },
      {
        label: "บุคลากร",
        href: "/team",
      },
    ],
  },
  {
    type: "dropdown",
    id: "pr",
    label: "ประชาสัมพันธ์",
    items: [
      {
        label: "ข่าวสาร",
        href: "/news",
      },
      {
        label: "สื่อประชาสัมพันธ์",
        href: "/pr-media",
      },
      {
        label: "ผลงาน",
        href: "/portfolio",
      },
    ],
  },
  {
    type: "dropdown",
    id: "services",
    label: "บริการและเอกสาร",
    items: [
      {
        label: "คู่มือการใช้งาน",
        href: "/manuals",
      },
      {
        label: "เอกสารเผยแพร่",
        href: "/documents",
      },
      {
        label: "แบบฟอร์มขอใช้บริการ",
        href: "/service-forms",
      },
    ],
  },
  {
    type: "link",
    label: "ติดต่อเรา",
    href: "/contact",
  },
] as const;

/** กลุ่มเมนูลิงก์ใน Footer จัดหมวดหมู่สอดคล้องกับ Navbar หลัก */
export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    title: "หน่วยงาน",
    items: [
      { label: "หน้าแรก", href: "/" },
      { label: "เกี่ยวกับหน่วยงาน", href: "/about" },
      { label: "บุคลากร", href: "/team" },
      { label: "ติดต่อเรา", href: "/contact" },
    ],
  },
  {
    title: "ประชาสัมพันธ์",
    items: [
      { label: "ข่าวสาร", href: "/news" },
      { label: "สื่อประชาสัมพันธ์", href: "/pr-media" },
      { label: "ผลงานและนวัตกรรม", href: "/portfolio" },
    ],
  },
  {
    title: "บริการและเอกสาร",
    items: [
      { label: "คู่มือการใช้งาน", href: "/manuals" },
      { label: "เอกสารเผยแพร่", href: "/documents" },
      { label: "แบบฟอร์มขอใช้บริการ", href: "/service-forms" },
      { label: "ค้นหาข้อมูล", href: "/search" },
    ],
  },
] as const;

export interface FooterLegalLink {
  label: string;
  /** พาธไฟล์ PDF ในโฟลเดอร์ public/documents/ (สามารถนำไฟล์ PDF จริงมาวางแทนชื่อเดิมได้ทันที) */
  href: string;
}

/**
 * เอกสารนโยบายด้านการคุ้มครองข้อมูลส่วนบุคคลในแถบล่างของ Footer
 * สามารถอัปเดตไฟล์ PDF ฉบับใหม่ได้โดยวางทับในโฟลเดอร์ public/documents/ หรือแก้พาธ href ด้านล่าง
 */
export const FOOTER_LEGAL_LINKS: readonly FooterLegalLink[] = [
  {
    label: "นโยบายการคุ้มครองข้อมูลส่วนบุคคล",
    href: "/documents/policy_pdpa_dms.pdf",
  },
  {
    label: "หนังสือแจ้งการประมวลผลข้อมูลส่วนบุคคล",
    href: "/documents/privacy_notice.pdf",
  },
] as const;
