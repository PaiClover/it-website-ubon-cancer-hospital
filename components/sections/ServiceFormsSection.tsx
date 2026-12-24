import Image from "next/image";
import {
  SERVICE_REQUEST_FORMS,
  type ServiceFormIconKey,
} from "@/data/service-forms";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { EditorialSlider } from "@/components/ui/EditorialSlider";
import {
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
      return <MailIcon className="h-4 w-4" />;
    case "workspace":
      return <LayoutGridIcon className="h-4 w-4" />;
    case "wifi":
      return <WifiIcon className="h-4 w-4" />;
    case "nas":
      return <ServerIcon className="h-4 w-4" />;
    case "cloud":
      return <CloudIcon className="h-4 w-4" />;
  }
}

const ICON_COLOR_MAP: Record<ServiceFormIconKey, string> = {
  mail: "text-light-sea-green-300 dark:text-light-sea-green-500",
  workspace: "text-amber-glow-300 dark:text-amber-glow-500",
  wifi: "text-light-sea-green-400 dark:text-frozen-water-400",
  nas: "text-honey-bronze-300 dark:text-honey-bronze-500",
  cloud: "text-frozen-water-200 dark:text-frozen-water-500",
};

export function ServiceFormsSection() {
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

          <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">
            บริการออนไลน์{" "}
            <span className="text-base font-bold text-medical-600 dark:text-medical-300">
              {SERVICE_REQUEST_FORMS.length}
            </span>{" "}
            แบบฟอร์ม
          </p>
        </div>
      </ScrollReveal>

      {/* สไลเดอร์แบบฟอร์มทั้ง 5 รายการ แบบเรียบ ไร้การ์ด คั่นด้วยเส้นแนวนอนบาง */}
      <ScrollReveal delayMs={70}>
        <EditorialSlider ariaLabel="สไลเดอร์แบบฟอร์มขอใช้บริการระบบสารสนเทศ">
          {SERVICE_REQUEST_FORMS.map((form, index) => {
            const isCoverSvg = form.coverImage
              ? form.coverImage.toLowerCase().endsWith(".svg")
              : false;

            return (
              <a
                key={form.id}
                href={form.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`เปิดแบบฟอร์มขอใช้บริการ ${form.title} (เปิดในแท็บใหม่)`}
                className={`group flex h-full flex-col justify-between transition-colors ${
                  form.coverImage
                    ? "border-b border-slate-200 pb-5 sm:pb-8 dark:border-dark-border"
                    : "border-y border-slate-200 py-4 sm:py-6 dark:border-dark-border"
                }`}
              >
                <div>
                  {/* ภาพประกอบสี่เหลี่ยมจัตุรัส 1:1 (แสดงเมื่อระบุ coverImage) */}
                  {form.coverImage && (
                    <div className="relative mb-3 aspect-square w-full overflow-hidden bg-slate-50 sm:mb-5 dark:bg-dark-surface">
                      <Image
                        src={form.coverImage}
                        alt={form.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        unoptimized={isCoverSvg}
                        className="object-contain transition-all duration-300 ease-out group-hover:scale-[1.03] group-hover:blur-[3px] group-focus-visible:scale-[1.03] group-focus-visible:blur-[3px] group-active:scale-[1.03] group-active:blur-[3px]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy-950/45 px-3 text-center text-white opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100"
                      >
                        <ExternalLinkIcon className="h-5 w-5 translate-y-1.5 transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0 sm:h-6 sm:w-6" />
                        <span className="translate-y-1.5 border-b border-white/75 pb-0.5 text-[11px] font-semibold tracking-wide transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 group-active:translate-y-0 sm:text-xs">
                          กรอกแบบฟอร์ม
                        </span>
                      </span>
                    </div>
                  )}

                  {/* ลำดับและไอคอนไร้กรอบ */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-xs font-bold text-amber-glow-300 sm:text-sm dark:text-amber-glow-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={ICON_COLOR_MAP[form.icon]}>
                      <ServiceFormIcon icon={form.icon} />
                    </span>
                  </div>

                  {/* ชื่อบริการและคำอธิบาย */}
                  <h3 className="mt-3 line-clamp-2 text-sm font-bold leading-snug tracking-tight text-navy-900 transition-colors group-hover:text-medical-600 sm:mt-4 sm:text-lg dark:text-slate-100 dark:group-hover:text-medical-300">
                    {form.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:mt-2.5 sm:line-clamp-none sm:text-sm dark:text-slate-300">
                    {form.description}
                  </p>
                </div>

                {/* แถบลิงก์เปิดแบบฟอร์มด้านล่าง */}
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3 sm:mt-6 sm:gap-4 sm:pt-4 dark:border-dark-border">
                  <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
                    Google Forms
                  </span>
                  <span className="inline-flex items-center gap-1 border-b border-navy-900/40 pb-0.5 text-[11px] font-bold text-navy-900 transition-colors group-hover:border-medical-600 group-hover:text-medical-600 sm:gap-1.5 sm:text-xs dark:border-slate-400/50 dark:text-slate-100 dark:group-hover:border-medical-300 dark:group-hover:text-medical-300">
                    <span>กรอกแบบฟอร์ม</span>
                    <ExternalLinkIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            );
          })}
        </EditorialSlider>
      </ScrollReveal>
    </section>
  );
}
