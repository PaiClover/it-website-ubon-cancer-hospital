import Link from "next/link";
import { FOOTER_RESOURCE_LINKS, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { CONTACT_INFO } from "@/data/contact";
import { ItLogo } from "@/components/ui/ItLogo";
import { CookieSettingsButton } from "@/components/privacy/CookieSettingsButton";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-light-sea-green-500 bg-canvas text-slate-600 dark:border-amber-glow-500 dark:bg-dark-canvas dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* คอลัมน์ที่ 1: หัวเรื่องหน่วยงานและที่ตั้ง */}
          <div className="space-y-5 md:col-span-5">
            <Link href="/" className="group inline-block">
              <ItLogo size="md" />
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {SITE_CONFIG.groupName} · {SITE_CONFIG.missionName}
              <br />
              {SITE_CONFIG.departmentName}
            </p>

            <div className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500 dark:border-dark-border dark:text-slate-400">
              <p className="font-medium text-navy-900 dark:text-slate-200">
                {CONTACT_INFO.officeLocationNote}
              </p>
              <p className="mt-1">
                {CONTACT_INFO.addressLine1} {CONTACT_INFO.addressLine2}
              </p>
              <p className="mt-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                โทร. {CONTACT_INFO.phoneMain} (ภายใน {CONTACT_INFO.phoneInternal})
                {" · "}
                <Link
                  href="/contact"
                  className="font-sans font-semibold text-medical-600 underline underline-offset-4 transition-colors hover:text-navy-900 dark:text-medical-300 dark:hover:text-white"
                >
                  แผนที่ Google Map
                </Link>
              </p>
            </div>
          </div>

          {/* คอลัมน์ที่ 2: สารบัญหน้าหลัก */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
              Directory
            </h2>
            <p className="mt-1 text-sm font-bold text-navy-900 dark:text-slate-100">
              เมนูหลัก
            </p>
            <ul className="mt-4 divide-y divide-slate-200/80 border-t border-slate-200 text-sm dark:divide-dark-border dark:border-dark-border">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-2.5 text-slate-600 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* คอลัมน์ที่ 3: เครื่องมือและนโยบาย */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
              Resources &amp; Policy
            </h2>
            <p className="mt-1 text-sm font-bold text-navy-900 dark:text-slate-100">
              เครื่องมือและนโยบาย
            </p>
            <ul className="mt-4 divide-y divide-slate-200/80 border-t border-slate-200 text-sm dark:divide-dark-border dark:border-dark-border">
              {FOOTER_RESOURCE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-2.5 text-slate-600 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="py-2.5">
                <CookieSettingsButton />
              </li>
            </ul>
          </div>
        </div>

        {/* แถบ Colophon ลิขสิทธิ์ด้านล่าง */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-dark-border dark:text-slate-400">
          <p>
            © {SITE_CONFIG.shortName} {SITE_CONFIG.hospitalName}
          </p>
          <p className="font-mono text-[11px] tracking-wider text-slate-400">
            {SITE_CONFIG.shortCode} · {SITE_CONFIG.departmentName}
          </p>
        </div>
      </div>
    </footer>
  );
}
