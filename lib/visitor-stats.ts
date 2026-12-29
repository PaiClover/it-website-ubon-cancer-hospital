import { createHash } from "node:crypto";

/**
 * ระบบจัดเก็บและอ่านสถิติการเข้าชมเว็บไซต์ (Requirement ข้อ 4)
 * - ไม่ใช้ฐานข้อมูลแบบดั้งเดิม (SQL/NoSQL)
 * - รองรับ Upstash Redis REST API (Free Tier บน Vercel Marketplace) เมื่อตั้งค่า Env Vars
 * - มีโหมดจำลองในหน่วยความจำ (Demo Store) อัตโนมัติสำหรับพัฒนาในเครื่องโดยไม่ต้องตั้งค่าเพิ่มเติม
 * - คำนวณช่วงเวลา วันนี้ / เมื่อวาน / 7 วันล่าสุด / เดือนที่แล้ว / ปีนี้ ตามเวลาประเทศไทย (Asia/Bangkok)
 * - มีระบบ Rate Limiting แบบแฮช IP (SHA-256 ไม่เก็บ IP จริงตามหลัก PDPA) เพื่อป้องกันการยิงสคริปต์ปั่นยอด
 */

export interface VisitorStatsPayload {
  today: number;
  yesterday: number;
  last7Days: number;
  lastMonth: number;
  thisYear: number;
  total: number;
  counted: boolean;
  asOfDate: string;
}

interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds?: number;
}

interface BangkokBuckets {
  todayKey: string;
  yesterdayKey: string;
  last7DayKeys: readonly string[];
  thisMonthKey: string;
  lastMonthKey: string;
  yearKey: string;
}

const KEY_PREFIX = "ubch:it:stats";
const DEMO_SCHEMA_VERSION = 2;
const DEMO_LAST_7_DAY_DEFAULTS = [24, 138, 112, 96, 104, 89, 79] as const;

// จำกัดอัตราการบันทึกการเข้าชมครั้งแรกต่อ IP (ออกแบบให้รองรับเครือข่าย NAT ของโรงพยาบาล แต่กันการยิงสคริปต์รัว)
const RATE_LIMIT_10M_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_10M_MAX = 5;
const RATE_LIMIT_24H_MAX = 30;

function pad2(num: number): string {
  return String(num).padStart(2, "0");
}

function formatUtcDateKey(date: Date): string {
  return `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(
    date.getUTCDate()
  )}`;
}

/** คำนวณวัน-7 วันล่าสุด-เดือน-ปี ตามเขตเวลาประเทศไทย (Asia/Bangkok, UTC+7) */
function getBangkokDateBuckets(now: Date = new Date()): BangkokBuckets {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const parts = formatter.formatToParts(now);
  const year = Number(parts.find((p) => p.type === "year")?.value ?? "2026");
  const month = Number(parts.find((p) => p.type === "month")?.value ?? "1");
  const day = Number(parts.find((p) => p.type === "day")?.value ?? "1");

  // 7 วันล่าสุด (รวมวันนี้และย้อนหลังอีก 6 วัน)
  const last7DayKeys = Array.from({ length: 7 }, (_, offset) =>
    formatUtcDateKey(new Date(Date.UTC(year, month - 1, day - offset)))
  );

  const thisMonthKey = `${year}-${pad2(month)}`;
  const lastMonthUtc = new Date(Date.UTC(year, month - 2, 1));
  const lastMonthKey = `${lastMonthUtc.getUTCFullYear()}-${pad2(
    lastMonthUtc.getUTCMonth() + 1
  )}`;

  return {
    todayKey: last7DayKeys[0],
    yesterdayKey: last7DayKeys[1],
    last7DayKeys,
    thisMonthKey,
    lastMonthKey,
    yearKey: String(year),
  };
}

function getUpstashConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL ?? "";
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN ?? "";

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

async function runUpstashPipeline(
  config: { url: string; token: string },
  commands: (string | number)[][]
): Promise<Array<{ result?: number | string | null; error?: string }>> {
  const response = await fetch(`${config.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commands),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Upstash pipeline error: ${response.status}`);
  }

  return (await response.json()) as Array<{
    result?: number | string | null;
    error?: string;
  }>;
}

function toSafeInt(value: number | string | null | undefined): number {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : 0;
}

// โหมดจำลองในหน่วยความจำเมื่อยังไม่ได้ตั้งค่า Upstash Redis (สำหรับทดสอบในเครื่องพัฒนา)
interface DemoStatsStore {
  counters: Record<string, number>;
  rateLimits: Map<string, { count: number; expiresAt: number }>;
  initializedForDate?: string;
  schemaVersion?: number;
}

const globalForDemoStats = globalThis as typeof globalThis & {
  __ubchItDemoStats?: DemoStatsStore;
};

function getDemoStore(buckets: BangkokBuckets): DemoStatsStore {
  if (!globalForDemoStats.__ubchItDemoStats) {
    globalForDemoStats.__ubchItDemoStats = {
      counters: {},
      rateLimits: new Map(),
    };
  }

  const store = globalForDemoStats.__ubchItDemoStats;
  if (!store.rateLimits) {
    store.rateLimits = new Map();
  }

  if (
    store.initializedForDate !== buckets.todayKey ||
    store.schemaVersion !== DEMO_SCHEMA_VERSION
  ) {
    buckets.last7DayKeys.forEach((key, idx) => {
      store.counters[`day:${key}`] ??= DEMO_LAST_7_DAY_DEFAULTS[idx] ?? 0;
    });
    store.counters[`month:${buckets.thisMonthKey}`] ??= 1560;
    store.counters[`month:${buckets.lastMonthKey}`] ??= 2840;
    store.counters[`year:${buckets.yearKey}`] ??= 14820;
    store.counters["total"] ??= 32540;
    store.initializedForDate = buckets.todayKey;
    store.schemaVersion = DEMO_SCHEMA_VERSION;
  }

  return store;
}

function hashClientIp(clientIp: string, todayKey: string): string {
  const salt =
    process.env.UPSTASH_REDIS_REST_TOKEN ??
    process.env.KV_REST_API_TOKEN ??
    "ubch-it-stats-salt";
  return createHash("sha256")
    .update(`${salt}:${todayKey}:${clientIp}`)
    .digest("hex")
    .slice(0, 24);
}

/** ตรวจสอบและนับโควตา Rate Limit ฝั่งเซิร์ฟเวอร์ (ไม่เก็บ IP จริง ใช้เฉพาะค่าแฮช) */
export async function checkVisitRateLimit(
  clientIp: string
): Promise<RateLimitDecision> {
  const now = Date.now();
  const buckets = getBangkokDateBuckets(new Date(now));
  const ipHash = hashClientIp(clientIp, buckets.todayKey);
  const slot10m = Math.floor(now / RATE_LIMIT_10M_WINDOW_MS);
  const rl10mKey = `${KEY_PREFIX}:rl:10m:${ipHash}:${slot10m}`;
  const rl24hKey = `${KEY_PREFIX}:rl:24h:${buckets.todayKey}:${ipHash}`;

  const upstash = getUpstashConfig();
  if (upstash) {
    try {
      const results = await runUpstashPipeline(upstash, [
        ["INCR", rl10mKey],
        ["EXPIRE", rl10mKey, 660],
        ["INCR", rl24hKey],
        ["EXPIRE", rl24hKey, 90000],
      ]);

      const count10m = toSafeInt(results[0]?.result);
      const count24h = toSafeInt(results[2]?.result);

      if (count10m > RATE_LIMIT_10M_MAX || count24h > RATE_LIMIT_24H_MAX) {
        return { allowed: false, retryAfterSeconds: 600 };
      }
      return { allowed: true };
    } catch {
      // หาก Upstash ขัดข้องชั่วคราว ให้ถอยกลับไปตรวจ Rate Limit ในหน่วยความจำแทน
    }
  }

  const demo = getDemoStore(buckets);
  for (const [key, entry] of demo.rateLimits.entries()) {
    if (entry.expiresAt <= now) {
      demo.rateLimits.delete(key);
    }
  }

  const entry10m = demo.rateLimits.get(rl10mKey) ?? {
    count: 0,
    expiresAt: now + RATE_LIMIT_10M_WINDOW_MS,
  };
  entry10m.count += 1;
  demo.rateLimits.set(rl10mKey, entry10m);

  const entry24h = demo.rateLimits.get(rl24hKey) ?? {
    count: 0,
    expiresAt: now + 24 * 60 * 60 * 1000,
  };
  entry24h.count += 1;
  demo.rateLimits.set(rl24hKey, entry24h);

  if (
    entry10m.count > RATE_LIMIT_10M_MAX ||
    entry24h.count > RATE_LIMIT_24H_MAX
  ) {
    return { allowed: false, retryAfterSeconds: 600 };
  }

  return { allowed: true };
}

function sumDemoLast7Days(
  store: DemoStatsStore,
  buckets: BangkokBuckets
): number {
  return buckets.last7DayKeys.reduce(
    (sum, key) => sum + (store.counters[`day:${key}`] ?? 0),
    0
  );
}

/** อ่านสถิติการเข้าชมปัจจุบันโดยไม่เพิ่มยอด */
export async function readVisitorStats(): Promise<VisitorStatsPayload> {
  const buckets = getBangkokDateBuckets();
  const upstash = getUpstashConfig();

  if (upstash) {
    try {
      const dayCommands = buckets.last7DayKeys.map((key) => [
        "GET",
        `${KEY_PREFIX}:day:${key}`,
      ]);
      const results = await runUpstashPipeline(upstash, [
        ...dayCommands,
        ["GET", `${KEY_PREFIX}:month:${buckets.lastMonthKey}`],
        ["GET", `${KEY_PREFIX}:year:${buckets.yearKey}`],
        ["GET", `${KEY_PREFIX}:total`],
      ]);

      const last7DayCounts = buckets.last7DayKeys.map((_, idx) =>
        toSafeInt(results[idx]?.result)
      );
      const last7Days = last7DayCounts.reduce((sum, count) => sum + count, 0);

      return {
        today: last7DayCounts[0],
        yesterday: last7DayCounts[1],
        last7Days,
        lastMonth: toSafeInt(results[7]?.result),
        thisYear: toSafeInt(results[8]?.result),
        total: toSafeInt(results[9]?.result),
        counted: false,
        asOfDate: buckets.todayKey,
      };
    } catch {
      // หากเชื่อมต่อ Upstash ไม่สำเร็จ ให้ถอยกลับไปแสดงโหมดสำรองอย่างปลอดภัยไม่ให้หน้าเว็บล่ม
    }
  }

  const demo = getDemoStore(buckets);
  return {
    today: demo.counters[`day:${buckets.todayKey}`] ?? 0,
    yesterday: demo.counters[`day:${buckets.yesterdayKey}`] ?? 0,
    last7Days: sumDemoLast7Days(demo, buckets),
    lastMonth: demo.counters[`month:${buckets.lastMonthKey}`] ?? 0,
    thisYear: demo.counters[`year:${buckets.yearKey}`] ?? 0,
    total: demo.counters["total"] ?? 0,
    counted: false,
    asOfDate: buckets.todayKey,
  };
}

/** เพิ่มยอดการเข้าชม +1 สำหรับผู้เข้าชมครั้งแรก และคืนค่าสถิติล่าสุด */
export async function incrementFirstVisitStats(): Promise<VisitorStatsPayload> {
  const buckets = getBangkokDateBuckets();
  const upstash = getUpstashConfig();

  const dayKey = `${KEY_PREFIX}:day:${buckets.todayKey}`;
  const prev6DayKeys = buckets.last7DayKeys
    .slice(1)
    .map((key) => `${KEY_PREFIX}:day:${key}`);
  const thisMonthKey = `${KEY_PREFIX}:month:${buckets.thisMonthKey}`;
  const lastMonthKey = `${KEY_PREFIX}:month:${buckets.lastMonthKey}`;
  const yearKey = `${KEY_PREFIX}:year:${buckets.yearKey}`;
  const totalKey = `${KEY_PREFIX}:total`;

  if (upstash) {
    try {
      const results = await runUpstashPipeline(upstash, [
        ["INCR", dayKey],
        ["EXPIRE", dayKey, 45 * 24 * 60 * 60],
        ["INCR", thisMonthKey],
        ["EXPIRE", thisMonthKey, 95 * 24 * 60 * 60],
        ["INCR", yearKey],
        ["INCR", totalKey],
        ["GET", lastMonthKey],
        ...prev6DayKeys.map((key) => ["GET", key]),
      ]);

      const today = toSafeInt(results[0]?.result);
      const prev6Counts = prev6DayKeys.map((_, idx) =>
        toSafeInt(results[7 + idx]?.result)
      );
      const yesterday = prev6Counts[0] ?? 0;
      const last7Days =
        today + prev6Counts.reduce((sum, count) => sum + count, 0);

      return {
        today,
        yesterday,
        last7Days,
        lastMonth: toSafeInt(results[6]?.result),
        thisYear: toSafeInt(results[4]?.result),
        total: toSafeInt(results[5]?.result),
        counted: true,
        asOfDate: buckets.todayKey,
      };
    } catch {
      // Fallback safely if Upstash is temporarily unavailable
    }
  }

  const demo = getDemoStore(buckets);
  demo.counters[`day:${buckets.todayKey}`] =
    (demo.counters[`day:${buckets.todayKey}`] ?? 0) + 1;
  demo.counters[`month:${buckets.thisMonthKey}`] =
    (demo.counters[`month:${buckets.thisMonthKey}`] ?? 0) + 1;
  demo.counters[`year:${buckets.yearKey}`] =
    (demo.counters[`year:${buckets.yearKey}`] ?? 0) + 1;
  demo.counters["total"] = (demo.counters["total"] ?? 0) + 1;

  return {
    today: demo.counters[`day:${buckets.todayKey}`],
    yesterday: demo.counters[`day:${buckets.yesterdayKey}`] ?? 0,
    last7Days: sumDemoLast7Days(demo, buckets),
    lastMonth: demo.counters[`month:${buckets.lastMonthKey}`] ?? 0,
    thisYear: demo.counters[`year:${buckets.yearKey}`],
    total: demo.counters["total"],
    counted: true,
    asOfDate: buckets.todayKey,
  };
}
