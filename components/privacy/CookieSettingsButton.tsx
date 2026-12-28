"use client";

import { requestOpenCookieSettings } from "@/lib/cookie-consent";

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={requestOpenCookieSettings}
      className="cursor-pointer text-slate-700 underline-offset-4 transition-colors hover:text-medical-600 hover:underline dark:text-slate-300 dark:hover:text-medical-300"
    >
      ตั้งค่าคุกกี้
    </button>
  );
}
