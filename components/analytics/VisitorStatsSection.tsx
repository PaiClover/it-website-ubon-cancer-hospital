"use client";

import { useEffect, useState } from "react";
import type { VisitorStatsPayload } from "@/lib/visitor-stats";
import { STATS_UPDATED_EVENT } from "@/components/analytics/VisitorTracker";
import { CookieSettingsButton } from "@/components/privacy/CookieSettingsButton";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ChartBarIcon, CheckCircleIcon } from "@/components/ui/Icons";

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
      className="mx-auto w-full max-w-7xl scroll-mt-36 px-4 pb-12 pt-12 sm:px-6 lg:scroll-mt-24 lg:px-8 lg:pt-14"
    >
      <ScrollReveal>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-dark-border dark:bg-dark-surface">
        {/* ส่วนหัวบอร์ดสถิติ */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 font-mono text-xs font-semibold text-navy-900 dark:bg-dark-elevated dark:text-medical-300">
              <ChartBarIcon className="h-3.5 w-3.5 text-medical-600 dark:text-medical-400" />
              <span>VISITOR ANALYTICS</span>
            </div>
            <h2
              id="visitor-stats-heading"
              className="mt-2.5 text-xl font-bold tracking-tight text-navy-900 sm:text-2xl dark:text-slate-100"
            >
              สถิติการเข้าชมเว็บไซต์
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              สรุปจำนวนผู้เข้าชมตามเขตเวลาประเทศไทย (Asia/Bangkok) โดยนับเฉพาะการเข้ามาเยี่ยมชมเว็บไซต์ครั้งแรก
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {stats?.mode === "upstash" ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:ring-emerald-400/35">
                <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Upstash Redis · ข้อมูลจริง
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600 ring-1 ring-slate-200 dark:bg-dark-elevated dark:text-slate-300 dark:ring-dark-border">
                <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-medical-500" />
                โหมดจำลองในเครื่อง · พร้อมเชื่อม Upstash Redis
              </span>
            )}
          </div>
        </div>

        {/* การ์ดตัวเลขสถิติ 5 ช่วงเวลา */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {METRICS.map((metric) => {
            const value = stats ? stats[metric.key] : null;
            return (
              <div
                key={metric.key}
                className={`rounded-xl p-4 transition-colors ${
                  metric.emphasis
                    ? "col-span-2 bg-navy-900 text-white sm:col-span-1 dark:border dark:border-medical-500/35 dark:bg-medical-600/20"
                    : "border border-slate-200/80 bg-canvas text-navy-900 dark:border-dark-border dark:bg-dark-elevated/80 dark:text-slate-100"
                }`}
              >
                <p
                  className={`text-xs font-semibold ${
                    metric.emphasis
                      ? "text-medical-200 dark:text-medical-300"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {metric.label}
                </p>
                <p
                  className={`mt-2 font-mono text-2xl font-bold tabular-nums sm:text-3xl ${
                    metric.emphasis
                      ? "text-white"
                      : "text-navy-900 dark:text-white"
                  }`}
                >
                  {value !== null ? (
                    <AnimatedNumber value={value} />
                  ) : (
                    <span
                      aria-label="กำลังโหลดข้อมูลสถิติ"
                      className={`inline-block h-7 w-20 animate-pulse rounded-md align-middle ${
                        metric.emphasis
                          ? "bg-white/15"
                          : "bg-slate-200 dark:bg-dark-surface"
                      }`}
                    />
                  )}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {metric.sublabel}
                </p>
              </div>
            );
          })}
        </div>

        {/* แถบหมายเหตุด้านความเป็นส่วนตัวและการนับเฉพาะครั้งแรก */}
        <div className="mt-5 flex flex-col items-start justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-dark-border dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            {justCounted && (
              <CheckCircleIcon className="h-4 w-4 shrink-0 text-medical-600 dark:text-medical-400" />
            )}
            <span>
              {justCounted
                ? "บันทึกการเข้าชมครั้งแรกของท่านเรียบร้อยแล้ว (การเปลี่ยนหน้าหรือรีเฟรชจะไม่นับซ้ำ)"
                : "ระบบนับยอดเฉพาะการเข้าชมครั้งแรกเมื่อได้รับความยินยอมคุกกี้สถิติ (PDPA)"}
            </span>
          </div>
          <CookieSettingsButton variant="inline" />
        </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
