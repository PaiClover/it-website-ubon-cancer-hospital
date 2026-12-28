import Link from "next/link";
import { SERVICE_REQUEST_FORMS } from "@/data/service-forms";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ServiceFormsBoard } from "@/components/sections/ServiceFormsBoard";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function ServiceFormsSection() {
  return (
    <section
      id="home-service-forms"
      aria-labelledby="home-service-forms-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-12 sm:px-6 sm:py-16 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
    >
      {/* ส่วนหัวหมวดแบบฟอร์มขอใช้บริการ */}
      <ScrollReveal>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:mb-10">
          <h2
            id="home-service-forms-heading"
            className="text-balance text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl lg:text-4xl lg:leading-[1.25] dark:text-slate-100"
          >
            แบบฟอร์มขอใช้บริการระบบสารสนเทศ
          </h2>

          <Link
            href="/service-forms"
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:bg-medical-50/70 hover:text-medical-700 sm:px-4 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:bg-white/10 dark:hover:text-medical-300"
          >
            <span>ดูแบบฟอร์มทั้งหมด</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </ScrollReveal>

      {/* สไลเดอร์แบบฟอร์มทั้งหมดบนหน้าแรก แบบเรียบ ไร้การ์ด คั่นด้วยเส้นแนวนอนบาง */}
      <ScrollReveal delayMs={70}>
        <ServiceFormsBoard items={SERVICE_REQUEST_FORMS} layout="slider" />
      </ScrollReveal>
    </section>
  );
}
