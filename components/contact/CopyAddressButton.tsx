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
      className={`inline-flex items-center gap-1.5 border-b pb-0.5 text-xs font-bold transition-colors ${
        copied
          ? "border-emerald-600 text-emerald-700 dark:border-emerald-400 dark:text-emerald-400"
          : "border-navy-900/50 text-navy-900 hover:border-medical-600 hover:text-medical-600 dark:border-slate-400/50 dark:text-slate-200 dark:hover:border-medical-300 dark:hover:text-medical-300"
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
