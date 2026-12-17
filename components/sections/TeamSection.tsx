"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import {
  TEAM_MEMBERS,
  getTeamHead,
  getTeamStaff,
  type TeamMember,
} from "@/data/team";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CloseIcon, ZoomInIcon } from "@/components/ui/Icons";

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
        aria-label={`ขยายดูรูปภาพของ ${member.name}`}
        className={`group/photo relative block cursor-zoom-in overflow-hidden bg-slate-100 dark:bg-dark-elevated ${frameClass}`}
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
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/photo:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center bg-navy-950/70 text-white opacity-85 transition-colors group-hover/photo:bg-medical-600 group-hover/photo:opacity-100"
        >
          <ZoomInIcon className="h-3.5 w-3.5" />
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
      className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
    >
      {/* ส่วนหัวหมวดบุคลากร */}
      <ScrollReveal>
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-dark-border">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              03 — Our IT Team
            </p>
            <h2
              id="team-section-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100"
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

          <p className="font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
            บุคลากรทั้งหมด{" "}
            <span className="text-base font-bold text-medical-600 dark:text-medical-300">
              {TEAM_MEMBERS.length}
            </span>{" "}
            ท่าน
          </p>
        </div>
      </ScrollReveal>

      {/* แถวบน: หัวหน้างานเทคโนโลยีสารสนเทศ (จัดวางแบบภาพเด่นบทบรรณาธิการ) */}
      {head && (
        <ScrollReveal delayMs={60}>
          <article className="flex flex-col items-start gap-6 border-b border-slate-200 py-10 sm:flex-row sm:items-center sm:gap-10 dark:border-dark-border">
            <MemberAvatar
              member={head}
              onPreview={
                head.photo ? () => setPreviewMember(head) : undefined
              }
            />

            <div className="max-w-xl">
              {head.roleLabel && (
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                  {head.roleLabel}
                </p>
              )}
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100">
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

      {/* หน้าต่างพรีวิวรูปภาพบุคลากรเฉพาะท่านที่เลือก (แผ่นเรียบคมชัด ไร้เงา) */}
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
            <div
              aria-hidden="true"
              onClick={() => setPreviewMember(null)}
              className="animate-backdrop fixed inset-0 bg-navy-950/75"
            />

            <div className="animate-modal-panel relative z-10 flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden border-y-2 border-navy-900 bg-canvas sm:max-w-lg dark:border-medical-400/60 dark:bg-dark-canvas">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5 dark:border-dark-border">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                  {SITE_CONFIG.shortCode} · Profile Preview
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewMember(null)}
                  aria-label="ปิดหน้าต่างพรีวิวรูปภาพบุคลากร"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
                >
                  <span>ปิด</span>
                  <CloseIcon className="h-4 w-4" />
                </button>
              </div>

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
              </div>

              <div className="overflow-y-auto px-6 py-5 text-center">
                {previewMember.roleLabel && (
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                    {previewMember.roleLabel}
                  </p>
                )}

                <h3
                  id="team-preview-title"
                  className="mt-1.5 text-xl font-bold tracking-tight text-navy-900 dark:text-slate-100"
                >
                  {previewMember.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                  {previewMember.position}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  {SITE_CONFIG.groupName} · {SITE_CONFIG.hospitalName}
                </p>
              </div>

              <div className="flex items-center justify-end border-t border-slate-200 px-6 py-3.5 dark:border-dark-border">
                <button
                  type="button"
                  onClick={() => setPreviewMember(null)}
                  className="border-b border-navy-900 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-300 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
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
