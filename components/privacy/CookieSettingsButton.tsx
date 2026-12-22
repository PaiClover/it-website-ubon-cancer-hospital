"use client";

import { requestOpenCookieSettings } from "@/lib/cookie-consent";
import { CookieIcon } from "@/components/ui/Icons";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={requestOpenCookieSettings}
      className="inline-flex items-center gap-2 text-slate-600 transition-colors hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
    >
      <CookieIcon className="h-4 w-4 text-medical-600 dark:text-medical-400" />
      <span>ตั้งค่าคุกกี้ (Cookie Settings)</span>
    </button>
  );
}
