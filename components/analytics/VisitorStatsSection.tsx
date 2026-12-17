"use client";

import { useEffect, useState } from "react";
import type { VisitorStatsPayload } from "@/lib/visitor-stats";
import { STATS_UPDATED_EVENT } from "@/components/analytics/VisitorTracker";
import { CookieSettingsButton } from "@/components/privacy/CookieSettingsButton";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { CheckCircleIcon } from "@/components/ui/Icons";

interface MetricConfig {
  key: keyof Pick<
    VisitorStatsPayload,
    "today" | "yesterday" | "thisWeek" | "thisYear" | "total"
  >;
  label: string;
  sublabel: string;
  emphasis?: boolean;
}

const METRICS: readonly MetricConfig[] = [
  { key: "today", label: "วันนี้", sublabel: "Today" },
  { key: "yesterday", label: "เมื่อวาน", sublabel: "Yesterday" },
  { key: "thisWeek", label: "สัปดาห์นี้", sublabel: "This Week" },
  { key: "thisYear", label: "ปีนี้", sublabel: "This Year" },
  {
    key: "total",
    label: "ผู้เข้าชมทั้งหมด",
    sublabel: "All-Time Visits",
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
    <section
      id="home-stats"
      aria-labelledby="visitor-stats-heading"
      className="mx-auto w-full max-w-7xl scroll-mt-36 border-t border-slate-200 px-4 py-16 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:py-24 dark:border-dark-border"
    >
      <ScrollReveal>
        {/* ส่วนหัวสถิติ */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-medical-600 dark:text-medical-400">
              06 — Visitor Analytics
            </p>
            <h2
              id="visitor-stats-heading"
              className="mt-2.5 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl dark:text-slate-100"
            >
              สถิติการเข้าชมเว็บไซต์
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-300">
              จำนวนผู้เข้าชมเว็บไซต์ (นับเฉพาะการเข้าชมครั้งแรก)
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
            <span
              className={`animate-pulse-soft h-1.5 w-1.5 rounded-full ${
                stats?.mode === "upstash"
                  ? "bg-emerald-600 dark:bg-emerald-400"
                  : "bg-medical-500"
              }`}
            />
            <span>{stats?.mode === "upstash" ? "ข้อมูลจริง" : "โหมดทดสอบ"}</span>
          </div>
        </div>

        {/* ตัวเลขสถิติ 5 ช่วงเวลาจัดวางแบบตารางตัวอักษรนิตยสาร (ไร้การ์ดและกล่อง) */}
        <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-y border-slate-200 py-10 sm:grid-cols-3 lg:grid-cols-5 dark:border-dark-border">
          {METRICS.map((metric) => {
            const value = stats ? stats[metric.key] : null;
            return (
              <div
                key={metric.key}
                className={metric.emphasis ? "col-span-2 sm:col-span-1" : ""}
              >
                <dt
                  className={`text-xs font-semibold tracking-wide ${
                    metric.emphasis
                      ? "text-medical-600 dark:text-medical-300"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {metric.label}
                </dt>
                <dd
                  className={`mt-3 font-mono text-3xl font-bold tabular-nums tracking-tight sm:text-4xl ${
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
                      className="inline-block h-8 w-20 animate-pulse bg-slate-200 align-middle dark:bg-dark-elevated"
                    />
                  )}
                </dd>
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  {metric.sublabel}
                </p>
              </div>
            );
          })}
        </dl>

        {/* แถบหมายเหตุด้านความเป็นส่วนตัว */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center dark:text-slate-400">
          <div className="flex items-center gap-2">
            {justCounted && (
              <CheckCircleIcon className="h-4 w-4 shrink-0 text-medical-600 dark:text-medical-400" />
            )}
            <span>
              {justCounted
                ? "บันทึกการเข้าชมครั้งแรกแล้ว (รีเฟรชจะไม่นับซ้ำ)"
                : "นับเฉพาะการเข้าชมครั้งแรกตามความยินยอมคุกกี้ (PDPA)"}
            </span>
          </div>
          <CookieSettingsButton variant="inline" />
        </div>
      </ScrollReveal>
    </section>
  );
}
