"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  CONSENT_STORAGE_KEY,
  CONSENT_UPDATED_EVENT,
  CONSENT_VERSION,
  OPEN_COOKIE_SETTINGS_EVENT,
  saveCookieConsent,
  type CookieConsentState,
} from "@/lib/cookie-consent";
import { CloseIcon } from "@/components/ui/Icons";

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
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSettingsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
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
          aria-label="การขอความยินยอมใช้คุกกี้ (Cookie Consent)"
          className="animate-banner-in fixed inset-x-0 bottom-0 z-50 border-t-2 border-navy-900 bg-canvas/98 backdrop-blur-sm dark:border-medical-400/60 dark:bg-dark-canvas/98"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-5 text-center sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8 lg:text-left">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                Cookie Notice · PDPA
              </p>
              <p className="mt-1 text-pretty text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                เว็บไซต์นี้ใช้คุกกี้ที่จำเป็นและคุกกี้สถิติการเข้าชมแบบไม่ระบุตัวตน ท่านสามารถเลือกปรับแต่งได้ทุกเมื่อ
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:shrink-0 lg:justify-end">
              <button
                type="button"
                onClick={() => {
                  setAnalyticsDraft(true);
                  setSettingsOpen(true);
                }}
                className="text-xs font-semibold text-slate-600 underline-offset-4 transition-colors hover:text-navy-900 hover:underline dark:text-slate-300 dark:hover:text-white"
              >
                ตั้งค่าคุกกี้
              </button>
              <button
                type="button"
                onClick={handleNecessaryOnly}
                className="border-b border-slate-400 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-dark-border dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
              >
                ยอมรับเฉพาะที่จำเป็น
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="border-b-2 border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
              >
                ยอมรับทั้งหมด
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* หน้าต่างตั้งค่าคุกกี้แบบแผ่นเรียบ ไร้เงา ไร้กรอบมน */}
      {settingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            aria-hidden="true"
            onClick={() => setSettingsOpen(false)}
            className="animate-backdrop fixed inset-0 bg-navy-950/75"
          />

          <div className="animate-modal-panel relative z-10 w-full max-w-lg border-y-2 border-navy-900 bg-canvas dark:border-medical-400/60 dark:bg-dark-canvas">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 dark:border-dark-border">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-medical-600 dark:text-medical-400">
                  Privacy &amp; PDPA Settings
                </p>
                <h2
                  id="cookie-settings-title"
                  className="mt-1 text-lg font-bold text-navy-900 dark:text-slate-100"
                >
                  การตั้งค่าความเป็นส่วนตัวและคุกกี้
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="ปิดหน้าต่างตั้งค่าคุกกี้"
                className="inline-flex h-8 w-8 items-center justify-center text-slate-500 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 py-5">
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                เว็บไซต์นี้ไม่เก็บข้อมูลส่วนบุคคลที่ระบุตัวตน ใช้คุกกี้เฉพาะที่จำเป็นและเพื่อนับสถิติภาพรวมเท่านั้น
              </p>

              <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 dark:divide-dark-border dark:border-dark-border">
                <div className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 dark:text-slate-100">
                      1. คุกกี้ที่จำเป็น (Strictly Necessary)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      ใช้บันทึกตัวเลือกคุกกี้และการทำงานพื้นฐานของเว็บไซต์
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-medical-600 dark:text-medical-300">
                    เปิดตลอดเวลา
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 py-4">
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 dark:text-slate-100">
                      2. คุกกี้สถิติการเข้าชม (Analytics)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      ใช้นับยอดผู้เข้าชมภาพรวม (นับเฉพาะการเข้าชมครั้งแรก ไม่เก็บข้อมูลส่วนตัว)
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={analyticsDraft}
                    aria-label="เปิดหรือปิดคุกกี้วิเคราะห์และสถิติการเข้าชม"
                    onClick={() => setAnalyticsDraft((prev) => !prev)}
                    className={`relative mt-0.5 inline-flex h-5 w-10 shrink-0 cursor-pointer items-center transition-colors ${
                      analyticsDraft
                        ? "bg-medical-600 dark:bg-medical-400"
                        : "bg-slate-300 dark:bg-dark-elevated"
                    }`}
                  >
                    <span
                      className={`inline-block h-3.5 w-3.5 transform bg-white transition-transform ${
                        analyticsDraft ? "translate-x-5.5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-6 py-4 dark:border-dark-border">
              <button
                type="button"
                onClick={handleNecessaryOnly}
                className="text-xs font-semibold text-slate-500 transition-colors hover:text-navy-900 dark:text-slate-400 dark:hover:text-white"
              >
                เฉพาะที่จำเป็น
              </button>
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="border-b border-navy-900 pb-0.5 text-xs font-semibold text-navy-900 transition-colors hover:border-medical-600 hover:text-medical-600 dark:border-slate-300 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
                >
                  บันทึกการตั้งค่า
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="border-b-2 border-medical-600 pb-0.5 text-xs font-bold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
                >
                  ยอมรับทั้งหมด
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
