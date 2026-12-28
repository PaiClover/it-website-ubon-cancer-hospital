import { Fragment } from "react";
import Link from "next/link";
import { FOOTER_LEGAL_LINKS, FOOTER_LINK_GROUPS } from "@/data/navigation";
import { SITE_CONFIG } from "@/data/site";
import { ItLogo } from "@/components/ui/ItLogo";
import { CopyrightYear } from "@/components/layout/CopyrightYear";
import { VisitorStatsSection } from "@/components/analytics/VisitorStatsSection";
import { CookieSettingsButton } from "@/components/privacy/CookieSettingsButton";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-[#F1F4F7] text-slate-600 dark:border-dark-border dark:bg-[#181818] dark:text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* ฝั่งซ้าย: โลโก้หน่วยงานและสถิติการเข้าชม */}
          <div className="space-y-6 lg:col-span-5">
            <Link href="/" className="group inline-block">
              <ItLogo size="md" />
            </Link>

            <VisitorStatsSection />
          </div>

          {/* ฝั่งขวา: เมนูนำทาง 3 คอลัมน์สมดุล ครอบคลุมทุกหมวดของเว็บไซต์ */}
          <nav
            aria-label="ลิงก์ส่วนท้ายเว็บไซต์"
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:col-span-7 lg:gap-x-8"
          >
            {FOOTER_LINK_GROUPS.map((group, groupIndex) => {
              const isLastGroup = groupIndex === FOOTER_LINK_GROUPS.length - 1;
              return (
                <div
                  key={group.title}
                  className={isLastGroup ? "col-span-2 sm:col-span-1" : undefined}
                >
                  <h2 className="text-sm font-semibold tracking-tight text-navy-900 sm:text-[15px] dark:text-slate-100">
                    {group.title}
                  </h2>
                  <ul
                    className={`mt-3 text-sm ${
                      isLastGroup
                        ? "grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-1"
                        : "space-y-2.5"
                    }`}
                  >
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="inline-block text-slate-600 underline-offset-4 transition-colors hover:text-medical-600 hover:underline dark:text-slate-300 dark:hover:text-medical-300"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </div>
      </div>

      {/* แถบ Colophon ลิขสิทธิ์ นโยบายคุ้มครองข้อมูลส่วนบุคคล และการตั้งค่าคุกกี้ */}
      <div className="bg-[#E4EBF1] text-slate-700 dark:bg-[#111111] dark:text-slate-300">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3.5 px-4 py-5 text-center text-xs sm:px-6 sm:text-[13px] lg:px-8 xl:flex-row xl:items-center xl:py-4 xl:text-left">
          <p className="text-balance leading-relaxed">
            © <CopyrightYear /> {SITE_CONFIG.copyrightHolder}
          </p>

          <nav
            aria-label="นโยบายและความเป็นส่วนตัว"
            className="flex flex-col items-center gap-y-2 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-3.5 sm:gap-y-1.5 xl:shrink-0 xl:justify-end"
          >
            {FOOTER_LEGAL_LINKS.map((item) => (
              <Fragment key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap text-slate-700 underline-offset-4 transition-colors hover:text-medical-600 hover:underline dark:text-slate-300 dark:hover:text-medical-300"
                >
                  {item.label}
                </a>
                <span
                  aria-hidden="true"
                  className="hidden select-none text-slate-400 sm:inline dark:text-slate-500"
                >
                  |
                </span>
              </Fragment>
            ))}
            <CookieSettingsButton />
          </nav>
        </div>
      </div>
    </footer>
  );
}
