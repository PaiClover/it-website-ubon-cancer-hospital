/**
 * ระบบจัดเก็บและอ่านสถิติการเข้าชมเว็บไซต์ (Requirement ข้อ 4)
 * - ไม่ใช้ฐานข้อมูลแบบดั้งเดิม (SQL/NoSQL)
 * - รองรับ Upstash Redis REST API (Free Tier บน Vercel Marketplace) เมื่อตั้งค่า Env Vars
 * - มีโหมดจำลองในหน่วยความจำ (Demo Store) อัตโนมัติสำหรับพัฒนาในเครื่องโดยไม่ต้องตั้งค่าเพิ่มเติม
 * - คำนวณช่วงเวลา วันนี้ / เมื่อวาน / สัปดาห์นี้ / ปีนี้ ตามเวลาประเทศไทย (Asia/Bangkok)
 */

export interface VisitorStatsPayload {
  today: number;
  yesterday: number;
  thisWeek: number;
  thisYear: number;
  total: number;
  counted: boolean;
  mode: "upstash" | "demo";
  asOfDate: string;
}

interface BangkokBuckets {
  todayKey: string;
  yesterdayKey: string;
  weekKey: string;
  yearKey: string;
}

const KEY_PREFIX = "ubch:it:stats";

function pad2(num: number): string {
  return String(num).padStart(2, "0");
}

/** คำนวณวัน-สัปดาห์-ปี ตามเขตเวลาประเทศไทย (Asia/Bangkok, UTC+7) */
export function getBangkokDateBuckets(now: Date = new Date()): BangkokBuckets {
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

  const todayUtc = new Date(Date.UTC(year, month - 1, day));
  const yesterdayUtc = new Date(Date.UTC(year, month - 1, day - 1));

  const todayKey = `${year}-${pad2(month)}-${pad2(day)}`;
  const yesterdayKey = `${yesterdayUtc.getUTCFullYear()}-${pad2(
    yesterdayUtc.getUTCMonth() + 1
  )}-${pad2(yesterdayUtc.getUTCDate())}`;

  // คำนวณ ISO Week (วันจันทร์–วันอาทิตย์) จากวันที่ในเขตเวลาไทย
  const isoDate = new Date(todayUtc.getTime());
  const dayOfWeek = isoDate.getUTCDay() || 7; // จันทร์=1 ... อาทิตย์=7
  isoDate.setUTCDate(isoDate.getUTCDate() + 4 - dayOfWeek);
  const isoYear = isoDate.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const isoWeek = Math.ceil(
    ((isoDate.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7
  );

  return {
    todayKey,
    yesterdayKey,
    weekKey: `${isoYear}-W${pad2(isoWeek)}`,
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
  initializedForDate?: string;
}

const globalForDemoStats = globalThis as typeof globalThis & {
  __ubchItDemoStats?: DemoStatsStore;
};

function getDemoStore(buckets: BangkokBuckets): DemoStatsStore {
  if (!globalForDemoStats.__ubchItDemoStats) {
    globalForDemoStats.__ubchItDemoStats = { counters: {} };
  }

  const store = globalForDemoStats.__ubchItDemoStats;

  if (store.initializedForDate !== buckets.todayKey) {
    store.counters[`day:${buckets.todayKey}`] ??= 24;
    store.counters[`day:${buckets.yesterdayKey}`] ??= 138;
    store.counters[`week:${buckets.weekKey}`] ??= 642;
    store.counters[`year:${buckets.yearKey}`] ??= 14820;
    store.counters["total"] ??= 32540;
    store.initializedForDate = buckets.todayKey;
  }

  return store;
}

/** อ่านสถิติการเข้าชมปัจจุบันโดยไม่เพิ่มยอด */
export async function readVisitorStats(): Promise<VisitorStatsPayload> {
  const buckets = getBangkokDateBuckets();
  const upstash = getUpstashConfig();

  if (upstash) {
    try {
      const results = await runUpstashPipeline(upstash, [
        ["GET", `${KEY_PREFIX}:day:${buckets.todayKey}`],
        ["GET", `${KEY_PREFIX}:day:${buckets.yesterdayKey}`],
        ["GET", `${KEY_PREFIX}:week:${buckets.weekKey}`],
        ["GET", `${KEY_PREFIX}:year:${buckets.yearKey}`],
        ["GET", `${KEY_PREFIX}:total`],
      ]);

      return {
        today: toSafeInt(results[0]?.result),
        yesterday: toSafeInt(results[1]?.result),
        thisWeek: toSafeInt(results[2]?.result),
        thisYear: toSafeInt(results[3]?.result),
        total: toSafeInt(results[4]?.result),
        counted: false,
        mode: "upstash",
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
    thisWeek: demo.counters[`week:${buckets.weekKey}`] ?? 0,
    thisYear: demo.counters[`year:${buckets.yearKey}`] ?? 0,
    total: demo.counters["total"] ?? 0,
    counted: false,
    mode: "demo",
    asOfDate: buckets.todayKey,
  };
}

/** เพิ่มยอดการเข้าชม +1 สำหรับผู้เข้าชมครั้งแรก และคืนค่าสถิติล่าสุด */
export async function incrementFirstVisitStats(): Promise<VisitorStatsPayload> {
  const buckets = getBangkokDateBuckets();
  const upstash = getUpstashConfig();

  const dayKey = `${KEY_PREFIX}:day:${buckets.todayKey}`;
  const yesterdayKey = `${KEY_PREFIX}:day:${buckets.yesterdayKey}`;
  const weekKey = `${KEY_PREFIX}:week:${buckets.weekKey}`;
  const yearKey = `${KEY_PREFIX}:year:${buckets.yearKey}`;
  const totalKey = `${KEY_PREFIX}:total`;

  if (upstash) {
    try {
      const results = await runUpstashPipeline(upstash, [
        ["INCR", dayKey],
        ["EXPIRE", dayKey, 45 * 24 * 60 * 60],
        ["GET", yesterdayKey],
        ["INCR", weekKey],
        ["EXPIRE", weekKey, 60 * 24 * 60 * 60],
        ["INCR", yearKey],
        ["INCR", totalKey],
      ]);

      return {
        today: toSafeInt(results[0]?.result),
        yesterday: toSafeInt(results[2]?.result),
        thisWeek: toSafeInt(results[3]?.result),
        thisYear: toSafeInt(results[5]?.result),
        total: toSafeInt(results[6]?.result),
        counted: true,
        mode: "upstash",
        asOfDate: buckets.todayKey,
      };
    } catch {
      // Fallback safely if Upstash is temporarily unavailable
    }
  }

  const demo = getDemoStore(buckets);
  demo.counters[`day:${buckets.todayKey}`] =
    (demo.counters[`day:${buckets.todayKey}`] ?? 0) + 1;
  demo.counters[`week:${buckets.weekKey}`] =
    (demo.counters[`week:${buckets.weekKey}`] ?? 0) + 1;
  demo.counters[`year:${buckets.yearKey}`] =
    (demo.counters[`year:${buckets.yearKey}`] ?? 0) + 1;
  demo.counters["total"] = (demo.counters["total"] ?? 0) + 1;

  return {
    today: demo.counters[`day:${buckets.todayKey}`],
    yesterday: demo.counters[`day:${buckets.yesterdayKey}`] ?? 0,
    thisWeek: demo.counters[`week:${buckets.weekKey}`],
    thisYear: demo.counters[`year:${buckets.yearKey}`],
    total: demo.counters["total"],
    counted: true,
    mode: "demo",
    asOfDate: buckets.todayKey,
  };
}
