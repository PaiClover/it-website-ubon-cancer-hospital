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
        className="inline-flex items-center gap-1.5 font-semibold text-medical-700 underline decoration-medical-500/50 underline-offset-2 transition-colors hover:text-navy-900 dark:text-medical-400 dark:hover:text-medical-300"
      >
        <CookieIcon className="h-3.5 w-3.5" />
        ตั้งค่าคุกกี้
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={requestOpenCookieSettings}
      className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-medical-200"
    >
      <CookieIcon className="h-4 w-4 text-medical-500" />
      <span>ตั้งค่าคุกกี้ (Cookie Settings)</span>
    </button>
  );
}
