"use client";

import { useEffect, useRef, useState } from "react";

const THAI_NUMBER = new Intl.NumberFormat("th-TH");

interface AnimatedNumberProps {
  value: number;
  durationMs?: number;
}

/**
 * แสดงตัวเลขแบบค่อยๆ วิ่งนับขึ้นอย่างนุ่มนวล (Ease-out cubic)
 * เมื่อมองเห็นบนหน้าจอ และรองรับการปรับเพิ่มยอด (+1) แบบลื่นไหล
 */
export function AnimatedNumber({
  value,
  durationMs = 700,
}: AnimatedNumberProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const previousValueRef = useRef<number>(0);
  const [inView, setInView] = useState(false);
  const [displayValue, setDisplayValue] = useState<number>(0);

  // เริ่มนับเมื่อส่วนสถิติเลื่อนเข้ามาในกรอบหน้าจอ
  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || durationMs <= 0) {
      previousValueRef.current = value;
      const frame = window.requestAnimationFrame(() => setDisplayValue(value));
      return () => window.cancelAnimationFrame(frame);
    }

    const startValue = previousValueRef.current;
    const diff = value - startValue;
    if (diff === 0) {
      const frame = window.requestAnimationFrame(() => setDisplayValue(value));
      return () => window.cancelAnimationFrame(frame);
    }

    // ถ้าเพิ่มแค่ +1 (เช่น กดยอมรับคุกกี้) ให้ปรับเร็วขึ้นอย่างเป็นธรรมชาติ
    const effectiveDuration = Math.abs(diff) <= 3 ? 280 : durationMs;
    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / effectiveDuration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startValue + diff * eased);
      setDisplayValue(next);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        previousValueRef.current = value;
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [value, inView, durationMs]);

  return <span ref={spanRef}>{THAI_NUMBER.format(displayValue)}</span>;
}
