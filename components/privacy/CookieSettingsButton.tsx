"use client";

import { requestOpenCookieSettings } from "@/lib/cookie-consent";
import { CookieIcon } from "@/components/ui/Icons";

interface CookieSettingsButtonProps {
  variant?: "footer" | "inline";
}

export function CookieSettingsButton({
  variant = "footer",
}: CookieSettingsButtonProps) {
  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={requestOpenCookieSettings}
        className="inline-flex items-center gap-1.5 border-b border-medical-600/50 pb-0.5 font-semibold text-medical-600 transition-colors hover:border-navy-900 hover:text-navy-900 dark:border-medical-300/50 dark:text-medical-300 dark:hover:border-white dark:hover:text-white"
      >
        <CookieIcon className="h-3.5 w-3.5" />
        <span>ตั้งค่าคุกกี้</span>
      </button>
    );
  }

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
