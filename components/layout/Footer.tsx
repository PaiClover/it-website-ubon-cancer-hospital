import Link from "next/link";
import { FOOTER_RESOURCE_LINKS, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { CONTACT_INFO } from "@/data/contact";
import { ItLogo } from "@/components/ui/ItLogo";
import { MapPinIcon } from "@/components/ui/Icons";
import { CookieSettingsButton } from "@/components/privacy/CookieSettingsButton";

export function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-medical-600 bg-navy-950 text-slate-300 dark:border-medical-500 dark:bg-[#160605]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* คอลัมน์ที่ 1: โลโก้และข้อมูลหน่วยงาน */}
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="group inline-block rounded-xl">
              <ItLogo size="md" inverted />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-300/90">
              {SITE_CONFIG.groupName} · {SITE_CONFIG.missionName}
              <br />
              {SITE_CONFIG.departmentName}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-slate-300 transition-colors hover:border-medical-500/40 hover:bg-white/10"
            >
              <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-medical-400" />
              <span>
                {CONTACT_INFO.addressLine1} {CONTACT_INFO.addressLine2}
                <br />
                <span className="font-mono text-slate-400">
                  โทร. {CONTACT_INFO.phoneMain} (ต่อ {CONTACT_INFO.phoneInternal}) · ดูแผนที่ Google Map
                </span>
              </span>
            </Link>
          </div>

          {/* คอลัมน์ที่ 2: เมนูนำทาง */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold tracking-wide text-white">
              เมนูหลัก
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-medical-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* คอลัมน์ที่ 3: โครงสร้างเว็บไซต์ & มาตรฐาน */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold tracking-wide text-white">
              เครื่องมือและนโยบาย
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_RESOURCE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-medical-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          </div>
        </div>

        {/* แถบลิขสิทธิ์ด้านล่าง */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.shortName} {SITE_CONFIG.hospitalName}
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            {SITE_CONFIG.shortCode} · {SITE_CONFIG.departmentName}
          </p>
        </div>
      </div>
    </footer>
  );
}
