import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { SITE_CONFIG } from "@/data/site";
import { CONSENT_COOKIE_NAME } from "@/lib/cookie-consent";
import {
  checkVisitRateLimit,
  incrementFirstVisitStats,
  readVisitorStats,
} from "@/lib/visitor-stats";

const FIRST_VISIT_COOKIE_NAME = "ubch_it_visited";
const FIRST_VISIT_COOKIE_MAX_AGE = 10 * 365 * 24 * 60 * 60; // 10 ปี (นับเฉพาะการเข้าชมเว็บไซต์ครั้งแรก)
const REQUIRED_STATS_HEADER = "ubch-it-stats";
const MAX_POST_BODY_BYTES = 256;

function getAllowedOrigins(request: NextRequest): Set<string> {
  const allowed = new Set<string>();

  try {
    allowed.add(new URL(request.url).origin);
  } catch {
    // ละเว้นกรณีไม่สามารถแยก origin จาก request.url
  }

  try {
    allowed.add(new URL(SITE_CONFIG.baseUrl).origin);
  } catch {
    // ละเว้นกรณี baseUrl ไม่สมบูรณ์
  }

  const forwardedHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (forwardedHost) {
    const cleanHost = forwardedHost.split(",")[0]?.trim();
    const forwardedProto =
      request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ??
      (cleanHost?.startsWith("localhost") || cleanHost?.startsWith("127.0.0.1")
        ? "http"
        : "https");
    if (cleanHost) {
      allowed.add(`${forwardedProto}://${cleanHost}`);
    }
  }

  return allowed;
}

function isSameOriginPost(request: NextRequest): boolean {
  // 1) ปฏิเสธทันทีหากเบราว์เซอร์ระบุว่าไม่ใช่ same-origin (เช่น cross-site / same-site / none)
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite.toLowerCase() !== "same-origin") {
    return false;
  }

  const allowedOrigins = getAllowedOrigins(request);

  // 2) บังคับต้องมี Origin และต้องตรงกับโดเมนของเว็บไซต์เท่านั้น
  const originHeader = request.headers.get("origin");
  if (!originHeader || !allowedOrigins.has(originHeader)) {
    return false;
  }

  // 3) หากมี Referer ต้องมาจากโดเมนเดียวกันด้วย
  const refererHeader = request.headers.get("referer");
  if (refererHeader) {
    try {
      const refererOrigin = new URL(refererHeader).origin;
      if (!allowedOrigins.has(refererOrigin)) {
        return false;
      }
    } catch {
      return false;
    }
  }

  return true;
}

function extractClientIp(request: NextRequest): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  return "unknown";
}

function jsonNoStore(
  body: unknown,
  init?: { status?: number; headers?: Record<string, string> }
) {
  return NextResponse.json(body, {
    status: init?.status ?? 200,
    headers: {
      "Cache-Control": "no-store",
      ...init?.headers,
    },
  });
}

/** อ่านสถิติการเข้าชมปัจจุบัน (ไม่เพิ่มยอด) */
export async function GET() {
  const stats = await readVisitorStats();
  return jsonNoStore(stats);
}

/**
 * บันทึกการเข้าชมเฉพาะครั้งแรกอย่างปลอดภัย:
 * 1) ตรวจ Origin / Referer / Sec-Fetch-Site (รับเฉพาะ same-origin)
 * 2) บังคับ Content-Type: application/json + Custom Header + JSON Body เพื่อกัน Cross-site Simple Request
 * 3) ตรวจคุกกี้ความยินยอม PDPA (ubch_it_consent=all) ฝั่งเซิร์ฟเวอร์
 * 4) ตรวจคุกกี้ HttpOnly (ubch_it_visited=1) เพื่อไม่นับซ้ำ
 * 5) ตรวจ Server-side Rate Limit (แบบแฮช IP ไม่เก็บ IP จริง)
 */
export async function POST(request: NextRequest) {
  // 1) ปฏิเสธคำขอข้ามโดเมน
  if (!isSameOriginPost(request)) {
    return jsonNoStore({ error: "Forbidden origin" }, { status: 403 });
  }

  // 2) บังคับ Preflight Header และ Content-Type JSON เพื่อกัน Cross-site Simple Request (no-cors)
  const contentType = request.headers.get("content-type") ?? "";
  const requestedWith = request.headers.get("x-requested-with");
  if (
    !contentType.toLowerCase().startsWith("application/json") ||
    requestedWith !== REQUIRED_STATS_HEADER
  ) {
    return jsonNoStore({ error: "Invalid request headers" }, { status: 400 });
  }

  // 3) ตรวจขนาดและโครงสร้าง JSON Body
  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_POST_BODY_BYTES) {
    return jsonNoStore({ error: "Payload too large" }, { status: 413 });
  }

  let parsedBody: { event?: unknown } | null = null;
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_POST_BODY_BYTES) {
      return jsonNoStore({ error: "Payload too large" }, { status: 413 });
    }
    parsedBody = JSON.parse(rawBody) as { event?: unknown };
  } catch {
    return jsonNoStore({ error: "Invalid JSON payload" }, { status: 400 });
  }

  if (parsedBody?.event !== "first_visit") {
    return jsonNoStore({ error: "Invalid event" }, { status: 400 });
  }

  // 4) ตรวจความยินยอมคุกกี้วิเคราะห์ (PDPA) ฝั่งเซิร์ฟเวอร์
  const cookieStore = await cookies();
  if (cookieStore.get(CONSENT_COOKIE_NAME)?.value !== "all") {
    return jsonNoStore(
      { error: "Analytics consent required" },
      { status: 403 }
    );
  }

  // 5) ตรวจว่าเคยนับการเข้าชมครั้งแรกไปแล้วหรือไม่
  const alreadyVisited =
    cookieStore.get(FIRST_VISIT_COOKIE_NAME)?.value === "1";

  if (alreadyVisited) {
    const stats = await readVisitorStats();
    return jsonNoStore(stats);
  }

  // 6) ตรวจ Rate Limit ฝั่งเซิร์ฟเวอร์ก่อนเขียนลง Upstash Redis
  const rateLimit = await checkVisitRateLimit(extractClientIp(request));
  if (!rateLimit.allowed) {
    return jsonNoStore(
      { error: "Too many requests" },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds ?? 600),
        },
      }
    );
  }

  const stats = await incrementFirstVisitStats();
  const response = jsonNoStore(stats);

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
