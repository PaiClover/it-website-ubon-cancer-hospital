/**
 * ลวดลายวงแหวนเส้นบางสไตล์เรขาคณิต IT แบบสีพื้นเรียบ (ไม่ไล่เฉดสี)
 * ใช้ประดับพื้นหลังแบนเนอร์ส่วนหัวของหน้าย่อยทุกหน้าอย่างนุ่มนวลและคมชัด
 */
export function PageHeaderAura() {
  return (
    <>
      <div
        aria-hidden="true"
        className="animate-ambient-slow pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-medical-400/15"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-alt pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full border border-cyber-400/12"
      />
    </>
  );
}
