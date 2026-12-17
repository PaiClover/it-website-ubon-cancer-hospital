import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_INFO } from "@/data/contact";
import { CopyAddressButton } from "@/components/contact/CopyAddressButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ChevronRightIcon, ExternalLinkIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "ติดต่อเรา",
  description:
    "ที่อยู่ ช่องทางการติดต่อ เวลาทำการ และแผนที่ Google Map งานเทคโนโลยีสารสนเทศ ชั้น 4 อาคารบำบัดและส่งเสริมสุขภาพ โรงพยาบาลมะเร็งอุบลราชธานี เบอร์โทรศัพท์ภายใน 8122",
};

export default function ContactPage() {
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
            ติดต่อเรา
          </span>
        </nav>

        <div className="animate-hero-in mt-6 border-b border-slate-200 pb-8 dark:border-dark-border">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              Contact &amp; Location
            </p>
            <h1 className="mt-2.5 text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl dark:text-slate-100">
              ติดต่อ {CONTACT_INFO.unitName}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {CONTACT_INFO.parentGroup} · {CONTACT_INFO.hospitalName}
            </p>
          </div>
        </div>
      </section>

      {/* เนื้อหาหลัก: ข้อมูลติดต่อ + ปักหมุด Google Map */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* คอลัมน์ซ้าย: ที่อยู่ เบอร์โทร อีเมล เวลาทำการ แบ่งด้วยเส้นคั่นบาง */}
          <div className="divide-y divide-slate-200 border-b border-slate-200 lg:col-span-5 lg:border-b-0 dark:divide-dark-border dark:border-dark-border">
            <ScrollReveal>
              <article className="pb-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                  01 — Address
                </p>
                <h2 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-slate-100">
                  ที่อยู่และสถานที่ตั้ง
                </h2>
                <p className="mt-3 text-base font-bold text-navy-900 dark:text-slate-100">
                  {CONTACT_INFO.unitName} {CONTACT_INFO.hospitalName}
                </p>
                <p className="mt-1 text-sm font-semibold text-medical-600 dark:text-medical-300">
                  {CONTACT_INFO.officeLocationNote}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                </p>
                <div className="mt-4">
                  <CopyAddressButton text={CONTACT_INFO.fullAddress} />
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delayMs={70}>
              <article className="py-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                  02 — Direct Channels
                </p>
                <h2 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-slate-100">
                  ช่องทางการติดต่อประสานงาน
                </h2>

                <div className="mt-5 space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      เบอร์โทรศัพท์ภายใน
                    </p>
                    <p className="mt-1 font-mono text-3xl font-bold tracking-wide text-medical-600 dark:text-medical-300">
                      {CONTACT_INFO.phoneInternal}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                      โทรศัพท์กลาง:{" "}
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="font-mono font-semibold text-navy-900 underline underline-offset-4 hover:text-medical-600 dark:text-slate-200 dark:hover:text-medical-300"
                      >
                        {CONTACT_INFO.phoneMain}
                      </a>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {CONTACT_INFO.itExtensionNote}
                    </p>
                  </div>

                  <div className="border-t border-slate-200/80 pt-5 dark:border-dark-border">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      จดหมายอิเล็กทรอนิกส์ (E-mail)
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="mt-1 inline-block break-all border-b border-medical-600/50 pb-0.5 font-mono text-sm font-semibold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300/50 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                    >
                      {CONTACT_INFO.email}
                    </a>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {CONTACT_INFO.emailNote}
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delayMs={120}>
              <article className="py-8">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                  03 — Service Hours
                </p>
                <h2 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-slate-100">
                  วันและเวลาให้บริการ
                </h2>
                <dl className="mt-4 divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-dark-border dark:border-dark-border">
                  {CONTACT_INFO.serviceHours.map((slot) => (
                    <div
                      key={slot.label}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline"
                    >
                      <dt className="text-sm font-semibold text-navy-900 dark:text-slate-100">
                        {slot.label}
                      </dt>
                      <dd className="font-mono text-xs font-medium text-medical-600 dark:text-medical-300">
                        {slot.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </ScrollReveal>
          </div>

          {/* คอลัมน์ขวา: แผนที่ Google Map ไร้กรอบการ์ด + แนวทางประสานงาน */}
          <div className="space-y-12 lg:col-span-7">
            <article>
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end sm:justify-between dark:border-dark-border">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                    Location Map
                  </p>
                  <h2 className="mt-1 text-xl font-bold leading-snug text-navy-900 dark:text-slate-100">
                    {CONTACT_INFO.googleMap.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {CONTACT_INFO.officeLocationNote} · 405 ถนนคลังอาวุธ ต.ขามใหญ่ อ.เมืองอุบลราชธานี
                  </p>
                </div>

                <a
                  href={CONTACT_INFO.googleMap.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap border-b-2 border-medical-600 pb-1 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 sm:self-auto dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                >
                  <span>เปิดนำทางใน Google Maps</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>

              <div className="relative mt-5 h-[340px] w-full bg-slate-100 sm:h-[420px] lg:h-auto lg:aspect-[16/11] dark:bg-dark-elevated">
                <iframe
                  title={CONTACT_INFO.googleMap.title}
                  src={CONTACT_INFO.googleMap.embedUrl}
                  width="100%"
                  height="100%"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </article>

            <ScrollReveal delayMs={100}>
              <article className="border-t border-slate-200 pt-8 dark:border-dark-border">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                  Coordination Guide
                </p>
                <h2 className="mt-1.5 text-xl font-bold text-navy-900 dark:text-slate-100">
                  แนวทางการติดต่อประสานงานด้านไอที
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                  {CONTACT_INFO.coordinationGuides.map((guide, idx) => (
                    <div
                      key={guide.title}
                      className="border-t border-slate-200/80 pt-4 dark:border-dark-border"
                    >
                      <span className="font-mono text-[11px] font-bold text-medical-600 dark:text-medical-400">
                        0{idx + 1}
                      </span>
                      <h3 className="mt-1 text-base font-bold text-navy-900 dark:text-slate-100">
                        {guide.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {guide.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
