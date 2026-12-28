"use client";

import { useEffect, useState } from "react";
import type { VisitorStatsPayload } from "@/lib/visitor-stats";
import { STATS_UPDATED_EVENT } from "@/components/analytics/VisitorTracker";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { CheckCircleIcon } from "@/components/ui/Icons";

interface MetricConfig {
  key: keyof Pick<
    VisitorStatsPayload,
    "today" | "yesterday" | "last7Days" | "lastMonth" | "thisYear" | "total"
  >;
  label: string;
  emphasis?: boolean;
}

const METRICS: readonly MetricConfig[] = [
  { key: "today", label: "วันนี้" },
  { key: "yesterday", label: "เมื่อวาน" },
  { key: "last7Days", label: "7 วันล่าสุด" },
  { key: "lastMonth", label: "เดือนที่แล้ว" },
  { key: "thisYear", label: "ปีนี้" },
  {
    key: "total",
    label: "ผู้เข้าชมทั้งหมด",
    emphasis: true,
  },
] as const;

export function VisitorStatsSection() {
  const [stats, setStats] = useState<VisitorStatsPayload | null>(null);
  const [justCounted, setJustCounted] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("/api/stats", { cache: "no-store" })
      .then((res) =>
        res.ok ? (res.json() as Promise<VisitorStatsPayload>) : null
      )
      .then((data) => {
        if (active && data) {
          setStats(data);
        }
      })
      .catch(() => {
        // คงสถานะเดิมไว้หากไม่สามารถติดต่อ API ได้
      });

    const handleStatsUpdated = (event: Event) => {
      const customEvent = event as CustomEvent<VisitorStatsPayload>;
      if (customEvent.detail) {
        setStats(customEvent.detail);
        if (customEvent.detail.counted) {
          setJustCounted(true);
        }
      }
    };

    window.addEventListener(STATS_UPDATED_EVENT, handleStatsUpdated);
    return () => {
      active = false;
      window.removeEventListener(STATS_UPDATED_EVENT, handleStatsUpdated);
    };
  }, []);

  return (
    <div
      aria-labelledby="footer-visitor-stats-heading"
      className="border-t border-slate-300/70 pt-5 dark:border-dark-border"
    >
      {/* ส่วนหัวสถิติการเข้าชมใน Footer */}
      <h2
        id="footer-visitor-stats-heading"
        className="text-sm font-semibold tracking-tight text-navy-900 sm:text-[15px] dark:text-slate-100"
      >
        สถิติการเข้าชมเว็บไซต์
      </h2>

      {/* ตัวเลขสถิติ 6 ช่วงเวลาแบบมินิมอลไร้การ์ด (2x3 บนมือถือ, 3x2 บนแท็บเล็ตและจอใหญ่) */}
      <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
        {METRICS.map((metric) => {
          const value = stats ? stats[metric.key] : null;
          return (
            <div key={metric.key}>
              <dt
                className={`text-xs sm:text-[13px] ${
                  metric.emphasis
                    ? "font-semibold text-medical-600 dark:text-medical-300"
                    : "font-normal text-slate-500 dark:text-slate-400"
                }`}
              >
                {metric.label}
              </dt>
              <dd
                className={`mt-0.5 text-lg font-semibold tracking-tight sm:text-xl ${
                  metric.emphasis
                    ? "text-medical-600 dark:text-medical-300"
                    : "text-navy-900 dark:text-slate-100"
                }`}
              >
                {value !== null ? (
                  <AnimatedNumber value={value} />
                ) : (
                  <span
                    aria-label="กำลังโหลดข้อมูลสถิติ"
                    className="inline-block h-5 w-12 animate-pulse bg-slate-300/60 align-middle dark:bg-white/10"
                  />
                )}
              </dd>
            </div>
          );
        })}
      </dl>

      {justCounted && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-medical-600 dark:text-medical-300">
          <CheckCircleIcon className="h-3.5 w-3.5 shrink-0" />
          <span>บันทึกการเข้าชมครั้งแรกแล้ว</span>
        </p>
      )}
    </div>
  );
}
