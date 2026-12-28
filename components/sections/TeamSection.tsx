"use client";

import { useLayoutEffect, useState } from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import {
  TEAM_MEMBERS,
  getTeamHead,
  getTeamStaff,
  type TeamMember,
} from "@/data/team";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { PureImageViewer } from "@/components/media/ImageLightbox";
import { ZoomInIcon } from "@/components/ui/Icons";

function MemberAvatar({
  member,
  onPreview,
}: {
  member: TeamMember;
  onPreview?: () => void;
}) {
  const isHead = Boolean(member.isHead);
  const frameClass = isHead
    ? "w-44 aspect-[3/4] sm:w-52"
    : "w-full aspect-[3/4]";

  if (member.photo) {
    const isSvg = member.photo.toLowerCase().endsWith(".svg");
    return (
      <button
        type="button"
        onClick={onPreview}
        aria-label={`คลิกเพื่อดูรูปภาพของ ${member.name}`}
        className={`group/media relative block cursor-zoom-in overflow-hidden bg-slate-100 dark:bg-dark-elevated ${frameClass}`}
      >
        <Image
          src={member.photo}
          alt={`${member.name} — ${member.position}`}
          fill
          sizes={
            isHead
              ? "(max-width: 640px) 176px, 208px"
              : "(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 240px"
          }
          unoptimized={isSvg}
          className="object-cover object-top transition-all duration-300 ease-out group-hover/media:scale-[1.04] group-hover/media:blur-[3px] group-focus-visible/media:scale-[1.04] group-focus-visible/media:blur-[3px] group-active/media:scale-[1.04] group-active/media:blur-[3px]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover/media:opacity-100 group-focus-visible/media:opacity-100 group-active/media:opacity-100"
        >
          <ZoomInIcon className="h-5 w-5 translate-y-1.5 transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:h-6 sm:w-6" />
          <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-[11px] font-semibold tracking-wide transition-transform duration-300 ease-out group-hover/media:translate-y-0 group-focus-visible/media:translate-y-0 group-active/media:translate-y-0 sm:text-xs">
            คลิกเพื่อดูรูปภาพ
          </span>
        </span>
      </button>
    );
  }

  return (
    <div
      aria-label={`กรอบรอใส่รูปถ่ายของ ${member.name}`}
      className={`relative flex items-center justify-center overflow-hidden ${frameClass} ${
        isHead
          ? "bg-navy-900 text-medical-300"
          : "bg-slate-100 text-slate-400 dark:bg-dark-elevated dark:text-slate-400"
      }`}
    >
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
          fillOpacity={isHead ? "0.24" : "0.18"}
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M14 54c1.6-10.2 8.4-16 18-16s16.4 5.8 18 16"
          fill="currentColor"
          fillOpacity={isHead ? "0.18" : "0.14"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

interface TeamSectionProps {
  showHeader?: boolean;
}

export function TeamSection({ showHeader = true }: TeamSectionProps) {
  const head = getTeamHead();
  const staff = getTeamStaff();
  const [previewMember, setPreviewMember] = useState<TeamMember | null>(null);
  const hasAnyPhoto = TEAM_MEMBERS.some((member) => Boolean(member.photo));

  // ปิดตัวแสดงรูปภาพอัตโนมัติเมื่อเปลี่ยนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setPreviewMember(null);
  }, []);

  return (
    <section
      id="team"
      aria-labelledby={showHeader ? "team-section-heading" : undefined}
      aria-label={showHeader ? undefined : "รายชื่อบุคลากรงานเทคโนโลยีสารสนเทศ"}
      className={
        showHeader
          ? "mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
          : "mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24"
      }
    >
      {/* ส่วนหัวหมวดบุคลากร */}
      {showHeader && (
        <ScrollReveal>
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-dark-border">
            <div className="max-w-2xl">
              <h2
                id="team-section-heading"
                className="text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl lg:text-4xl lg:leading-[1.25] dark:text-slate-100"
              >
                บุคลากรงานเทคโนโลยีสารสนเทศ
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                ทีมงานเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์
                {hasAnyPhoto && (
                  <span className="ml-1.5 text-medical-600 dark:text-medical-300">
                    (คลิกที่รูปเพื่อขยาย)
                  </span>
                )}
              </p>
            </div>

            <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
              บุคลากรทั้งหมด{" "}
              <span className="text-base font-bold text-medical-600 dark:text-medical-300">
                {TEAM_MEMBERS.length}
              </span>{" "}
              ท่าน
            </p>
          </div>
        </ScrollReveal>
      )}

      {/* แถวบน: หัวหน้างานเทคโนโลยีสารสนเทศ (จัดวางแบบภาพเด่นบทบรรณาธิการ) */}
      {head && (
        <ScrollReveal delayMs={60}>
          <article
            className={`flex flex-col items-start gap-6 border-b border-slate-200 sm:flex-row sm:items-center sm:gap-10 dark:border-dark-border ${
              showHeader ? "py-10" : "pb-10 pt-2"
            }`}
          >
            <MemberAvatar
              member={head}
              onPreview={
                head.photo ? () => setPreviewMember(head) : undefined
              }
            />

            <div className="max-w-xl">
              {head.roleLabel && (
                <p className="text-xs font-semibold text-medical-600 sm:text-sm dark:text-medical-400">
                  {head.roleLabel}
                </p>
              )}
              <h3 className="mt-2 text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100">
                {head.name}
              </h3>
              <p className="mt-2 text-base font-medium text-slate-600 dark:text-slate-300">
                {head.position}
              </p>
              <p className="mt-4 text-xs tracking-wide text-slate-500 dark:text-slate-400">
                {SITE_CONFIG.groupName} · {SITE_CONFIG.hospitalName}
              </p>
            </div>
          </article>
        </ScrollReveal>
      )}

      {/* แถวล่าง: ทีมบุคลากร 8 ท่าน (2 คอลัมน์บนมือถือ, 4 คอลัมน์บนจอใหญ่ ไร้การ์ดและกรอบ) */}
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
        {staff.map((member, index) => (
          <ScrollReveal key={member.id} delayMs={(index % 4) * 60}>
            <article className="group flex flex-col">
              <MemberAvatar
                member={member}
                onPreview={
                  member.photo ? () => setPreviewMember(member) : undefined
                }
              />

              <div className="mt-3.5 border-t border-slate-200/80 pt-3 dark:border-dark-border">
                <h3 className="text-sm font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-600 sm:text-base dark:text-slate-100 dark:group-hover:text-medical-300">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                  {member.position}
                </p>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {/* แสดงเฉพาะรูปภาพบุคลากรที่เลือกแบบเต็มสัดส่วน ไร้กรอบหน้าต่างพรีวิว */}
      <PureImageViewer
        image={
          previewMember?.photo
            ? {
                src: previewMember.photo,
                alt: `${previewMember.name} — ${previewMember.position}`,
              }
            : null
        }
        displayMode="portrait"
        onClose={() => setPreviewMember(null)}
      />
    </section>
  );
}
