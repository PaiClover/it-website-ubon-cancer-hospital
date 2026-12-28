export interface NavItem {
  label: string;
  href: string;
  description: string;
}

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

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  {
    label: "หน้าแรก",
    href: "/",
    description: "ข่าวสาร ผลงาน เอกสาร แบบฟอร์ม และคู่มือ",
  },
  {
    label: "เกี่ยวกับหน่วยงาน",
    href: "/about",
    description: "วิสัยทัศน์ พันธกิจ บุคลากร และขอบเขตบริการ",
  },
  {
    label: "ข่าวสาร",
    href: "/news",
    description: "ประกาศระบบ แจ้งเตือนความปลอดภัย และข่าวไอที",
  },
  {
    label: "ผลงาน",
    href: "/portfolio",
    description: "ผลงานพัฒนาระบบและนวัตกรรมดิจิทัลการแพทย์",
  },
  {
    label: "ติดต่อเรา",
    href: "/contact",
    description: "ที่ตั้ง เบอร์โทรภายใน 8122 และแผนที่ Google Map",
  },
] as const;

export const FOOTER_RESOURCE_LINKS: readonly NavItem[] = [
  {
    label: "ค้นหาข้อมูล",
    href: "/search",
    description: "ค้นหาข่าวสาร ผลงาน เอกสาร และคู่มือ",
  },
  {
    label: "แผนผังเว็บไซต์",
    href: "/sitemap",
    description: "รวมหน้าทั้งหมดของเว็บไซต์",
  },
  {
    label: "XML Sitemap",
    href: "/sitemap.xml",
    description: "ไฟล์แผนผังสำหรับ Search Engine",
  },
] as const;
