/**
 * แสงออร่าสี Medical Teal และ Tech Cyan เคลื่อนไหวนุ่มนวลช้าๆ
 * ใช้ประดับพื้นหลังแบนเนอร์ส่วนหัวของหน้าย่อยทุกหน้าให้กลมกลืนกับหน้าแรก
 */
export function PageHeaderAura() {
  return (
    <>
      <div
        aria-hidden="true"
        className="animate-ambient-slow pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-medical-500/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-ambient-alt pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyber-500/12 blur-3xl"
      />
    </>
  );
}
