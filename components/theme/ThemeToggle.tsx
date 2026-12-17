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
  /** ใช้สีขาวเมื่ออยู่บน Navbar โปร่งใสเหนือภาพ Hero */
  inverted?: boolean;
}

export function ThemeToggle({
  showLabel = false,
  inverted = false,
}: ThemeToggleProps) {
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
        className="flex w-full items-center justify-between py-3 text-sm font-medium text-slate-700 transition-colors hover:text-medical-600 dark:text-slate-200 dark:hover:text-medical-300"
      >
        <span className="inline-flex items-center gap-2.5">
          {theme === undefined ? (
            <MoonIcon className="h-4 w-4 text-medical-600 dark:text-medical-400" />
          ) : isDark ? (
            <SunIcon className="h-4 w-4 text-amber-400" />
          ) : (
            <MoonIcon className="h-4 w-4 text-medical-600" />
          )}
          <span>{isDark ? "โหมดมืด (Dark Mode)" : "โหมดสว่าง (Light Mode)"}</span>
        </span>
        <span className="border-b border-current pb-0.5 text-xs font-semibold text-medical-600 dark:text-medical-300">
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
      className={`group inline-flex h-9 w-9 shrink-0 items-center justify-center transition-colors sm:h-10 sm:w-10 ${
        inverted
          ? "text-white/90 hover:text-amber-glow-500"
          : "text-slate-600 hover:text-medical-600 dark:text-slate-300 dark:hover:text-medical-300"
      }`}
    >
      {theme === undefined ? (
        <MoonIcon className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-12" />
      ) : isDark ? (
        <SunIcon className="h-4 w-4 text-amber-400 transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <MoonIcon
          className={`h-4 w-4 transition-transform duration-300 group-hover:-rotate-12 ${
            inverted ? "text-white" : "text-navy-900"
          }`}
        />
      )}
    </button>
  );
}
