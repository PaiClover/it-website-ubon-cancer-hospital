/**
 * โครงสร้างข้อมูลรูปภาพและบล็อกเนื้อหาสำหรับ ข่าวสาร และ บอร์ดผลงาน
 *
 * วิธีใส่รูปภาพจริงของหน่วยงาน:
 * 1. นำไฟล์รูป (.jpg, .png, .webp หรือ .svg) ไปวางใน:
 *    - public/images/news/       (สำหรับข่าวสาร)
 *    - public/images/portfolio/  (สำหรับบอร์ดผลงาน)
 * 2. อ้างอิงพาธในฟิลด์ content (แทรกระหว่างย่อหน้า) หรือ gallery (แกลเลอรีภาพประกอบ)
 */

export interface MediaImage {
  /** พาธไฟล์รูปในโฟลเดอร์ public เช่น "/images/news/workshop-01.jpg" */
  src: string;
  /** คำอธิบายภาพ (สำคัญต่อ SEO และการเข้าถึงข้อมูล) */
  alt: string;
}

export interface InlineImageBlock extends MediaImage {
  type: "image";
  /** คำบรรยายใต้ภาพสำหรับรูปภาพแทรกระหว่างย่อหน้าในเนื้อหา (ใส่หรือไม่ใส่ก็ได้) */
  caption?: string;
}

/** บล็อกเนื้อหา: เขียนเป็นข้อความย่อหน้าธรรมดา หรือแทรกออบเจ็กต์รูปภาพคั่นระหว่างย่อหน้าได้ทันที */
export type ContentBlock = string | InlineImageBlock;

export function isImageBlock(block: ContentBlock): block is InlineImageBlock {
  return typeof block !== "string" && block.type === "image";
}

/** ดึงข้อความและคำบรรยายภาพทั้งหมดจาก ContentBlock[] สำหรับใช้ในระบบค้นหา */
export function extractContentSearchText(
  blocks: readonly ContentBlock[]
): string {
  return blocks
    .map((block) => {
      if (typeof block === "string") return block;
      return [block.alt, block.caption ?? ""].join(" ");
    })
    .join(" ");
}
