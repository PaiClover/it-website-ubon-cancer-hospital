import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  incrementFirstVisitStats,
  readVisitorStats,
} from "@/lib/visitor-stats";

const FIRST_VISIT_COOKIE_NAME = "ubch_it_visited";
const FIRST_VISIT_COOKIE_MAX_AGE = 10 * 365 * 24 * 60 * 60; // 10 ปี (นับเฉพาะการเข้าชมเว็บไซต์ครั้งแรก)

/** อ่านสถิติการเข้าชมปัจจุบัน (ไม่เพิ่มยอด) */
export async function GET() {
  const stats = await readVisitorStats();
  return NextResponse.json(stats, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

/** บันทึกการเข้าชมเฉพาะครั้งแรก (ตรวจซ้ำด้วย HttpOnly Cookie ฝั่งเซิร์ฟเวอร์) */
export async function POST() {
  const cookieStore = await cookies();
  const alreadyVisited = cookieStore.get(FIRST_VISIT_COOKIE_NAME)?.value === "1";

  if (alreadyVisited) {
    const stats = await readVisitorStats();
    return NextResponse.json(stats, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }

  const stats = await incrementFirstVisitStats();
  const response = NextResponse.json(stats, {
    headers: {
      "Cache-Control": "no-store",
    },
  });

  response.cookies.set({
    name: FIRST_VISIT_COOKIE_NAME,
    value: "1",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: FIRST_VISIT_COOKIE_MAX_AGE,
  });

  return response;
}
