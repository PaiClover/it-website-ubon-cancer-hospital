import Link from "next/link";
import { FOOTER_RESOURCE_LINKS, PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { ItLogo } from "@/components/ui/ItLogo";
import { VisitorStatsSection } from "@/components/analytics/VisitorStatsSection";
import { CookieSettingsButton } from "@/components/privacy/CookieSettingsButton";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#F1F4F7] text-slate-600 dark:bg-[#181818] dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* คอลัมน์ที่ 1: หัวเรื่องหน่วยงานและสถิติการเข้าชม */}
          <div className="space-y-5 md:col-span-5">
            <Link href="/" className="group inline-block">
              <ItLogo size="md" />
            </Link>

            <VisitorStatsSection />
          </div>

          {/* คอลัมน์ที่ 2: สารบัญหน้าหลัก */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold text-navy-900 dark:text-slate-100">
              เมนูหลัก
            </h2>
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
            <h2 className="text-sm font-bold text-navy-900 dark:text-slate-100">
              เครื่องมือและนโยบาย
            </h2>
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
      </div>

      {/* แถบ Colophon ลิขสิทธิ์ด้านล่างสุดแยกพื้นหลัง */}
      <div className="bg-[#E4EBF1] text-slate-600 dark:bg-[#111111] dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-5 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            © {SITE_CONFIG.shortName} {SITE_CONFIG.hospitalName}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {SITE_CONFIG.shortCode} · {SITE_CONFIG.departmentName}
          </p>
        </div>
      </div>
    </footer>
  );
}
