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
import { ItLogo } from "@/components/ui/ItLogo";
import { PageHeaderAura } from "@/components/motion/PageHeaderAura";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  PageSectionNav,
  type SectionJumpItem,
} from "@/components/sections/PageSectionNav";
import { TeamSection } from "@/components/sections/TeamSection";
import {
  ActivityIcon,
  ArrowRightIcon,
  BuildingIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  CodeIcon,
  HeadsetIcon,
  ServerIcon,
  ShieldCheckIcon,
  TargetIcon,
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
      {/* ส่วนหัวหน้า (Page Header Banner) */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-navy-900 bg-tech-grid-dark text-white dark:border-dark-border dark:bg-[#081524]">
        <PageHeaderAura />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav
            aria-label="ตำแหน่งหน้าปัจจุบัน"
            className="flex items-center gap-1.5 text-xs text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-medical-200">
              หน้าแรก
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-medium text-medical-200">เกี่ยวกับหน่วยงาน</span>
          </nav>

          <div className="animate-hero-in mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-semibold tracking-wider text-medical-200">
                {ABOUT_INTRO.eyebrow}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                {ABOUT_INTRO.heading}
              </h1>
              <p className="mt-2.5 text-base font-medium text-teal-100/95 sm:text-lg">
                {ABOUT_INTRO.subheading}
              </p>
            </div>

            <div className="inline-flex items-center gap-3 self-start rounded-2xl border border-white/15 bg-white/8 px-4 py-3 backdrop-blur-xs lg:self-auto">
              <ItLogo size="sm" showText={false} inverted />
              <div className="text-xs leading-snug">
                <p className="font-semibold text-white">{SITE_CONFIG.shortCode}</p>
                <p className="text-slate-300">{SITE_CONFIG.departmentName}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ระบบนำทางข้ามหัวข้อ: มือถือแสดง Dropdown พับเปิด-ปิด / คอมพิวเตอร์แสดง Floating Sidebar ชิดขอบขวา */}
      <PageSectionNav
        items={jumpItems}
        idPrefix="about"
        ariaLabel="สารบัญหัวข้อในหน้าเกี่ยวกับหน่วยงาน"
      />

      {/* ส่วนที่ 1: ข้อความแนะนำหน่วยงาน + แผนผังลำดับโครงสร้างสังกัด */}
      <section
        id="overview"
        className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 py-12 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-16"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* ข้อความแนะนำหน่วยงานฉบับเต็ม */}
          <ScrollReveal className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-dark-border dark:bg-dark-surface">
              <div className="inline-flex items-center gap-2 rounded-full bg-medical-50 px-3 py-1 text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                <BuildingIcon className="h-3.5 w-3.5" />
                <span>บทบาทและข้อมูลแนะนำหน่วยงาน</span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-navy-900 sm:text-2xl dark:text-slate-100">
                พลังขับเคลื่อนเทคโนโลยีสารสนเทศเพื่อระบบสุขภาพโรคมะเร็ง
              </h2>

              <div className="mt-4 space-y-4 text-sm leading-7 text-slate-700 sm:text-base dark:text-slate-300">
                <p className="font-medium text-navy-900/90 dark:text-slate-100">
                  {ABOUT_INTRO.summary}
                </p>
                {ABOUT_INTRO.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* โครงสร้างสังกัดหน่วยงาน */}
          <ScrollReveal delayMs={90} className="lg:col-span-5">
            <aside className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-dark-border dark:bg-dark-surface">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-medical-700 dark:text-medical-400">
                Organization Structure
              </p>
              <h2 className="mt-1 text-lg font-bold text-navy-900 dark:text-slate-100">
                โครงสร้างสังกัดภายในโรงพยาบาล
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                สายการบังคับบัญชาและตำแหน่งของงานเทคโนโลยีสารสนเทศในโครงสร้างองค์กร
              </p>

              <ol className="mt-6 space-y-3">
                {ORG_HIERARCHY.map((node, index) => (
                  <li key={node.name} className="relative flex items-start gap-3">
                    {index < ORG_HIERARCHY.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-3.5 top-8 h-5 w-px bg-slate-200 dark:bg-dark-border"
                      />
                    )}
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                        node.highlight
                          ? "bg-medical-600 text-white shadow-xs"
                          : "bg-navy-50 text-navy-900 ring-1 ring-navy-100 dark:bg-dark-elevated dark:text-slate-200 dark:ring-dark-border"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div
                      className={`flex-1 rounded-xl px-3.5 py-2.5 transition-colors ${
                        node.highlight
                          ? "border border-medical-500/40 bg-medical-50/70 dark:border-medical-400/40 dark:bg-medical-600/15"
                          : "border border-slate-100 bg-slate-50/70 dark:border-dark-border dark:bg-dark-elevated/70"
                      }`}
                    >
                      <p
                        className={`text-[11px] font-medium ${
                          node.highlight
                            ? "text-medical-700 dark:text-medical-300"
                            : "text-slate-500 dark:text-slate-400"
                        }`}
                      >
                        {node.level}
                      </p>
                      <p
                        className={`text-sm font-semibold ${
                          node.highlight
                            ? "text-navy-900 dark:text-white"
                            : "text-slate-800 dark:text-slate-200"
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

      {/* ส่วนที่ 2: วิสัยทัศน์และพันธกิจ */}
      <section
        id="vision-mission"
        className="scroll-mt-36 border-y border-slate-200/80 bg-white bg-tech-grid lg:scroll-mt-24 dark:border-dark-border dark:bg-dark-surface/50"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* การ์ดวิสัยทัศน์ */}
            <ScrollReveal className="lg:col-span-5">
              <div className="card-lift flex h-full flex-col justify-between rounded-2xl bg-navy-900 p-6 text-white shadow-sm sm:p-8 dark:border dark:border-dark-border dark:bg-[#081524]">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-medical-600/25 text-medical-200 ring-1 ring-medical-500/40">
                    <TargetIcon className="h-5 w-5" />
                  </div>
                  <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-medical-200">
                    Vision
                  </p>
                  <h2 className="mt-1 text-xl font-bold">
                    {ABOUT_INTRO.vision.title}
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-slate-200 sm:text-base">
                    “{ABOUT_INTRO.vision.content}”
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                  {SITE_CONFIG.groupName} · {SITE_CONFIG.hospitalName}
                </div>
              </div>
            </ScrollReveal>

            {/* การ์ดพันธกิจหลัก */}
            <ScrollReveal delayMs={90} className="lg:col-span-7">
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-dark-border dark:bg-dark-surface">
                <div className="flex items-center gap-2.5">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-400 dark:ring-medical-500/35">
                    <ActivityIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-medical-700 dark:text-medical-400">
                      Missions
                    </p>
                    <h2 className="text-xl font-bold text-navy-900 dark:text-slate-100">
                      พันธกิจหลักของหน่วยงาน
                    </h2>
                  </div>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {ABOUT_INTRO.missions.map((mission, idx) => (
                    <li
                      key={mission}
                      className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/75 p-4 transition-colors hover:border-medical-500/35 dark:border-dark-border dark:bg-dark-elevated/70"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-navy-900 font-mono text-xs font-semibold text-white dark:bg-medical-600">
                        0{idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {mission}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ส่วนที่ 3: บุคลากรงานเทคโนโลยีสารสนเทศ (จำนวน 9 ท่าน) */}
      <TeamSection />

      {/* ส่วนที่ 4: ขอบเขตภารกิจและงานบริการหลัก 4 ด้าน */}
      <section
        id="responsibilities"
        className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200/80 px-4 py-12 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-16 dark:border-dark-border"
      >
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-medical-700 dark:text-medical-400">
              Core Responsibilities
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100">
              ขอบเขตภารกิจและงานบริการด้านเทคโนโลยีสารสนเทศ
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              ครอบคลุมการดูแลระบบสารสนเทศทางการแพทย์ โครงสร้างพื้นฐาน ความมั่นคงปลอดภัยไซเบอร์ และการสนับสนุนบุคลากรทุกกลุ่มงาน
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CORE_RESPONSIBILITIES.map((area, index) => (
            <ScrollReveal key={area.id} delayMs={index * 70} className="h-full">
              <article className="card-lift h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-medical-700 ring-1 ring-navy-100 dark:bg-dark-elevated dark:text-medical-400 dark:ring-dark-border">
                    <ResponsibilityIcon icon={area.icon} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy-900 dark:text-slate-100">
                      {area.title}
                    </h3>
                    <p className="font-mono text-xs font-medium text-medical-700 dark:text-medical-400">
                      {area.subtitle}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {area.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 dark:border-dark-border">
                  {area.items.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-medical-600 dark:text-medical-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ส่วนที่ 5: หลักการและมาตรฐานการดำเนินงาน */}
      <section
        id="standards"
        className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 pb-14 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:pb-18"
      >
        <ScrollReveal>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-dark-border dark:bg-dark-surface">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-medical-700 dark:text-medical-400">
                  Operating Principles
                </p>
                <h2 className="mt-1 text-xl font-bold text-navy-900 sm:text-2xl dark:text-slate-100">
                  มาตรฐานและแนวทางการทำงานด้านดิจิทัลการแพทย์
                </h2>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DIGITAL_STANDARDS.map((std) => (
                <div
                  key={std.code}
                  className="card-lift rounded-xl border border-slate-100 bg-slate-50/80 p-4 hover:border-medical-500/40 dark:border-dark-border dark:bg-dark-elevated/70"
                >
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-medical-700 dark:text-medical-400">
                    {std.code}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-navy-900 dark:text-slate-100">
                    {std.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {std.description}
                  </p>
                </div>
              ))}
            </div>

            {/* แถบเชื่อมต่อไปยังส่วนอื่นของเว็บไซต์ */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl bg-navy-50 px-5 py-4 sm:flex-row sm:items-center dark:border dark:border-dark-border dark:bg-dark-elevated">
              <p className="text-sm font-medium text-navy-900 dark:text-slate-100">
                ต้องการชมผลงานพัฒนาระบบ ติดตามข่าวสาร หรือติดต่อประสานงานกับทีม IT?
              </p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href="/portfolio"
                  className="group inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800 dark:bg-medical-600 dark:hover:bg-medical-500"
                >
                  ชมบอร์ดผลงาน
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/news"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-navy-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-medical-500/50 hover:text-medical-700 dark:border-dark-border dark:bg-dark-surface dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
                >
                  ข่าวสารล่าสุด
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-medical-500/40 bg-medical-50 px-4 py-2 text-xs font-semibold text-medical-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-medical-100/70 dark:border-medical-500/40 dark:bg-medical-600/15 dark:text-medical-300 dark:hover:bg-medical-600/25"
                >
                  ติดต่อหน่วยงาน
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
