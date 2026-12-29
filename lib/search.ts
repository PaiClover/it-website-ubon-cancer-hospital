import { PUBLIC_DOCUMENTS } from "@/data/documents";
import { USER_MANUALS } from "@/data/manuals";
import { PR_MEDIA_ITEMS } from "@/data/pr-media";
import { SERVICE_REQUEST_FORMS } from "@/data/service-forms";
import { extractContentSearchText } from "@/data/media";
import { NEWS_ITEMS } from "@/data/news";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";

export type SearchDocType =
  | "ข่าวสาร"
  | "ผลงาน"
  | "เอกสารเผยแพร่"
  | "แบบฟอร์มขอใช้บริการ"
  | "คู่มือการใช้งาน"
  | "สื่อประชาสัมพันธ์";

interface SearchDocument {
  id: string;
  type: SearchDocType;
  title: string;
  description: string;
  href: string;
  category: string;
  meta?: string;
  keywords: readonly string[];
  /** ข้อความเต็มรวมสำหรับใช้ค้นหา (lowercase) */
  searchableText: string;
}

interface SearchResult {
  doc: SearchDocument;
  score: number;
}

export const SEARCH_TYPES: readonly SearchDocType[] = [
  "ข่าวสาร",
  "ผลงาน",
  "เอกสารเผยแพร่",
  "แบบฟอร์มขอใช้บริการ",
  "คู่มือการใช้งาน",
  "สื่อประชาสัมพันธ์",
] as const;

export const MAX_SEARCH_QUERY_LENGTH = 120;
const MAX_SEARCH_TOKENS = 12;

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function normalizeQuery(value: string): string {
  return normalizeText(value.slice(0, MAX_SEARCH_QUERY_LENGTH));
}

/** สร้าง Static Search Index ครั้งเดียวจากไฟล์ข้อมูล TypeScript ทั้งหมดในเว็บไซต์ */
function buildSearchIndex(): readonly SearchDocument[] {
  const docs: SearchDocument[] = [];

  // 1. ข่าวสาร (data/news.ts)
  for (const item of NEWS_ITEMS) {
    const searchableText = normalizeText(
      [
        item.title,
        item.category,
        item.excerpt,
        ...item.previewHighlights,
        extractContentSearchText(item.content),
        ...(item.gallery ?? []).map((img) => img.alt),
        item.publishedAtLabel,
        item.author,
      ].join(" ")
    );

    docs.push({
      id: `news:${item.slug}`,
      type: "ข่าวสาร",
      title: item.title,
      description: item.excerpt,
      href: `/news/${item.slug}`,
      category: item.category,
      meta: item.publishedAtLabel,
      keywords: [],
      searchableText,
    });
  }

  // 2. ผลงานและนวัตกรรม (data/portfolio.ts)
  for (const project of PORTFOLIO_ITEMS) {
    const searchableText = normalizeText(
      [
        project.title,
        project.category,
        ...(project.status ? [project.status] : []),
        project.publishedAtLabel,
        project.summary,
        extractContentSearchText(project.content),
        ...(project.gallery ?? []).map((img) => img.alt),
        ...project.outcomes,
      ].join(" ")
    );

    docs.push({
      id: `portfolio:${project.slug}`,
      type: "ผลงาน",
      title: project.title,
      description: project.summary,
      href: `/portfolio/${project.slug}`,
      category: project.category,
      meta: project.status
        ? `${project.status} · ${project.publishedAtLabel}`
        : project.publishedAtLabel,
      keywords: [],
      searchableText,
    });
  }

  // 3. เอกสารเผยแพร่ (data/documents.ts)
  for (const docItem of PUBLIC_DOCUMENTS) {
    docs.push({
      id: `doc:${docItem.id}`,
      type: "เอกสารเผยแพร่",
      title: docItem.title,
      description: docItem.description,
      href: `/documents/${docItem.id}`,
      category: docItem.category,
      meta: docItem.publishedAtLabel,
      keywords: docItem.tags,
      searchableText: normalizeText(
        [
          docItem.title,
          docItem.description,
          ...(docItem.details ?? []),
          docItem.category,
          docItem.publishedAtLabel,
          "เอกสารเผยแพร่ ดาวน์โหลด คู่มือ PDF",
          ...docItem.tags,
        ].join(" ")
      ),
    });
  }

  // 4. แบบฟอร์มขอใช้บริการระบบสารสนเทศ (data/service-forms.ts)
  for (const form of SERVICE_REQUEST_FORMS) {
    docs.push({
      id: `form:${form.id}`,
      type: "แบบฟอร์มขอใช้บริการ",
      title: form.title,
      description: form.description,
      href: `/service-forms/${form.id}`,
      category: "Google Forms",
      keywords: form.tags,
      searchableText: normalizeText(
        [
          form.title,
          form.description,
          ...(form.details ?? []),
          "แบบฟอร์มขอใช้บริการระบบสารสนเทศ Google Forms ออนไลน์",
          ...form.tags,
        ].join(" ")
      ),
    });
  }

  // 5. คู่มือการใช้งาน (data/manuals.ts)
  for (const manual of USER_MANUALS) {
    docs.push({
      id: `manual:${manual.id}`,
      type: "คู่มือการใช้งาน",
      title: manual.title,
      description: manual.description,
      href: `/manuals/${manual.id}`,
      category: "เอกสาร PDF",
      meta: manual.publishedAtLabel,
      keywords: manual.tags,
      searchableText: normalizeText(
        [
          manual.title,
          manual.description,
          ...(manual.details ?? []),
          manual.category,
          "คู่มือการใช้งาน PDF ตั้งค่า ติดตั้ง",
          ...manual.tags,
        ].join(" ")
      ),
    });
  }

  // 6. สื่อประชาสัมพันธ์ (data/pr-media.ts)
  for (const media of PR_MEDIA_ITEMS) {
    docs.push({
      id: `pr:${media.id}`,
      type: "สื่อประชาสัมพันธ์",
      title: media.title,
      description: media.description,
      href: `/pr-media/${media.id}`,
      category: media.category,
      meta: media.publishedAtLabel,
      keywords: [],
      searchableText: normalizeText(
        [
          media.title,
          media.description,
          ...(media.details ?? []),
          media.category,
          media.publishedAtLabel,
          "สื่อประชาสัมพันธ์ โปสเตอร์ อินโฟกราฟิก รูปภาพ",
        ].join(" ")
      ),
    });
  }

  return docs;
}

const SEARCH_INDEX: readonly SearchDocument[] = buildSearchIndex();

/** ค้นหาและจัดอันดับผลลัพธ์แบบทันที (รองรับทั้งภาษาไทยและอังกฤษ) */
export function searchSite(
  rawQuery: string,
  filterType: SearchDocType | "ทั้งหมด" = "ทั้งหมด"
): SearchResult[] {
  const normalized = normalizeQuery(rawQuery);
  const candidates =
    filterType === "ทั้งหมด"
      ? SEARCH_INDEX
      : SEARCH_INDEX.filter((doc) => doc.type === filterType);

  if (!normalized) {
    return candidates.map((doc) => ({ doc, score: 0 }));
  }

  const tokens = normalized.split(" ").filter(Boolean).slice(0, MAX_SEARCH_TOKENS);
  const results: SearchResult[] = [];

  for (const doc of candidates) {
    const titleLower = normalizeText(doc.title);
    const descLower = normalizeText(doc.description);
    const categoryLower = normalizeText(doc.category);
    const keywordsLower = normalizeText(doc.keywords.join(" "));

    // ทุกคำค้นต้องพบอย่างน้อยหนึ่งตำแหน่งในเอกสาร
    const matchesAllTokens = tokens.every((token) =>
      doc.searchableText.includes(token)
    );
    if (!matchesAllTokens) continue;

    let score = 0;

    // โบนัสหากพบวลีตรงทั้งหมด
    if (titleLower.includes(normalized)) score += 60;
    if (titleLower.startsWith(normalized)) score += 25;
    if (keywordsLower.includes(normalized)) score += 35;
    if (descLower.includes(normalized)) score += 20;

    // คะแนนแยกตามคำ
    for (const token of tokens) {
      if (titleLower.includes(token)) score += 30;
      if (keywordsLower.includes(token)) score += 20;
      if (categoryLower.includes(token)) score += 15;
      if (descLower.includes(token)) score += 10;
      if (doc.searchableText.includes(token)) score += 5;
    }

    // ดันข่าวสารและผลงานขึ้นก่อนเล็กน้อยเมื่อคะแนนเท่ากัน
    if (doc.type === "ข่าวสาร" || doc.type === "ผลงาน") {
      score += 2;
    }

    results.push({ doc, score });
  }

  return results.sort((a, b) => b.score - a.score);
}

interface TextSegment {
  text: string;
  match: boolean;
}

/** แยกข้อความเพื่อไฮไลต์คำค้นหาอย่างปลอดภัย (ไม่ใช้ innerHTML) */
export function splitHighlightSegments(
  text: string,
  rawQuery: string
): TextSegment[] {
  const normalized = normalizeQuery(rawQuery);
  if (!normalized) return [{ text, match: false }];

  const tokens = Array.from(
    new Set(normalized.split(" ").filter((t) => t.length > 0))
  )
    .slice(0, MAX_SEARCH_TOKENS)
    .sort((a, b) => b.length - a.length);

  if (tokens.length === 0) return [{ text, match: false }];

  const escaped = tokens.map((token) =>
    token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const regex = new RegExp(`(${escaped.join("|")})`, "gi");
  const parts = text.split(regex);

  return parts
    .filter((part) => part.length > 0)
    .map((part) => ({
      text: part,
      match: tokens.some((token) => part.toLowerCase() === token),
    }));
}
