export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "ubch_it_theme";
export const THEME_CHANGED_EVENT = "ubch:theme-changed";

/** สคริปต์รันก่อนหน้าเว็บวาดผล (ใน <head>) เพื่อป้องกันอาการจอกระพริบขาว */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export function readStoredTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(theme: ThemeMode): void {
  if (typeof window === "undefined") return;

  const root = document.documentElement;
  if (theme === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ละเว้นกรณี Private Mode ที่ปิด localStorage
  }

  window.dispatchEvent(new Event(THEME_CHANGED_EVENT));
}

export function toggleTheme(): ThemeMode {
  const next: ThemeMode = readStoredTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  return next;
}
