import Link from "next/link";
import {
  ABOUT_INTRO,
  CORE_RESPONSIBILITIES,
  type ResponsibilityIconKey,
} from "@/data/about";
import {
  ArrowRightIcon,
  BuildingIcon,
  CodeIcon,
  HeadsetIcon,
  ServerIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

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

export function AboutIntroSection() {
  return (
    <section
      aria-labelledby="about-intro-heading"
      className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18"
    >
      {/* กล่องข้อความแนะนำหน่วยงาน */}
      <ScrollReveal>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-medical-50 px-3 py-1 font-mono text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
              <BuildingIcon className="h-3.5 w-3.5" />
              <span>ABOUT IT UNIT</span>
            </div>

            <h2
              id="about-intro-heading"
              className="mt-4 text-2xl font-bold leading-snug tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100"
            >
              {ABOUT_INTRO.heading}
            </h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-medical-700 dark:text-medical-400">
              {ABOUT_INTRO.subheading}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7 lg:col-span-7 dark:border-dark-border dark:bg-dark-surface">
            <p className="text-sm leading-7 text-slate-700 sm:text-base dark:text-slate-300">
              {ABOUT_INTRO.summary}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-dark-border">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                วิสัยทัศน์ · พันธกิจ · โครงสร้างสังกัด · ขอบเขตงานบริการ
              </span>
              <Link
                href="/about"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-medical-700 transition-colors hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
              >
                อ่านรายละเอียดหน่วยงานทั้งหมด
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* การ์ด 4 กลุ่มภารกิจหลักด้านเทคโนโลยีสารสนเทศ */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_RESPONSIBILITIES.map((item, index) => (
          <ScrollReveal key={item.id} delayMs={index * 75} className="h-full">
            <article className="card-lift group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-medical-500/50 hover:shadow-md dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/50">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-medical-700 ring-1 ring-navy-100 transition-transform duration-200 group-hover:scale-105 dark:bg-dark-elevated dark:text-medical-400 dark:ring-dark-border">
                <ResponsibilityIcon icon={item.icon} />
              </div>
              <h3 className="mt-4 text-base font-semibold leading-snug text-navy-900 dark:text-slate-100">
                {item.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] font-medium text-medical-700 dark:text-medical-400">
                {item.subtitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
