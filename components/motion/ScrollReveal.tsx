"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  /** หน่วงเวลาก่อนแสดงผล (ms) สำหรับทำ Staggered Grid */
  delayMs?: number;
  className?: string;
}

type RevealPhase = "hidden" | "entering" | "settled";

/**
 * แอนิเมชันค่อยๆ เฟดและเลื่อนขึ้นอย่างนุ่มนวลเมื่อเลื่อนหน้าจอมาถึง
 * เมื่อแสดงผลเสร็จ (settled) จะปลดค่า transform/translate ออกทั้งหมด
 * เพื่อไม่ให้สร้าง CSS containing block ที่รบกวน element แบบ fixed/sticky ด้านใน
 */
export function ScrollReveal({
  children,
  delayMs = 0,
  className = "",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<RevealPhase>("hidden");

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReducedMotion ||
      typeof IntersectionObserver === "undefined"
    ) {
      const frame = window.requestAnimationFrame(() => setPhase("settled"));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase("entering");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // หลังแอนิเมชันจบ ปลด transform ออกให้เรียบร้อยเพื่อไม่รบกวน fixed modal
  useEffect(() => {
    if (phase !== "entering") return;
    const timer = window.setTimeout(() => {
      setPhase("settled");
    }, 650 + delayMs);
    return () => window.clearTimeout(timer);
  }, [phase, delayMs]);

  const phaseClasses =
    phase === "settled"
      ? "opacity-100"
      : phase === "entering"
        ? "translate-y-0 opacity-100 transition-[opacity,transform] duration-600 ease-out"
        : "translate-y-4 opacity-0 transition-[opacity,transform] duration-600 ease-out";

  return (
    <div
      ref={containerRef}
      style={
        phase !== "settled" && delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${phaseClasses} ${className}`}
    >
      {children}
    </div>
  );
}
