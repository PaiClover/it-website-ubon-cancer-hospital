export interface CookieConsentState {
  /** คุกกี้ที่จำเป็นต่อการทำงานของเว็บไซต์ (เปิดเสมอ) */
  necessary: true;
  /** คุกกี้วิเคราะห์และนับสถิติการเข้าชมแบบไม่ระบุตัวตน */
  analytics: boolean;
  /** เวลาที่ผู้ใช้บันทึกความยินยอม (ISO string) */
  updatedAt: string;
  /** เวอร์ชันนโยบายคุกกี้ */
  version: number;
}

export const CONSENT_STORAGE_KEY = "ubch_it_cookie_consent";
export const CONSENT_COOKIE_NAME = "ubch_it_consent";
export const CONSENT_VERSION = 1;
export const CONSENT_UPDATED_EVENT = "ubch:consent-updated";
export const OPEN_COOKIE_SETTINGS_EVENT = "ubch:open-cookie-settings";

export function readStoredConsent(): CookieConsentState | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (
      parsed.version !== CONSENT_VERSION ||
      typeof parsed.analytics !== "boolean"
    ) {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
      version: CONSENT_VERSION,
    };
  } catch {
    return null;
  }
}

export function syncConsentCookie(analytics: boolean): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;

  // บันทึกคุกกี้ความยินยอมแบบ First-party (อายุ 180 วัน) พร้อม flag Secure บน HTTPS
  const maxAgeSeconds = 180 * 24 * 60 * 60;
  const value = analytics ? "all" : "necessary";
  const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE_NAME}=${value}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secureFlag}`;
}

export function saveCookieConsent(analytics: boolean): CookieConsentState {
  const nextState: CookieConsentState = {
    necessary: true,
    analytics,
    updatedAt: new Date().toISOString(),
    version: CONSENT_VERSION,
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify(nextState)
      );
    } catch {
      // ละเว้นกรณีเบราว์เซอร์ปิด localStorage (เช่น Private Mode เข้มงวด)
    }

    syncConsentCookie(analytics);

    window.dispatchEvent(
      new CustomEvent<CookieConsentState>(CONSENT_UPDATED_EVENT, {
        detail: nextState,
      })
    );
  }

  return nextState;
}

export function requestOpenCookieSettings(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}
