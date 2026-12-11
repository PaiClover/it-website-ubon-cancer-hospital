/**
 * ข้อมูลบุคลากรงานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี (จำนวน 9 ท่าน)
 *
 * วิธีใส่รูปถ่ายจริงของบุคลากร:
 * 1. นำไฟล์รูปถ่าย (.jpg, .png หรือ .webp แนะนำอัตราส่วนแนวตั้ง 3:4 หรือสี่เหลี่ยมจัตุรัส)
 *    ไปวางในโฟลเดอร์ public/images/team/ เช่น public/images/team/apichat.jpg
 * 2. เพิ่มฟิลด์ photo ในรายการของแต่ละท่าน เช่น:
 *    photo: "/images/team/apichat.jpg",
 * 3. หากยังไม่ได้ใส่รูป ระบบจะแสดงภาพโปรไฟล์สำรองโทนสีของหน่วยงานให้อัตโนมัติ
 */

export interface TeamMember {
  id: string;
  name: string;
  position: string;
  /** ตำแหน่งบริหาร/บทบาทเพิ่มเติม (ถ้ามี) เช่น หัวหน้างานเทคโนโลยีสารสนเทศ */
  roleLabel?: string;
  isHead?: boolean;
  /** พาธไฟล์รูปภาพใน public/images/team/ (ใส่เมื่อพร้อมอัปโหลดรูปจริง) */
  photo?: string;
}

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: "apichat-buayai",
    name: "อภิชาติ บัวใหญ่",
    position: "นักวิชาการคอมพิวเตอร์ชำนาญการ",
    roleLabel: "หัวหน้างานเทคโนโลยีสารสนเทศ",
    isHead: true,
    // photo: "/images/team/apichat.jpg",
  },
  {
    id: "panya-leelachai",
    name: "ปัญญา ลีลาชัย",
    position: "นักวิชาการคอมพิวเตอร์",
    // photo: "/images/team/panya.jpg",
  },
  {
    id: "kritsadawut-samma",
    name: "กฤษฎาวุฒิ สัมมา",
    position: "นักวิชาการคอมพิวเตอร์",
    // photo: "/images/team/kritsadawut.jpg",
  },
  {
    id: "nawaphon-sommueang",
    name: "นวพล สมเมือง",
    position: "นักวิชาการคอมพิวเตอร์",
    // photo: "/images/team/nawaphon.jpg",
  },
  {
    id: "norathep-songkhro",
    name: "นรเทพ สงเคราะห์",
    position: "นักวิชาการคอมพิวเตอร์",
    // photo: "/images/team/norathep.jpg",
  },
  {
    id: "trithep-chaliaotham",
    name: "ตรีเทพ เฉลียวธรรม",
    position: "นักวิชาการคอมพิวเตอร์",
    // photo: "/images/team/trithep.jpg",
  },
  {
    id: "tichanon-yodkaew",
    name: "ทิชานนท์ ยอดแก้ว",
    position: "นักวิชาการคอมพิวเตอร์",
    // photo: "/images/team/tichanon.jpg",
  },
  {
    id: "wayuphak-khamchan",
    name: "วายุภัค คำจันทร์",
    position: "เจ้าพนักงานเครื่องคอมพิวเตอร์",
    // photo: "/images/team/wayuphak.jpg",
  },
  {
    id: "supinya-sathuwan",
    name: "สุภิญญา สาธุวรรณ์",
    position: "เจ้าพนักงานธุรการ",
    // photo: "/images/team/supinya.jpg",
  },
] as const;

export function getTeamHead(): TeamMember | undefined {
  return TEAM_MEMBERS.find((member) => member.isHead);
}

export function getTeamStaff(): readonly TeamMember[] {
  return TEAM_MEMBERS.filter((member) => !member.isHead);
}
