"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  TEAM_MEMBERS,
  getTeamHead,
  getTeamStaff,
  type TeamMember,
} from "@/data/team";
import { SITE_CONFIG } from "@/data/site";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  CloseIcon,
  ShieldCheckIcon,
  UsersIcon,
  ZoomInIcon,
} from "@/components/ui/Icons";

interface MemberAvatarProps {
  member: TeamMember;
  onPreview?: () => void;
}

function MemberAvatar({ member, onPreview }: MemberAvatarProps) {
  const isHead = Boolean(member.isHead);

  const frameClass = isHead
    ? "aspect-[3/4] w-40 sm:w-44"
    : "aspect-[3/4] w-full max-w-[152px] sm:w-36";

  if (member.photo) {
    const isSvg = member.photo.toLowerCase().endsWith(".svg");
    const ringClass = isHead
      ? "ring-medical-500/60"
      : "ring-slate-200 dark:ring-dark-border";

    return (
      <button
        type="button"
        onClick={onPreview}
        aria-label={`เปิดดูรูปภาพของ ${member.name}`}
        className={`group/photo relative mx-auto block cursor-zoom-in overflow-hidden rounded-2xl bg-slate-100 ring-2 transition-all duration-200 hover:ring-medical-500 dark:bg-dark-elevated dark:hover:ring-medical-400 ${frameClass} ${ringClass}`}
      >
        <Image
          src={member.photo}
          alt={`${member.name} — ${member.position}`}
          fill
          sizes={
            isHead
              ? "(max-width: 640px) 160px, 180px"
              : "(max-width: 640px) 160px, 150px"
          }
          unoptimized={isSvg}
          className="object-cover object-top transition-transform duration-300 group-hover/photo:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-1.5 right-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-navy-950/70 text-white opacity-85 backdrop-blur-xs transition-all group-hover/photo:scale-105 group-hover/photo:bg-medical-600 group-hover/photo:opacity-100"
        >
          <ZoomInIcon className="h-3.5 w-3.5" />
        </span>
      </button>
    );
  }

  return (
    <div
      aria-label={`กรอบรอใส่รูปถ่ายของ ${member.name}`}
      className={`relative mx-auto flex items-center justify-center overflow-hidden rounded-2xl ring-2 ${frameClass} ${
        isHead
          ? "bg-gradient-to-br from-navy-900 via-navy-800 to-medical-700 text-medical-100 ring-medical-500/50"
          : "bg-gradient-to-br from-navy-50 to-medical-50 text-navy-700 ring-slate-200/90 dark:from-dark-elevated dark:to-navy-900 dark:text-medical-300 dark:ring-dark-border"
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
  const [previewMember, setPreviewMember] = useState<TeamMember | null>(null);
  const hasAnyPhoto = TEAM_MEMBERS.some((member) => Boolean(member.photo));

  // ปิดหน้าต่างพรีวิวอัตโนมัติเมื่อเปลี่ยนหน้าภายใต้ Next.js 16 Activity
  useLayoutEffect(() => {
    return () => setPreviewMember(null);
  }, []);

  // ล็อกการเลื่อนพื้นหลังและรองรับปุ่ม Esc ขณะเปิดหน้าต่างพรีวิวบุคลากร
  useEffect(() => {
    if (!previewMember) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewMember(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewMember]);

  return (
    <section
      id="team"
      aria-labelledby="team-section-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 py-12 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-16"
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
              {hasAnyPhoto && (
                <span className="ml-1 text-medical-700 dark:text-medical-400">
                  (คลิกที่รูปภาพเพื่อดูภาพขนาดใหญ่)
                </span>
              )}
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
            <article className="card-lift group relative w-full max-w-sm overflow-hidden rounded-2xl border border-medical-500/40 bg-white p-5 text-center shadow-sm hover:border-medical-500 hover:shadow-md sm:max-w-md sm:p-7 dark:border-medical-500/40 dark:bg-dark-surface">
              {/* แถบสีเน้นด้านบนการ์ดหัวหน้างาน */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy-900 via-medical-600 to-cyber-500"
              />

              <MemberAvatar
                member={head}
                onPreview={
                  head.photo ? () => setPreviewMember(head) : undefined
                }
              />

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

      {/* แถวล่าง: ทีมบุคลากร 8 ท่าน (2 คอลัมน์คู่กันบนมือถือและแท็บเล็ต, 4 คอลัมน์ × 2 แถวบนจอใหญ่) */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-8 lg:grid-cols-4">
        {staff.map((member, index) => (
          <ScrollReveal
            key={member.id}
            delayMs={(index % 4) * 65}
            className="h-full"
          >
            <article className="card-lift group flex h-full flex-col items-center rounded-2xl border border-slate-200/90 bg-white p-3.5 text-center shadow-xs hover:border-medical-500/50 hover:shadow-md sm:p-5 dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50">
              <MemberAvatar
                member={member}
                onPreview={
                  member.photo ? () => setPreviewMember(member) : undefined
                }
              />

              <h3 className="mt-3 text-sm font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-700 sm:mt-4 sm:text-base dark:text-slate-100 dark:group-hover:text-medical-300">
                {member.name}
              </h3>

              <p className="mt-1 text-[11px] font-medium leading-relaxed text-slate-600 sm:mt-1.5 sm:text-sm dark:text-slate-300">
                {member.position}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {/* หน้าต่างพรีวิวรูปภาพบุคลากรเฉพาะท่านที่เลือก (สไตล์เดียวกับพรีวิวข่าวสาร เรนเดอร์ผ่าน Portal กึ่งกลางหน้าจอเสมอ) */}
      {previewMember &&
        previewMember.photo &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="team-preview-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* พื้นหลังเบลอมืด */}
            <div
              aria-hidden="true"
              onClick={() => setPreviewMember(null)}
              className="animate-backdrop fixed inset-0 bg-navy-950/70 backdrop-blur-xs"
            />

            {/* การ์ดพรีวิวบุคลากรเฉพาะ 1 ท่าน */}
            <div className="animate-modal-panel relative z-10 flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl sm:max-w-lg dark:border-dark-border dark:bg-dark-surface">
              {/* พื้นที่แสดงรูปถ่ายขนาดใหญ่ */}
              <div className="relative bg-navy-950">
                <div className="relative h-[56vh] min-h-[280px] max-h-[520px] w-full">
                  <Image
                    src={previewMember.photo}
                    alt={`${previewMember.name} — ${previewMember.position}`}
                    fill
                    sizes="(max-width: 640px) 92vw, 512px"
                    unoptimized={previewMember.photo
                      .toLowerCase()
                      .endsWith(".svg")}
                    className="object-contain"
                    priority
                  />
                </div>

                {/* ปุ่มปิดมุมขวาบน */}
                <button
                  type="button"
                  onClick={() => setPreviewMember(null)}
                  aria-label="ปิดหน้าต่างพรีวิวรูปภาพบุคลากร"
                  className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy-950/70 text-white backdrop-blur-xs transition-colors hover:bg-navy-900"
                >
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

              {/* ข้อมูลชื่อและตำแหน่งของบุคลากรท่านที่เลือก */}
              <div className="overflow-y-auto px-6 py-5 text-center">
                {previewMember.roleLabel && (
                  <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-medical-50 px-3 py-1 text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                    <ShieldCheckIcon className="h-3.5 w-3.5" />
                    <span>{previewMember.roleLabel}</span>
                  </div>
                )}

                <h3
                  id="team-preview-title"
                  className="text-xl font-bold tracking-tight text-navy-900 dark:text-slate-100"
                >
                  {previewMember.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-medical-700 dark:text-medical-400">
                  {previewMember.position}
                </p>
                <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  {SITE_CONFIG.departmentName} · {SITE_CONFIG.groupName} ·{" "}
                  {SITE_CONFIG.hospitalName}
                </p>
              </div>

              {/* แถบด้านล่างพร้อมปุ่มปิดหน้าต่าง (สไตล์เดียวกับพรีวิวข่าวสาร) */}
              <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-6 py-3.5 dark:border-dark-border dark:bg-dark-elevated/70">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-slate-400">
                  {SITE_CONFIG.shortCode} · PROFILE PREVIEW
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewMember(null)}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-dark-border dark:bg-dark-surface dark:text-slate-300 dark:hover:bg-navy-800"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
