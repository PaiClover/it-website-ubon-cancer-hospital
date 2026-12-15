import {
  SERVICE_REQUEST_FORMS,
  type ServiceFormIconKey,
} from "@/data/service-forms";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  ArrowRightIcon,
  ClipboardListIcon,
  CloudIcon,
  ExternalLinkIcon,
  LayoutGridIcon,
  MailIcon,
  ServerIcon,
  WifiIcon,
} from "@/components/ui/Icons";

function ServiceFormIcon({ icon }: { icon: ServiceFormIconKey }) {
  switch (icon) {
    case "mail":
      return <MailIcon className="h-5 w-5" />;
    case "workspace":
      return <LayoutGridIcon className="h-5 w-5" />;
    case "wifi":
      return <WifiIcon className="h-5 w-5" />;
    case "nas":
      return <ServerIcon className="h-5 w-5" />;
    case "cloud":
      return <CloudIcon className="h-5 w-5" />;
  }
}

const ICON_ACCENT_MAP: Record<ServiceFormIconKey, string> = {
  mail: "bg-navy-50 text-navy-900 ring-navy-100 dark:bg-dark-elevated dark:text-medical-300 dark:ring-dark-border",
  workspace:
    "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/35",
  wifi: "bg-medical-50 text-medical-700 ring-medical-200 dark:bg-medical-600/20 dark:text-medical-300 dark:ring-medical-500/35",
  nas: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-400/35",
  cloud:
    "bg-cyan-50 text-cyan-700 ring-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:ring-cyan-400/35",
};

export function ServiceFormsSection() {
  return (
    <section
      id="home-service-forms"
      aria-labelledby="home-service-forms-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 py-14 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-18"
    >
      {/* ส่วนหัวหมวดแบบฟอร์มขอใช้บริการ */}
      <ScrollReveal>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 font-mono text-xs font-semibold text-navy-900 ring-1 ring-navy-100 dark:bg-dark-elevated dark:text-medical-300 dark:ring-dark-border">
              <ClipboardListIcon className="h-3.5 w-3.5 text-medical-600 dark:text-medical-400" />
              <span>IT SERVICE FORMS</span>
            </div>
            <h2
              id="home-service-forms-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl dark:text-slate-100"
            >
              แบบฟอร์มขอใช้บริการระบบสารสนเทศ
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              ยื่นคำขอเปิดบัญชีและขอใช้บริการด้านเทคโนโลยีสารสนเทศออนไลน์ผ่าน{" "}
              <strong className="font-semibold text-medical-700 dark:text-medical-400">
                Google Forms
              </strong>{" "}
              สำหรับบุคลากรและหน่วยงานภายในโรงพยาบาลมะเร็งอุบลราชธานี
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 shadow-xs sm:self-auto dark:border-dark-border dark:bg-dark-surface dark:text-slate-300">
            <span>บริการออนไลน์</span>
            <span className="font-mono text-base font-bold text-medical-700 dark:text-medical-400">
              {SERVICE_REQUEST_FORMS.length}
            </span>
            <span>แบบฟอร์ม</span>
          </div>
        </div>
      </ScrollReveal>

      {/* ตารางการ์ดแบบฟอร์มขอใช้บริการทั้ง 5 รายการ */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICE_REQUEST_FORMS.map((form, index) => (
          <ScrollReveal
            key={form.id}
            delayMs={(index % 3) * 70}
            className="h-full"
          >
            <a
              href={form.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`เปิดแบบฟอร์มขอใช้บริการ ${form.title} (เปิดในแท็บใหม่)`}
              className="card-lift group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-medical-500/60 hover:shadow-md focus-visible:ring-2 focus-visible:ring-medical-600 dark:border-dark-border dark:bg-dark-surface dark:hover:border-medical-400/60"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${ICON_ACCENT_MAP[form.icon]}`}
                  >
                    <ServiceFormIcon icon={form.icon} />
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-500 dark:bg-dark-elevated dark:text-slate-400">
                      {form.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors group-hover:bg-medical-50 group-hover:text-medical-700 dark:group-hover:bg-medical-600/20 dark:group-hover:text-medical-300"
                    >
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 text-base font-bold leading-snug text-navy-900 transition-colors group-hover:text-medical-700 dark:text-slate-100 dark:group-hover:text-medical-300">
                  {form.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {form.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-dark-border">
                <span className="font-mono text-[11px] font-medium text-slate-400 dark:text-slate-400">
                  Google Forms
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical-700 transition-colors group-hover:text-navy-900 dark:text-medical-400 dark:group-hover:text-white">
                  <span>กรอกแบบฟอร์ม</span>
                  <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
