import Link from "next/link";
import { SERVICE_REQUEST_FORMS } from "@/data/service-forms";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ServiceFormsBoard } from "@/components/sections/ServiceFormsBoard";
import { ArrowRightIcon } from "@/components/ui/Icons";

const HOME_SERVICE_FORMS_LIMIT = 6;

export function ServiceFormsSection() {
  const featuredForms = SERVICE_REQUEST_FORMS.slice(0, HOME_SERVICE_FORMS_LIMIT);

  return (
    <section
      id="home-service-forms"
      aria-labelledby="home-service-forms-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
    >
      {/* ส่วนหัวหมวดแบบฟอร์มขอใช้บริการ */}
      <ScrollReveal>
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2
              id="home-service-forms-heading"
              className="text-2xl font-bold leading-[1.3] tracking-tight text-navy-900 sm:text-3xl lg:text-4xl lg:leading-[1.25] dark:text-slate-100"
            >
              แบบฟอร์มขอใช้บริการระบบสารสนเทศ
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              ยื่นคำขอใช้บริการด้านไอทีออนไลน์สำหรับบุคลากรภายใน
            </p>
          </div>

          <Link
            href="/service-forms"
            className="group inline-flex items-center gap-2 self-start border-b border-navy-900 pb-1 text-sm font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 sm:self-auto dark:border-slate-300 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:text-medical-300"
          >
            <span>ดูแบบฟอร์มทั้งหมด</span>
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </ScrollReveal>

      {/* สไลเดอร์แบบฟอร์มบนหน้าแรก (แสดงล่าสุดสูงสุด 6 รายการ) แบบเรียบ ไร้การ์ด คั่นด้วยเส้นแนวนอนบาง */}
      <ScrollReveal delayMs={70}>
        <ServiceFormsBoard items={featuredForms} layout="slider" />
      </ScrollReveal>
    </section>
  );
}
