import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_INFO } from "@/data/contact";
import { CopyAddressButton } from "@/components/contact/CopyAddressButton";
import { PageHeaderAura } from "@/components/motion/PageHeaderAura";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  BuildingIcon,
  ChevronRightIcon,
  ClockIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "ติดต่อเรา",
  description:
    "ที่อยู่ ช่องทางการติดต่อ เวลาทำการ และแผนที่ Google Map งานเทคโนโลยีสารสนเทศ ชั้น 4 อาคารบำบัดและส่งเสริมสุขภาพ โรงพยาบาลมะเร็งอุบลราชธานี เบอร์โทรศัพท์ภายใน 8122",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* แบนเนอร์ส่วนหัว */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-navy-900 bg-tech-grid-dark text-white dark:border-dark-border dark:bg-[#081524]">
        <PageHeaderAura />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <nav
            aria-label="ตำแหน่งหน้าปัจจุบัน"
            className="flex items-center gap-1.5 text-xs text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-medical-200">
              หน้าแรก
            </Link>
            <ChevronRightIcon className="h-3.5 w-3.5 text-slate-500" />
            <span className="font-medium text-medical-200">ติดต่อเรา</span>
          </nav>

          <div className="animate-hero-in mt-5 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-medical-500/40 bg-medical-600/20 px-3 py-1 font-mono text-xs text-medical-200">
              <MapPinIcon className="h-3.5 w-3.5" />
              <span>CONTACT &amp; LOCATION</span>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              ติดต่อ {CONTACT_INFO.unitName}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              {CONTACT_INFO.parentGroup} · {CONTACT_INFO.hospitalName}
            </p>
          </div>
        </div>
      </section>

      {/* เนื้อหาหลัก: ข้อมูลติดต่อ + ปักหมุด Google Map */}
      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* คอลัมน์ซ้าย: ที่อยู่ เบอร์โทร อีเมล เวลาทำการ */}
          <div className="space-y-5 lg:col-span-5">
            <ScrollReveal>
              <article className="card-lift rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-medical-500/45 hover:shadow-md sm:p-6 dark:border-dark-border dark:bg-dark-surface">
                <div className="flex items-start gap-3 sm:gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-medical-700 ring-1 ring-navy-100 dark:bg-dark-elevated dark:text-medical-400 dark:ring-dark-border">
                    <BuildingIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-bold text-navy-900 dark:text-slate-100">
                      ที่อยู่และสถานที่ตั้ง
                    </h2>
                    <p className="mt-2 text-sm font-semibold text-navy-900 dark:text-slate-100">
                      {CONTACT_INFO.unitName} {CONTACT_INFO.hospitalName}
                    </p>
                    <p className="mt-1 inline-flex items-center rounded-lg bg-medical-50 px-2.5 py-1 text-xs font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                      {CONTACT_INFO.officeLocationNote}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {CONTACT_INFO.addressLine1}
                      <br />
                      {CONTACT_INFO.addressLine2}
                    </p>
                    <div className="mt-4">
                      <CopyAddressButton text={CONTACT_INFO.fullAddress} />
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delayMs={80}>
              <article className="card-lift rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-medical-500/45 hover:shadow-md sm:p-6 dark:border-dark-border dark:bg-dark-surface">
                <h2 className="text-base font-bold text-navy-900 dark:text-slate-100">
                  ช่องทางการติดต่อประสานงาน
                </h2>

                <div className="mt-4 space-y-4">
                  <div className="flex items-start gap-3 sm:gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-400 dark:ring-medical-500/35">
                      <PhoneIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        เบอร์โทรศัพท์ภายใน
                      </p>
                      <p className="mt-0.5 font-mono text-xl font-bold tracking-wide text-navy-900 dark:text-slate-100">
                        {CONTACT_INFO.phoneInternal}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        โทรศัพท์กลาง:{" "}
                        <a
                          href={CONTACT_INFO.phoneHref}
                          className="font-mono font-semibold text-navy-900 hover:text-medical-700 dark:text-slate-200 dark:hover:text-medical-300"
                        >
                          {CONTACT_INFO.phoneMain}
                        </a>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {CONTACT_INFO.itExtensionNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-slate-100 pt-4 sm:gap-3.5 dark:border-dark-border">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-medical-50 text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-400 dark:ring-medical-500/35">
                      <MailIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        จดหมายอิเล็กทรอนิกส์ (E-mail)
                      </p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="mt-0.5 block break-all font-mono text-sm font-semibold text-medical-700 hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
                      >
                        {CONTACT_INFO.email}
                      </a>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {CONTACT_INFO.emailNote}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal delayMs={140}>
              <article className="card-lift rounded-2xl border border-slate-200 bg-white p-4 shadow-xs hover:border-medical-500/45 hover:shadow-md sm:p-6 dark:border-dark-border dark:bg-dark-surface">
                <div className="flex items-center gap-2.5 text-navy-900 dark:text-slate-100">
                  <ClockIcon className="h-5 w-5 shrink-0 text-medical-600 dark:text-medical-400" />
                  <h2 className="text-base font-bold">วันและเวลาให้บริการ</h2>
                </div>
                <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {CONTACT_INFO.serviceHours.map((slot) => (
                    <div
                      key={slot.label}
                      className="rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-dark-border dark:bg-dark-elevated/70"
                    >
                      <dt className="text-xs font-semibold text-navy-900 dark:text-slate-100">
                        {slot.label}
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs font-medium text-medical-700 dark:text-medical-400">
                        {slot.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </ScrollReveal>
          </div>

          {/* คอลัมน์ขวา: แผนที่ Google Map และแนวทางประสานงาน */}
          <div className="space-y-6 lg:col-span-7">
            <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-dark-border dark:bg-dark-surface">
              <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5 dark:border-dark-border">
                <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-medical-700 ring-1 ring-navy-100 dark:bg-dark-elevated dark:text-medical-400 dark:ring-dark-border">
                    <MapPinIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-base font-bold leading-snug text-navy-900 dark:text-slate-100">
                      {CONTACT_INFO.googleMap.title}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {CONTACT_INFO.officeLocationNote} · 405 ถนนคลังอาวุธ ต.ขามใหญ่ อ.เมืองอุบลราชธานี
                    </p>
                  </div>
                </div>

                <a
                  href={CONTACT_INFO.googleMap.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-medical-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-medical-700 sm:w-auto sm:py-2 dark:hover:bg-medical-500"
                >
                  <span>เปิดนำทางใน Google Maps</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>

              <div className="relative h-[340px] w-full bg-slate-100 sm:h-[400px] lg:h-auto lg:aspect-[16/11] dark:bg-dark-elevated">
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

            <ScrollReveal delayMs={120}>
              <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-6 dark:border-dark-border dark:bg-dark-surface">
                <div className="flex items-center gap-2 text-navy-900 dark:text-slate-100">
                  <ShieldCheckIcon className="h-5 w-5 shrink-0 text-medical-600 dark:text-medical-400" />
                  <h2 className="text-base font-bold">
                    แนวทางการติดต่อประสานงานด้านไอที
                  </h2>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {CONTACT_INFO.coordinationGuides.map((guide) => (
                    <div
                      key={guide.title}
                      className="card-lift rounded-xl border border-slate-100 bg-slate-50/80 p-4 hover:border-medical-500/40 dark:border-dark-border dark:bg-dark-elevated/70"
                    >
                      <h3 className="text-sm font-bold text-navy-900 dark:text-slate-100">
                        {guide.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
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
