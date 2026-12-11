"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * เลื่อนกลับขึ้นบนสุดของหน้าเว็บทันทีเมื่อเปลี่ยนเส้นทาง (Route)
 * ยกเว้นกรณีที่มี #hash ใน URL เพื่อให้ลิงก์กระโดดไปยังหัวข้อทำงานได้ปกติ
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const previousPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (previousPathRef.current === null) {
      previousPathRef.current = pathname;
      return;
    }

    if (previousPathRef.current !== pathname) {
      previousPathRef.current = pathname;
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }
  }, [pathname]);

  return null;
}
