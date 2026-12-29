"use client";

import { useEffect } from "react";
import {
  CONSENT_UPDATED_EVENT,
  readStoredConsent,
  syncConsentCookie,
} from "@/lib/cookie-consent";
import type { VisitorStatsPayload } from "@/lib/visitor-stats";

const FIRST_VISIT_LOCAL_KEY = "ubch_it_first_visit_counted";
export const STATS_UPDATED_EVENT = "ubch:stats-updated";

// ป้องกันการส่ง POST ซ้ำระหว่าง React StrictMode หรือการเปลี่ยนหน้าเร็วๆ
let inFlightFirstVisitPost: Promise<void> | null = null;

function hasCountedLocally(): boolean {
  try {
    return window.localStorage.getItem(FIRST_VISIT_LOCAL_KEY) === "1";
  } catch {
    return false;
  }
}

function markCountedLocally(): void {
  try {
    window.localStorage.setItem(FIRST_VISIT_LOCAL_KEY, "1");
  } catch {
    // ละเว้นกรณี Private Mode ที่ปิด localStorage (เซิร์ฟเวอร์ยังคงตรวจซ้ำด้วย HttpOnly Cookie)
  }
}

async function recordFirstVisitIfConsented(): Promise<void> {
  if (typeof window === "undefined") return;
  if (hasCountedLocally()) return;

  const consent = readStoredConsent();
  if (!consent?.analytics) return;

  if (inFlightFirstVisitPost) {
    await inFlightFirstVisitPost;
    return;
  }

  inFlightFirstVisitPost = (async () => {
    try {
      // ให้แน่ใจว่าคุกกี้ความยินยอมถูกส่งไปพร้อมคำขอเพื่อผ่านการตรวจ PDPA ฝั่งเซิร์ฟเวอร์
      syncConsentCookie(true);

      const response = await fetch("/api/stats", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "X-Requested-With": "ubch-it-stats",
        },
        body: JSON.stringify({ event: "first_visit" }),
      });
      if (!response.ok) return;

      const data = (await response.json()) as VisitorStatsPayload;
      markCountedLocally();

      window.dispatchEvent(
        new CustomEvent<VisitorStatsPayload>(STATS_UPDATED_EVENT, {
          detail: data,
        })
      );
    } catch {
      // ไม่ให้กระทบประสบการณ์การใช้งานหน้าเว็บหากเครือข่ายขัดข้องชั่วคราว
    } finally {
      inFlightFirstVisitPost = null;
    }
  })();

  await inFlightFirstVisitPost;
}

/**
 * คอมโพเนนต์ส่วนกลางสำหรับบันทึกการเข้าชมเว็บไซต์ครั้งแรก (ไม่แสดงผล UI)
 * ทำงานได้จากทุกหน้าปลายทาง ไม่ว่าผู้ใช้จะเปิดเข้าหน้าแรก หน้าข่าว หรือหน้าผลงานก่อน
 */
export function VisitorTracker() {
  useEffect(() => {
    void recordFirstVisitIfConsented();

    const handleConsentUpdated = () => {
      void recordFirstVisitIfConsented();
    };

    window.addEventListener(CONSENT_UPDATED_EVENT, handleConsentUpdated);
    return () => {
      window.removeEventListener(CONSENT_UPDATED_EVENT, handleConsentUpdated);
    };
  }, []);

  return null;
}
