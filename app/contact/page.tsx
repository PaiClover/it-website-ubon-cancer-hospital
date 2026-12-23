import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_INFO } from "@/data/contact";
import { LineQrContact } from "@/components/contact/LineQrContact";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ChevronRightIcon } from "@/components/ui/Icons";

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
            <h1 className="text-3xl font-bold leading-[1.28] tracking-tight text-navy-900 sm:text-4xl sm:leading-[1.24] lg:text-5xl lg:leading-[1.22] dark:text-slate-100">
              ติดต่อเรา
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {CONTACT_INFO.parentGroup} {CONTACT_INFO.hospitalName}
            </p>
          </div>
        </div>
      </section>

      {/* แถวบน: ข้อมูลที่ตั้ง เวลาให้บริการ และช่องทางการติดต่อแบบ 2 คอลัมน์สมดุล */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 lg:px-8 lg:pb-16">
        <div className="grid grid-cols-1 gap-12 border-b border-slate-200 pb-14 lg:grid-cols-12 lg:gap-16 lg:pb-16 dark:border-dark-border">
          {/* คอลัมน์ซ้าย: ที่อยู่และสถานที่ตั้ง + วันและเวลาให้บริการ */}
          <div className="divide-y divide-slate-200 border-b border-slate-200 pb-10 lg:col-span-6 lg:border-b-0 lg:pb-0 dark:divide-dark-border dark:border-dark-border">
            <ScrollReveal>
              <article className="pb-8">
                <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                  ที่อยู่และสถานที่ตั้ง
                </h2>
                <p className="mt-4 text-base font-bold text-navy-900 sm:text-lg dark:text-slate-100">
                  {CONTACT_INFO.unitName} {CONTACT_INFO.hospitalName}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-medical-600 sm:text-base dark:text-medical-300">
                  {CONTACT_INFO.officeLocationNote}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                </p>
              </article>
            </ScrollReveal>

            <ScrollReveal delayMs={70}>
              <article className="pt-8">
                <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                  วันและเวลาให้บริการ
                </h2>
                <dl className="mt-4 divide-y divide-slate-200/80 border-t border-slate-200/80 dark:divide-dark-border dark:border-dark-border">
                  {CONTACT_INFO.serviceHours.map((slot) => (
                    <div
                      key={slot.label}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                    >
                      <dt className="text-sm font-semibold leading-relaxed text-navy-900 sm:text-base dark:text-slate-100">
                        {slot.label}
                      </dt>
                      <dd className="shrink-0 whitespace-nowrap text-sm font-bold text-medical-600 dark:text-medical-300">
                        {slot.time}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </ScrollReveal>
          </div>

          {/* คอลัมน์ขวา: ช่องทางการติดต่อประสานงาน (โทรศัพท์ + อีเมล คู่กับ LINE ทางการ) */}
          <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-12 dark:lg:border-dark-border">
            <ScrollReveal delayMs={90}>
              <article>
                <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                  ช่องทางการติดต่อประสานงาน
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-12 sm:items-start sm:gap-8">
                  {/* โทรศัพท์ภายในและอีเมลติดต่อ */}
                  <div className="space-y-6 sm:col-span-6">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        เบอร์โทรศัพท์ภายใน
                      </p>
                      <p className="mt-1.5 text-4xl font-bold tracking-wide text-medical-600 dark:text-medical-300">
                        {CONTACT_INFO.phoneInternal}
                      </p>
                    </div>

                    <div className="border-t border-slate-200/80 pt-6 dark:border-dark-border">
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        อีเมลติดต่อ
                      </p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="mt-1.5 inline-block break-all border-b border-medical-600/50 pb-0.5 text-base font-semibold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300/50 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  {/* LINE ทางการ พร้อม QR Code และลิงก์ติดต่อเจ้าหน้าที่ */}
                  <LineQrContact
                    label={CONTACT_INFO.lineOfficial.label}
                    qrImage={CONTACT_INFO.lineOfficial.qrImage}
                    qrAlt={CONTACT_INFO.lineOfficial.qrAlt}
                    linkLabel={CONTACT_INFO.lineOfficial.linkLabel}
                    url={CONTACT_INFO.lineOfficial.url}
                    className="border-t border-slate-200/80 pt-6 sm:col-span-6 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0 dark:border-dark-border"
                  />
                </div>
              </article>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* แถวล่าง: แผนที่ตั้งเต็มความกว้างหน้าเนื้อหา */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <ScrollReveal delayMs={100}>
          <article>
            <div className="border-b border-slate-200 pb-4 dark:border-dark-border">
              <h2 className="text-xl font-bold leading-snug text-navy-900 sm:text-2xl dark:text-slate-100">
                {CONTACT_INFO.googleMap.title}
              </h2>
            </div>

            <div className="relative mt-6 h-[340px] w-full bg-slate-100 sm:h-[420px] lg:h-[480px] dark:bg-dark-elevated">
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
        </ScrollReveal>
      </section>
    </div>
  );
}
