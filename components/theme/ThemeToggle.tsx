"use client";

import { useSyncExternalStore } from "react";
import {
  THEME_CHANGED_EVENT,
  THEME_STORAGE_KEY,
  readStoredTheme,
  toggleTheme,
  type ThemeMode,
} from "@/lib/theme";
import { MoonIcon, SunIcon } from "@/components/ui/Icons";

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) {
      const isDark = event.newValue === "dark";
      document.documentElement.classList.toggle("dark", isDark);
      callback();
    }
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGED_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGED_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  return readStoredTheme();
}

function getServerThemeSnapshot(): undefined {
  return undefined;
}

interface ThemeToggleProps {
  /** แสดงข้อความกำกับข้างไอคอน (ใช้ในเมนูมือถือ) */
  showLabel?: boolean;
}

export function ThemeToggle({ showLabel = false }: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const isDark = theme === "dark";
  const label = isDark ? "สลับเป็นธีมสว่าง" : "สลับเป็นธีมมืด";

  if (showLabel) {
    return (
      <button
        type="button"
        onClick={() => toggleTheme()}
        aria-label={label}
        aria-pressed={isDark}
        className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-medical-500/50 hover:bg-medical-50/60 hover:text-navy-900 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:text-white"
      >
        <span className="inline-flex items-center gap-2.5">
          {theme === undefined ? (
            <MoonIcon className="h-4 w-4 text-medical-700 dark:text-medical-400" />
          ) : isDark ? (
            <SunIcon className="h-4 w-4 text-amber-400" />
          ) : (
            <MoonIcon className="h-4 w-4 text-medical-700" />
          )}
          <span>{isDark ? "โหมดมืด (Dark Mode)" : "โหมดสว่าง (Light Mode)"}</span>
        </span>
        <span className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-medical-700 ring-1 ring-slate-200 dark:bg-dark-surface dark:text-medical-300 dark:ring-dark-border">
          {isDark ? "เปลี่ยนสว่าง" : "เปลี่ยนมืด"}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className="group inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50/90 text-slate-700 transition-all duration-200 hover:border-medical-500/50 hover:bg-medical-50/60 hover:text-navy-900 active:scale-95 sm:h-10 sm:w-10 dark:border-dark-border dark:bg-dark-elevated dark:text-slate-200 dark:hover:border-medical-400/50 dark:hover:bg-navy-800 dark:hover:text-white"
    >
      {theme === undefined ? (
        <MoonIcon className="h-4 w-4 text-medical-700 transition-transform duration-300 group-hover:-rotate-12 dark:text-medical-400" />
      ) : isDark ? (
        <SunIcon className="h-4 w-4 text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <MoonIcon className="h-4 w-4 text-navy-900 transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>
  );
}
