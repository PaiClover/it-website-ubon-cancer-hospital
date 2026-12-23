/**
 * ข้อมูลการติดต่อและที่ตั้งหน่วยงาน (Requirement ข้อ 6)
 * งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี
 *
 * หมายเหตุ: สามารถอัปเดตเบอร์ต่อภายใน, อีเมลเฉพาะงาน IT, ชื่ออาคาร/ชั้น
 * หรือลิงก์ Google Maps Embed เฉพาะอาคารได้จากไฟล์นี้ไฟล์เดียว
 */

export const CONTACT_INFO = {
  unitName: "งานเทคโนโลยีสารสนเทศ",
  parentGroup: "กลุ่มงานดิจิทัลการแพทย์ ภารกิจด้านการพัฒนาระบบสุขภาพ",
  hospitalName: "โรงพยาบาลมะเร็งอุบลราชธานี",
  addressLine1: "405 ถนนคลังอาวุธ ตำบลขามใหญ่",
  addressLine2: "อำเภอเมืองอุบลราชธานี จังหวัดอุบลราชธานี 34000",
  officeLocationNote: "ชั้น 4 อาคารบำบัดและส่งเสริมสุขภาพ",
  phoneInternal: "8122",
  phoneMain: "045-319650 ถึง 59",
  email: "it@uboncancer.go.th",
  /**
   * ช่องทาง LINE ทางการ
   * วิธีเปลี่ยนเป็น QR Code จริง: นำไฟล์รูป (.png, .jpg, .webp) ไปวางใน public/images/contact/
   * แล้วเปลี่ยนพาธในฟิลด์ `qrImage` ด้านล่าง
   */
  lineOfficial: {
    label: "LINE ทางการ",
    id: "@488rrkth",
    qrImage: "/images/contact/line_it_official.png",
    qrAlt: "QR Code LINE ทางการ งานเทคโนโลยีสารสนเทศ (@488rrkth)",
    linkLabel: "ติดต่อเจ้าหน้าที่ผ่าน LINE",
    url: "https://line.me/R/ti/p/@488rrkth",
  },
  serviceHours: [
    {
      label: "จันทร์ – ศุกร์ (ยกเว้นวันหยุดราชการและวันหยุดนักขัตฤกษ์)",
      time: "08.00 – 16.00 น.",
    },
  ],
  googleMap: {
    title: "แผนที่ตั้ง โรงพยาบาลมะเร็งอุบลราชธานี",
    embedUrl:
      "https://www.google.com/maps?q=%E0%B9%82%E0%B8%A3%E0%B8%87%E0%B8%9E%E0%B8%A2%E0%B8%B2%E0%B8%9A%E0%B8%B2%E0%B8%A5%E0%B8%A1%E0%B8%B0%E0%B9%80%E0%B8%A3%E0%B9%87%E0%B8%87%E0%B8%AD%E0%B8%B8%E0%B8%9A%E0%B8%A5%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%B5+405+%E0%B8%96%E0%B8%99%E0%B8%99%E0%B8%84%E0%B8%A5%E0%B8%B1%E0%B8%87%E0%B8%AD%E0%B8%B2%E0%B8%A7%E0%B8%B8%E0%B8%98+%E0%B8%82%E0%B8%B2%E0%B8%A1%E0%B9%83%E0%B8%AB%E0%B8%8D%E0%B9%88+%E0%B8%AD%E0%B8%B8%E0%B8%9A%E0%B8%A5%E0%B8%A3%E0%B8%B2%E0%B8%8A%E0%B8%98%E0%B8%B2%E0%B8%99%E0%B8%B5&hl=th&z=16&output=embed",
  },
} as const;
