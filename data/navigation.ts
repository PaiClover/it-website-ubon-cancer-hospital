export interface NavItem {
  label: string;
  href: string;
  description: string;
}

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
    label: "บอร์ดผลงาน",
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
