import Image from "next/image";
import {
  TEAM_MEMBERS,
  getTeamHead,
  getTeamStaff,
  type TeamMember,
} from "@/data/team";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ShieldCheckIcon, UsersIcon } from "@/components/ui/Icons";

function MemberAvatar({ member }: { member: TeamMember }) {
  const isHead = Boolean(member.isHead);

  if (member.photo) {
    const isSvg = member.photo.toLowerCase().endsWith(".svg");
    return (
      <div
        className={`relative mx-auto overflow-hidden rounded-2xl bg-slate-100 ring-2 dark:bg-dark-elevated ${
          isHead
            ? "h-36 w-36 ring-medical-500/60 sm:h-40 sm:w-40"
            : "h-28 w-28 ring-slate-200 dark:ring-dark-border"
        }`}
      >
        <Image
          src={member.photo}
          alt={`${member.name} — ${member.position}`}
          fill
          sizes={isHead ? "160px" : "112px"}
          unoptimized={isSvg}
          className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      aria-label={`กรอบรอใส่รูปถ่ายของ ${member.name}`}
      className={`relative mx-auto flex items-center justify-center overflow-hidden rounded-2xl ring-2 ${
        isHead
          ? "h-36 w-36 bg-gradient-to-br from-navy-900 via-navy-800 to-medical-700 text-medical-100 ring-medical-500/50 sm:h-40 sm:w-40"
          : "h-28 w-28 bg-gradient-to-br from-navy-50 to-medical-50 text-navy-700 ring-slate-200/90 dark:from-dark-elevated dark:to-navy-900 dark:text-medical-300 dark:ring-dark-border"
      }`}
    >
      {/* ลวดลายเส้นตารางบางๆ สไตล์ IT */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isHead ? "bg-tech-grid-dark opacity-70" : "bg-tech-grid opacity-60"
        }`}
      />

      {/* ไอคอนรูปบุคคลสุภาพ (ใช้ชั่วคราวจนกว่าจะใส่รูปถ่ายจริงใน data/team.ts) */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`relative ${isHead ? "h-20 w-20" : "h-16 w-16"}`}
      >
        <circle
          cx="32"
          cy="24"
          r="11"
          fill="currentColor"
          fillOpacity={isHead ? "0.28" : "0.18"}
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <path
          d="M14 54c1.6-10.2 8.4-16 18-16s16.4 5.8 18 16"
          fill="currentColor"
          fillOpacity={isHead ? "0.22" : "0.14"}
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function TeamSection() {
  const head = getTeamHead();
  const staff = getTeamStaff();

  return (
    <section
      id="team"
      aria-labelledby="team-section-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      {/* ส่วนหัวหมวดบุคลากร */}
      <ScrollReveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-medical-50 px-3 py-1 font-mono text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
              <UsersIcon className="h-3.5 w-3.5" />
              <span>OUR IT TEAM</span>
            </div>
            <h2
              id="team-section-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100"
            >
              บุคลากรงานเทคโนโลยีสารสนเทศ
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              คณะทำงานด้านเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์ ภารกิจด้านการพัฒนาระบบสุขภาพ โรงพยาบาลมะเร็งอุบลราชธานี
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 shadow-xs sm:self-auto dark:border-dark-border dark:bg-dark-surface dark:text-slate-300">
            <span>จำนวนบุคลากร</span>
            <span className="font-mono text-base font-bold text-medical-700 dark:text-medical-400">
              {TEAM_MEMBERS.length}
            </span>
            <span>ท่าน</span>
          </div>
        </div>
      </ScrollReveal>

      {/* แถวบน: หัวหน้างานเทคโนโลยีสารสนเทศ (กึ่งกลาง 1 การ์ดเด่น) */}
      {head && (
        <ScrollReveal delayMs={60}>
          <div className="mt-10 flex flex-col items-center">
            <article className="card-lift group relative w-full max-w-md overflow-hidden rounded-2xl border border-medical-500/40 bg-white p-6 text-center shadow-sm hover:border-medical-500 hover:shadow-md sm:p-7 dark:border-medical-500/40 dark:bg-dark-surface">
              {/* แถบสีเน้นด้านบนการ์ดหัวหน้างาน */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy-900 via-medical-600 to-cyber-500"
              />

              <MemberAvatar member={head} />

              {head.roleLabel && (
                <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-medical-50 px-3 py-1 text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                  <ShieldCheckIcon className="h-3.5 w-3.5" />
                  <span>{head.roleLabel}</span>
                </div>
              )}

              <h3 className="mt-3 text-lg font-bold tracking-tight text-navy-900 sm:text-xl dark:text-slate-100">
                {head.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                {head.position}
              </p>
            </article>

            {/* เส้นเชื่อมโครงสร้างทีมจากหัวหน้างานลงสู่ทีมบุคลากร */}
            <div
              aria-hidden="true"
              className="hidden h-8 w-px bg-slate-300 sm:block dark:bg-dark-border"
            />
            <div
              aria-hidden="true"
              className="hidden h-px w-3/4 max-w-4xl bg-slate-200 lg:block dark:bg-dark-border"
            />
          </div>
        </ScrollReveal>
      )}

      {/* แถวล่าง: ทีมบุคลากร 8 ท่าน (ตาราง 4 คอลัมน์ × 2 แถว บนจอใหญ่) */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
        {staff.map((member, index) => (
          <ScrollReveal
            key={member.id}
            delayMs={(index % 4) * 65}
            className="h-full"
          >
            <article className="card-lift group flex h-full flex-col items-center rounded-2xl border border-slate-200/90 bg-white p-5 text-center shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50">
              <MemberAvatar member={member} />

              <h3 className="mt-4 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                {member.name}
              </h3>

              <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                {member.position}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
