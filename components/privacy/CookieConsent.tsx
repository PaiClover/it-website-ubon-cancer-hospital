"use client";

import { Fragment, useEffect, useState, useSyncExternalStore } from "react";
import { FOOTER_LEGAL_LINKS } from "@/data/navigation";
import {
  CONSENT_STORAGE_KEY,
  CONSENT_UPDATED_EVENT,
  CONSENT_VERSION,
  OPEN_COOKIE_SETTINGS_EVENT,
  saveCookieConsent,
  type CookieConsentState,
} from "@/lib/cookie-consent";
import { CloseIcon, CookieIcon } from "@/components/ui/Icons";

function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_UPDATED_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_UPDATED_EVENT, callback);
  };
}

function getConsentSnapshot(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerConsentSnapshot(): undefined {
  return undefined;
}

function parseConsent(raw: string | null | undefined): CookieConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== "boolean"
    ) {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
      version: CONSENT_VERSION,
    };
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const rawSnapshot = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );

  const isClientHydrated = rawSnapshot !== undefined;
  const savedConsent = parseConsent(rawSnapshot);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(true);

  useEffect(() => {
    const handleOpenSettings = () => {
      const current = parseConsent(getConsentSnapshot());
      setAnalyticsDraft(current ? current.analytics : true);
      setSettingsOpen(true);
    };

    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
    return () =>
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
  }, []);

  useEffect(() => {
    if (!settingsOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [settingsOpen]);

  if (!isClientHydrated) return null;

  const showBanner = savedConsent === null && !settingsOpen;

  const handleAcceptAll = () => {
    saveCookieConsent(true);
    setSettingsOpen(false);
  };

  const handleNecessaryOnly = () => {
    saveCookieConsent(false);
    setSettingsOpen(false);
  };

  const handleSaveCustom = () => {
    saveCookieConsent(analyticsDraft);
    setSettingsOpen(false);
  };

  return (
    <>
      {/* แถบขอความยินยอมคุกกี้เต็มความกว้างด้านล่าง คั่นด้วยเส้นแนวนอนบาง ไม่มีกล่องลอยหรือเงา */}
      {showBanner && (
        <aside
          role="region"
          aria-label="การขอความยินยอมใช้คุกกี้"
          className="animate-banner-in fixed inset-x-0 bottom-0 z-50 border-t-2 border-navy-900 bg-canvas/98 backdrop-blur-sm dark:border-medical-300/70 dark:bg-dark-canvas/98"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-center sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8 lg:text-left">
            <div className="max-w-2xl">
              <p className="inline-flex items-center justify-center gap-2 text-xs font-bold text-navy-900 sm:text-sm lg:justify-start dark:text-slate-100">
                <CookieIcon className="h-4 w-4 shrink-0 text-medical-600 dark:text-medical-300" />
                <span>การใช้คุกกี้บนเว็บไซต์</span>
              </p>
              <p className="mt-1.5 text-pretty text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                เว็บไซต์นี้ใช้คุกกี้ที่จำเป็นต่อการทำงานและคุกกี้สถิติการเข้าชมแบบไม่ระบุตัวตน
                ท่านสามารถอ่าน{" "}
                <a
                  href={FOOTER_LEGAL_LINKS[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-medical-600 underline-offset-4 transition-colors hover:text-navy-900 hover:underline dark:text-medical-300 dark:hover:text-white"
                >
                  {FOOTER_LEGAL_LINKS[0].label}
                </a>{" "}
                หรือเลือกปรับแต่งได้ทุกเมื่อ
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 lg:shrink-0 lg:justify-end">
              <button
                type="button"
                onClick={() => {
                  setAnalyticsDraft(true);
                  setSettingsOpen(true);
                }}
                className="cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-navy-900 sm:text-sm dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
              >
                ตั้งค่าคุกกี้
              </button>

              <button
                type="button"
                onClick={handleNecessaryOnly}
                className="cursor-pointer rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 sm:px-4 sm:text-sm dark:border-white/25 dark:text-slate-100 dark:hover:border-medical-300 dark:hover:text-medical-300"
              >
                ยอมรับเฉพาะที่จำเป็น
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className="cursor-pointer rounded-lg bg-medical-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-medical-700 sm:px-4.5 sm:text-sm dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
              >
                ยอมรับทั้งหมด
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* หน้าต่างตั้งค่าความเป็นส่วนตัวและคุกกี้สไตล์นิตยสารเรียบ ไร้เงา รองรับ Responsive */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            aria-hidden="true"
            onClick={() => setSettingsOpen(false)}
            className="animate-backdrop fixed inset-0 bg-navy-950/75"
          />

          <div className="animate-modal-panel relative z-10 flex max-h-[88svh] w-full max-w-xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-canvas sm:rounded-2xl dark:border-white/20 dark:bg-dark-canvas">
            {/* ส่วนหัวหน้าต่าง */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-7 sm:py-5 dark:border-dark-border">
              <div className="min-w-0">
                <h2
                  id="cookie-settings-title"
                  className="text-balance text-lg font-bold leading-snug text-navy-900 sm:text-xl dark:text-slate-100"
                >
                  การตั้งค่าความเป็นส่วนตัวและคุกกี้
                </h2>
                {savedConsent && (
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    สถานะปัจจุบัน:{" "}
                    <span className="font-semibold text-medical-600 dark:text-medical-300">
                      {savedConsent.analytics
                        ? "ยอมรับทั้งหมด"
                        : "เฉพาะคุกกี้ที่จำเป็น"}
                    </span>
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="ปิดหน้าต่างตั้งค่าคุกกี้"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-slate-500 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* เนื้อหาหลักเลื่อนขึ้นลงได้เมื่อหน้าจอเล็ก */}
            <div className="editorial-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
              <p className="text-pretty text-xs leading-relaxed text-slate-600 sm:text-sm sm:leading-[1.75] dark:text-slate-300">
                เว็บไซต์นี้ไม่เก็บข้อมูลส่วนบุคคลที่ระบุตัวตน ใช้คุกกี้เพื่อการทำงานพื้นฐานของระบบ
                และสามารถเลือกเปิดหรือปิดคุกกี้นับสถิติการเข้าชมภาพรวมได้ตามต้องการ
              </p>

              {/* รายการประเภทคุกกี้ */}
              <div className="mt-5 divide-y divide-slate-200 border-t border-slate-200 dark:divide-dark-border dark:border-dark-border">
                <div className="flex items-start justify-between gap-4 py-4 sm:py-5">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-navy-900 sm:text-base dark:text-slate-100">
                      คุกกี้ที่จำเป็นต่อการทำงาน
                    </h3>
                    <p className="mt-1 text-pretty text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      ใช้จดจำตัวเลือกการตั้งค่าคุกกี้และช่วยให้หน้าเว็บไซต์ทำงานได้อย่างถูกต้อง
                    </p>
                  </div>
                  <span className="shrink-0 pt-0.5 text-xs font-semibold text-medical-600 dark:text-medical-300">
                    เปิดใช้งานเสมอ
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 py-4 sm:py-5">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-navy-900 sm:text-base dark:text-slate-100">
                      คุกกี้สถิติการเข้าชม
                    </h3>
                    <p className="mt-1 text-pretty text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                      ใช้นับจำนวนผู้เข้าชมภาพรวมแบบไม่ระบุตัวตน (นับเฉพาะการเข้าชมครั้งแรก)
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 pt-0.5">
                    <span
                      className={`text-xs font-semibold ${
                        analyticsDraft
                          ? "text-medical-600 dark:text-medical-300"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {analyticsDraft ? "เปิด" : "ปิด"}
                    </span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={analyticsDraft}
                      aria-label="เปิดหรือปิดคุกกี้สถิติการเข้าชม"
                      onClick={() => setAnalyticsDraft((prev) => !prev)}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ${
                        analyticsDraft
                          ? "bg-medical-600 dark:bg-medical-400"
                          : "bg-slate-300 dark:bg-dark-elevated"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                          analyticsDraft ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* ลิงก์เอกสารนโยบาย PDPA ฉบับจริงของหน่วยงาน */}
              <div className="mt-2 border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-500 dark:border-dark-border dark:text-slate-400">
                <span>เอกสารที่เกี่ยวข้อง: </span>
                <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
                  {FOOTER_LEGAL_LINKS.map((item, idx) => (
                    <Fragment key={item.href}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-medical-600 underline-offset-4 transition-colors hover:text-navy-900 hover:underline dark:text-medical-300 dark:hover:text-white"
                      >
                        {item.label}
                      </a>
                    </Fragment>
                  ))}
                </span>
              </div>
            </div>

            {/* แถบปุ่มเลือกโหมดและบันทึกการตั้งค่า (เลือกแล้วยังอยู่หน้านี้จนกว่าจะกดบันทึก) */}
            <div className="flex shrink-0 flex-col items-stretch justify-between gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:px-7 dark:border-dark-border">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => setAnalyticsDraft(false)}
                  aria-pressed={!analyticsDraft}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs transition-colors sm:px-3.5 sm:py-2 sm:text-sm ${
                    !analyticsDraft
                      ? "border-medical-600 bg-medical-50 font-semibold text-medical-700 dark:border-medical-300 dark:bg-medical-300/15 dark:text-medical-300"
                      : "border-slate-300 font-medium text-slate-600 hover:border-slate-400 hover:text-navy-900 dark:border-white/15 dark:text-slate-300 dark:hover:border-white/35 dark:hover:text-white"
                  }`}
                >
                  ยอมรับเฉพาะที่จำเป็น
                </button>
                <button
                  type="button"
                  onClick={() => setAnalyticsDraft(true)}
                  aria-pressed={analyticsDraft}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs transition-colors sm:px-3.5 sm:py-2 sm:text-sm ${
                    analyticsDraft
                      ? "border-medical-600 bg-medical-50 font-semibold text-medical-700 dark:border-medical-300 dark:bg-medical-300/15 dark:text-medical-300"
                      : "border-slate-300 font-medium text-slate-600 hover:border-slate-400 hover:text-navy-900 dark:border-white/15 dark:text-slate-300 dark:hover:border-white/35 dark:hover:text-white"
                  }`}
                >
                  ยอมรับทั้งหมด
                </button>
              </div>

              <button
                type="button"
                onClick={handleSaveCustom}
                className="w-full cursor-pointer rounded-lg bg-medical-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-medical-700 sm:w-auto sm:px-5 sm:text-sm dark:bg-medical-300 dark:text-navy-950 dark:hover:bg-amber-glow-500"
              >
                บันทึกการตั้งค่า
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
