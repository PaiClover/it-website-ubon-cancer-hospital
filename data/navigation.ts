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
    description:
      "ศูนย์รวมข่าวสาร ผลงาน เอกสาร คู่มือ แบบฟอร์ม และสื่อประชาสัมพันธ์",
  },
  {
    label: "เกี่ยวกับหน่วยงาน",
    href: "/about",
    description:
      "รู้จักบทบาทหน้าที่ โครงสร้างสังกัด วิสัยทัศน์ พันธกิจ และขอบเขตงานบริการ",
  },
  {
    label: "ข่าวสาร",
    href: "/news",
    description:
      "ติดตามประกาศบำรุงรักษาระบบ แจ้งเตือนความปลอดภัย และข่าวประชาสัมพันธ์",
  },
  {
    label: "ผลงาน",
    href: "/portfolio",
    description:
      "รวมระบบสารสนเทศ โครงสร้างเครือข่าย และบริการดิจิทัลที่พัฒนาเพื่อโรงพยาบาล",
  },
  {
    label: "ติดต่อเรา",
    href: "/contact",
    description:
      "ดูที่ตั้ง เวลาให้บริการ เบอร์โทรภายใน อีเมล LINE และแผนที่การเดินทาง",
  },
] as const;

export const FOOTER_RESOURCE_LINKS: readonly NavItem[] = [
  {
    label: "ค้นหาข้อมูล",
    href: "/search",
    description:
      "ค้นหาข่าวสาร ผลงาน เอกสาร คู่มือ และข้อมูลภายในเว็บไซต์ได้ทันที",
  },
  {
    label: "แผนผังเว็บไซต์",
    href: "/sitemap",
    description: "ดูรายการหน้าและเนื้อหาทั้งหมดภายในเว็บไซต์",
  },
  {
    label: "XML Sitemap",
    href: "/sitemap.xml",
    description: "ไฟล์แผนผังโครงสร้างเว็บไซต์สำหรับระบบค้นหา (Search Engine)",
  },
] as const;
