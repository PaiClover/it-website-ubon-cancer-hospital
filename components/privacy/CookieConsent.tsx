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
import {
  CheckCircleIcon,
  CloseIcon,
  CookieIcon,
  ShieldCheckIcon,
  SlidersIcon,
} from "@/components/ui/Icons";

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
      {showBanner && (
        <aside
          role="region"
          aria-label="การขอความยินยอมใช้คุกกี้ (Cookie Consent)"
          className="animate-banner-in fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5"
        >
          <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200/90 bg-white/98 p-5 shadow-2xl ring-1 ring-navy-900/5 backdrop-blur-md sm:p-6 dark:border-dark-border dark:bg-dark-surface/98 dark:ring-white/5">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-medical-700 ring-1 ring-navy-100 dark:bg-dark-elevated dark:text-medical-400 dark:ring-dark-border">
                  <CookieIcon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-bold text-navy-900 sm:text-base dark:text-slate-100">
                      เว็บไซต์นี้ใช้คุกกี้เพื่อพัฒนาประสบการณ์การใช้งาน (PDPA)
                    </h2>
                    <span className="rounded-full bg-medical-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                      PRIVACY FIRST
                    </span>
                  </div>
                  <p className="max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                    งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี ใช้คุกกี้ที่จำเป็นต่อการทำงานของเว็บไซต์ และคุกกี้วิเคราะห์เพื่อจัดเก็บสถิติการเข้าชมแบบไม่ระบุตัวตน (นับเฉพาะการเข้าชมครั้งแรก) ท่านสามารถเลือกยอมรับหรือปรับแต่งการตั้งค่าได้ทุกเมื่อ
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setAnalyticsDraft(true);
                    setSettingsOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-medical-500/50 hover:text-navy-900 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-white"
                >
                  <SlidersIcon className="h-3.5 w-3.5" />
                  ตั้งค่าคุกกี้
                </button>
                <button
                  type="button"
                  onClick={handleNecessaryOnly}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-slate-100 dark:border-dark-border dark:bg-dark-canvas dark:text-slate-200 dark:hover:bg-dark-elevated"
                >
                  ยอมรับเฉพาะที่จำเป็น
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="rounded-xl bg-medical-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-medical-700 dark:hover:bg-medical-500"
                >
                  ยอมรับทั้งหมด
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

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
            className="animate-backdrop fixed inset-0 bg-navy-950/70 backdrop-blur-xs"
          />

          <div className="animate-modal-panel relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-dark-border dark:bg-dark-surface">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 bg-navy-900 px-6 py-5 text-white dark:border-dark-border dark:bg-[#081524]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-medical-600/25 text-medical-200 ring-1 ring-medical-500/40">
                  <ShieldCheckIcon className="h-5 w-5" />
                </div>
                <div>
                  <h2
                    id="cookie-settings-title"
                    className="text-base font-bold"
                  >
                    การตั้งค่าความเป็นส่วนตัวและคุกกี้
                  </h2>
                  <p className="text-xs text-slate-300">
                    ตามแนวทาง พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="ปิดหน้าต่างตั้งค่าคุกกี้"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <p className="text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
                เว็บไซต์นี้ไม่เก็บข้อมูลส่วนบุคคลที่ระบุตัวตนผู้ป่วยหรือผู้ใช้งาน ใช้คุกกี้เฉพาะเท่าที่จำเป็นและเพื่อวัดสถิติภาพรวมการเข้าชมเท่านั้น
              </p>

              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-dark-border dark:bg-dark-elevated/70">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 dark:text-slate-100">
                      1. คุกกี้ที่จำเป็นต่อการทำงาน (Strictly Necessary)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      ใช้บันทึกตัวเลือกความยินยอมคุกกี้และการทำงานพื้นฐานของเว็บไซต์ ไม่สามารถปิดการใช้งานได้
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-medical-50 px-2.5 py-1 text-[11px] font-semibold text-medical-700 ring-1 ring-medical-200 dark:bg-medical-600/15 dark:text-medical-300 dark:ring-medical-500/35">
                    <CheckCircleIcon className="h-3.5 w-3.5" />
                    เปิดตลอดเวลา
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-dark-border dark:bg-dark-elevated/40">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-navy-900 dark:text-slate-100">
                      2. คุกกี้วิเคราะห์และสถิติการเข้าชม (Visitor Statistics)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      ใช้นับจำนวนผู้เข้าชมเว็บไซต์ภาพรวม (วันนี้, เมื่อวาน, สัปดาห์นี้, ปีนี้ และทั้งหมด) โดยจดจำเฉพาะการเข้าชมเว็บไซต์ครั้งแรก ไม่เก็บชื่อหรือข้อมูลส่วนตัว
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={analyticsDraft}
                    aria-label="เปิดหรือปิดคุกกี้วิเคราะห์และสถิติการเข้าชม"
                    onClick={() => setAnalyticsDraft((prev) => !prev)}
                    className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                      analyticsDraft
                        ? "bg-medical-600"
                        : "bg-slate-300 dark:bg-slate-600"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                        analyticsDraft ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-6 py-4 dark:border-dark-border dark:bg-dark-elevated/70">
              <button
                type="button"
                onClick={handleNecessaryOnly}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-dark-border dark:bg-dark-surface dark:text-slate-300 dark:hover:bg-navy-800"
              >
                เฉพาะที่จำเป็น
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="rounded-xl border border-navy-900 bg-white px-4 py-2 text-xs font-semibold text-navy-900 transition-colors hover:bg-navy-50 dark:border-medical-400/60 dark:bg-dark-surface dark:text-medical-300 dark:hover:bg-medical-600/15"
                >
                  บันทึกการตั้งค่า
                </button>
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="rounded-xl bg-medical-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-medical-700 dark:hover:bg-medical-500"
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
