"use client";

import { useSyncExternalStore } from "react";

const FALLBACK_YEAR = 2026;

function subscribe(): () => void {
  return () => {};
}

function getClientYear(): number {
  const currentYear = new Date().getFullYear();
  return Number.isFinite(currentYear) && currentYear >= FALLBACK_YEAR
    ? currentYear
    : FALLBACK_YEAR;
}

function getServerYear(): number {
  return FALLBACK_YEAR;
}

/**
 * แสดงปี ค.ศ. ปัจจุบันอัตโนมัติฝั่งเบราว์เซอร์ โดยคงหน้าเว็บให้เป็น Static HTML 100%
 */
export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, getClientYear, getServerYear);
  return <>{year}</>;
}
