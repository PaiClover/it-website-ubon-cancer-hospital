export interface NavItem {
  label: string;
  href: string;
  description: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  {
    label: "หน้าแรก",
    href: "/",
    description: "ภาพรวมข่าวสาร ผลงานเด่น และข้อมูลสำคัญ",
  },
  {
    label: "เกี่ยวกับหน่วยงาน",
    href: "/about",
    description: "แนะนำงานเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์",
  },
  {
    label: "ข่าวสาร",
    href: "/news",
    description: "ข่าวประชาสัมพันธ์ แจ้งเตือนระบบ และประกาศสำคัญด้านไอที",
  },
  {
    label: "บอร์ดผลงาน",
    href: "/portfolio",
    description: "ผลงานการพัฒนาระบบและนวัตกรรมดิจิทัลการแพทย์",
  },
  {
    label: "ติดต่อเรา",
    href: "/contact",
    description: "ที่อยู่ ช่องทางการติดต่อ และแผนที่ Google Map",
  },
] as const;

export const FOOTER_RESOURCE_LINKS: readonly NavItem[] = [
  {
    label: "ค้นหาข้อมูลในเว็บไซต์",
    href: "/search",
    description: "ค้นหาข่าวสาร ผลงาน และข้อมูลหน่วยงานแบบทันที",
  },
  {
    label: "แผนผังเว็บไซต์ (Sitemap)",
    href: "/sitemap",
    description: "โครงสร้างหน้าทั้งหมดภายในเว็บไซต์",
  },
  {
    label: "XML Sitemap (SEO)",
    href: "/sitemap.xml",
    description: "แผนผังเว็บไซต์สำหรับระบบค้นหา (Search Engine)",
  },
] as const;
