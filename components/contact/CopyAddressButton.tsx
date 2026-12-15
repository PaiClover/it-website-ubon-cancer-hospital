"use client";

import { useState } from "react";
import { CheckCircleIcon, CopyIcon } from "@/components/ui/Icons";

interface CopyAddressButtonProps {
  text: string;
}

export function CopyAddressButton({ text }: CopyAddressButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ละเว้นกรณีเบราว์เซอร์ไม่รองรับ Clipboard API
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors sm:w-auto sm:py-1.5 ${
        copied
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-500/15 dark:text-emerald-300"
          : "border-slate-200 bg-white text-navy-900 hover:border-medical-500/50 hover:bg-medical-50/60 hover:text-medical-700 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-100 dark:hover:border-medical-400/50 dark:hover:text-medical-300"
      }`}
    >
      {copied ? (
        <>
          <CheckCircleIcon className="h-3.5 w-3.5" />
          <span>คัดลอกที่อยู่แล้ว</span>
        </>
      ) : (
        <>
          <CopyIcon className="h-3.5 w-3.5" />
          <span>คัดลอกที่อยู่</span>
        </>
      )}
    </button>
  );
}
