import type { Metadata } from "next";
import Link from "next/link";
import {
  ABOUT_INTRO,
  CORE_RESPONSIBILITIES,
  DIGITAL_STANDARDS,
  ORG_HIERARCHY,
  type ResponsibilityIconKey,
} from "@/data/about";
import { SITE_CONFIG } from "@/data/site";
import { TEAM_MEMBERS } from "@/data/team";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  PageSectionNav,
  type SectionJumpItem,
} from "@/components/sections/PageSectionNav";
import { TeamSection } from "@/components/sections/TeamSection";
import {
  ArrowRightIcon,
  ChevronRightIcon,
  CodeIcon,
  HeadsetIcon,
  ServerIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "เกี่ยวกับหน่วยงาน",
  description:
    "ข้อมูลแนะนำงานเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์ ภารกิจด้านการพัฒนาระบบสุขภาพ โรงพยาบาลมะเร็งอุบลราชธานี วิสัยทัศน์ พันธกิจ บุคลากร และขอบเขตงานบริการ",
};

function ResponsibilityIcon({ icon }: { icon: ResponsibilityIconKey }) {
  switch (icon) {
    case "code":
      return <CodeIcon className="h-5 w-5" />;
    case "server":
      return <ServerIcon className="h-5 w-5" />;
    case "shield":
      return <ShieldCheckIcon className="h-5 w-5" />;
    case "headset":
      return <HeadsetIcon className="h-5 w-5" />;
  }
}

export default function AboutPage() {
  const jumpItems: readonly SectionJumpItem[] = [
    { id: "overview", label: "แนะนำหน่วยงาน" },
    { id: "vision-mission", label: "วิสัยทัศน์ & พันธกิจ" },
    { id: "team", label: "บุคลากร", badge: String(TEAM_MEMBERS.length) },
    { id: "responsibilities", label: "ขอบเขตบริการ" },
    { id: "standards", label: "มาตรฐานการทำงาน" },
  ];

  return (
    <div className="flex flex-col">
      {/* ส่วนหัวหน้าสไตล์หัวเรื่องนิตยสาร */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-14 lg:pt-16">
        <nav
          aria-label="ตำแหน่งหน้าปัจจุบัน"
          className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          <Link
            href="/"
            className="transition-colors hover:text-navy-900 dark:hover:text-white"
          >
            หน้าแรก
          </Link>
          <ChevronRightIcon className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-medical-600 dark:text-medical-300">
            เกี่ยวกับหน่วยงาน
          </span>
        </nav>

        <div className="animate-hero-in mt-6 flex flex-col gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-dark-border">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              {ABOUT_INTRO.eyebrow}
            </p>
            <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl dark:text-slate-100">
              {ABOUT_INTRO.heading}
            </h1>
            <p className="mt-3 text-base font-medium text-slate-600 sm:text-lg dark:text-slate-300">
              {ABOUT_INTRO.subheading}
            </p>
          </div>

          <div className="text-left font-mono text-xs text-slate-500 lg:text-right dark:text-slate-400">
            <p className="font-bold text-navy-900 dark:text-slate-200">
              {SITE_CONFIG.shortCode}
            </p>
            <p className="mt-0.5">{SITE_CONFIG.departmentName}</p>
          </div>
        </div>
      </section>

      {/* ระบบสารบัญหัวข้อ */}
      <PageSectionNav
        items={jumpItems}
        idPrefix="about"
        ariaLabel="สารบัญหัวข้อในหน้าเกี่ยวกับหน่วยงาน"
      />

      {/* 01 · ข้อความแนะนำหน่วยงาน + ลำดับโครงสร้างสังกัด */}
      <section
        id="overview"
        className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 py-14 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-20"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              01 — Unit Overview
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100">
              บทบาทหน้าที่ของหน่วยงาน
            </h2>

            <div className="mt-6 space-y-5 text-sm leading-8 text-slate-700 sm:text-base dark:text-slate-300">
              <p className="text-base font-semibold leading-relaxed text-navy-900 sm:text-lg dark:text-slate-100">
                {ABOUT_INTRO.summary}
              </p>
              {ABOUT_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={90} className="lg:col-span-5">
            <aside className="border-t border-slate-200 pt-6 lg:border-t-0 lg:pt-0 dark:border-dark-border">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
                Organization Structure
              </p>
              <h2 className="mt-2 text-xl font-bold text-navy-900 dark:text-slate-100">
                โครงสร้างสังกัด
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                ลำดับสายงานภายในโรงพยาบาล
              </p>

              <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                {ORG_HIERARCHY.map((node, index) => (
                  <li
                    key={node.name}
                    className={`flex items-baseline gap-4 py-4 ${
                      node.highlight
                        ? "border-l-2 border-medical-600 pl-4 dark:border-medical-300"
                        : ""
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-bold ${
                        node.highlight
                          ? "text-medical-600 dark:text-medical-300"
                          : "text-slate-400"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-[11px] font-medium ${
                          node.highlight
                            ? "text-medical-600 dark:text-medical-400"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {node.level}
                      </p>
                      <p
                        className={`mt-0.5 text-sm sm:text-base ${
                          node.highlight
                            ? "font-bold text-navy-900 dark:text-white"
                            : "font-semibold text-slate-800 dark:text-slate-200"
                        }`}
                      >
                        {node.name}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </aside>
          </ScrollReveal>
        </div>
      </section>

      {/* 02 · วิสัยทัศน์และพันธกิจ (จัดวางแบบ Pull-Quote นิตยสารและรายการคั่นเส้นบาง) */}
      <section
        id="vision-mission"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* วิสัยทัศน์ (Pull Quote) */}
          <ScrollReveal className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              02 — Vision
            </p>
            <h2 className="mt-2.5 text-xl font-bold text-navy-900 dark:text-slate-100">
              {ABOUT_INTRO.vision.title}
            </h2>
            <blockquote className="mt-5 border-l-2 border-medical-600 pl-6 text-xl font-bold leading-relaxed text-navy-900 sm:text-2xl dark:border-medical-300 dark:text-slate-100">
              “{ABOUT_INTRO.vision.content}”
            </blockquote>
            <p className="mt-6 font-mono text-xs text-slate-500 dark:text-slate-400">
              — {SITE_CONFIG.groupName} · {SITE_CONFIG.hospitalName}
            </p>
          </ScrollReveal>

          {/* พันธกิจหลัก */}
          <ScrollReveal delayMs={90} className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              Missions
            </p>
            <h2 className="mt-2.5 text-2xl font-bold text-navy-900 sm:text-3xl dark:text-slate-100">
              พันธกิจหลักของหน่วยงาน
            </h2>

            <ol className="mt-6 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
              {ABOUT_INTRO.missions.map((mission, idx) => (
                <li
                  key={mission}
                  className="flex items-baseline gap-4 py-4 sm:gap-6 sm:py-5"
                >
                  <span className="font-mono text-xs font-bold text-medical-600 dark:text-medical-400">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                    {mission}
                  </p>
                </li>
              ))}
            </ol>
          </ScrollReveal>
        </div>
      </section>

      {/* 03 · บุคลากรงานเทคโนโลยีสารสนเทศ (จำนวน 9 ท่าน) */}
      <TeamSection />

      {/* 04 · ขอบเขตภารกิจและงานบริการหลัก 4 ด้าน */}
      <section
        id="responsibilities"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              04 — Core Responsibilities
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100">
              ขอบเขตภารกิจและงานบริการ
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              พัฒนาระบบ โครงสร้างเครือข่าย ความปลอดภัยไซเบอร์ และบริการ IT Support
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
          {CORE_RESPONSIBILITIES.map((area, index) => (
            <ScrollReveal key={area.id} delayMs={index * 60}>
              <article className="border-t border-slate-200 pt-6 dark:border-dark-border">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-medical-600 dark:text-medical-400">
                      0{index + 1} · {area.subtitle}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-slate-100">
                      {area.title}
                    </h3>
                  </div>
                  <span className="shrink-0 text-medical-600 dark:text-medical-400">
                    <ResponsibilityIcon icon={area.icon} />
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {area.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200/70 pt-4 dark:border-dark-border">
                  {area.items.map((point) => (
                    <li
                      key={point}
                      className="flex items-baseline gap-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <span className="font-mono text-xs text-medical-600 dark:text-medical-400">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 05 · หลักการและมาตรฐานการดำเนินงาน */}
      <section
        id="standards"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
      >
        <ScrollReveal>
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              05 — Operating Principles
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100">
              มาตรฐานการดำเนินงาน
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 border-y border-slate-200 py-10 sm:grid-cols-2 lg:grid-cols-4 dark:border-dark-border">
            {DIGITAL_STANDARDS.map((std) => (
              <div key={std.code}>
                <span className="font-mono text-xs font-bold tracking-wider text-medical-600 dark:text-medical-400">
                  {std.code}
                </span>
                <h3 className="mt-2 text-base font-bold text-navy-900 dark:text-slate-100">
                  {std.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {std.description}
                </p>
              </div>
            ))}
          </div>

          {/* ลิงก์เชื่อมต่อไปยังส่วนอื่น */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-sm font-semibold text-navy-900 dark:text-slate-100">
              สำรวจส่วนอื่นของหน่วยงาน
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-1.5 border-b-2 border-medical-600 pb-0.5 text-sm font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
              >
                <span>ชมบอร์ดผลงาน</span>
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/news"
                className="border-b border-slate-400 pb-0.5 text-sm font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-dark-border dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
              >
                ข่าวสารล่าสุด
              </Link>
              <Link
                href="/contact"
                className="border-b border-slate-400 pb-0.5 text-sm font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-dark-border dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
              >
                ติดต่อหน่วยงาน
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
