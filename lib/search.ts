import { ABOUT_INTRO, CORE_RESPONSIBILITIES, DIGITAL_STANDARDS } from "@/data/about";
import { CONTACT_INFO } from "@/data/contact";
import { PUBLIC_DOCUMENTS } from "@/data/documents";
import { USER_MANUALS } from "@/data/manuals";
import { PR_MEDIA_ITEMS } from "@/data/pr-media";
import { SERVICE_REQUEST_FORMS } from "@/data/service-forms";
import { extractContentSearchText } from "@/data/media";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { NEWS_ITEMS } from "@/data/news";
import { PORTFOLIO_ITEMS } from "@/data/portfolio";
import { SITE_CONFIG } from "@/data/site";
import { TEAM_MEMBERS } from "@/data/team";

export type SearchDocType =
  | "ข่าวสาร"
  | "ผลงาน"
  | "เอกสารเผยแพร่"
  | "แบบฟอร์มขอใช้บริการ"
  | "คู่มือการใช้งาน"
  | "สื่อประชาสัมพันธ์"
  | "ข้อมูลหน่วยงาน"
  | "หน้าเว็บไซต์";

export interface SearchDocument {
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

export interface SearchResult {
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
  "ข้อมูลหน่วยงาน",
  "หน้าเว็บไซต์",
] as const;

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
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

  // 3. ข้อมูลหน่วยงาน วิสัยทัศน์ พันธกิจ และภารกิจหลัก (data/about.ts)
  docs.push({
    id: "about:overview",
    type: "ข้อมูลหน่วยงาน",
    title: `${ABOUT_INTRO.heading} — วิสัยทัศน์และพันธกิจ`,
    description: ABOUT_INTRO.summary,
    href: "/about",
    category: SITE_CONFIG.groupName,
    meta: SITE_CONFIG.missionName,
    keywords: ["วิสัยทัศน์", "พันธกิจ", "กลุ่มงานดิจิทัลการแพทย์", "ภารกิจด้านการพัฒนาระบบสุขภาพ"],
    searchableText: normalizeText(
      [
        ABOUT_INTRO.heading,
        ABOUT_INTRO.summary,
        ...ABOUT_INTRO.paragraphs,
        ABOUT_INTRO.vision.title,
        ABOUT_INTRO.vision.content,
        ...ABOUT_INTRO.missions,
        ...DIGITAL_STANDARDS.map((s) => `${s.code} ${s.title} ${s.description}`),
      ].join(" ")
    ),
  });

  for (const area of CORE_RESPONSIBILITIES) {
    docs.push({
      id: `about:${area.id}`,
      type: "ข้อมูลหน่วยงาน",
      title: area.title,
      description: area.description,
      href: "/about",
      category: "ขอบเขตงานบริการ IT",
      meta: area.subtitle,
      keywords: [area.subtitle],
      searchableText: normalizeText(
        [area.title, area.subtitle, area.description, ...area.items].join(" ")
      ),
    });
  }

  // 3.5 บุคลากรงานเทคโนโลยีสารสนเทศ (data/team.ts)
  for (const member of TEAM_MEMBERS) {
    docs.push({
      id: `team:${member.id}`,
      type: "ข้อมูลหน่วยงาน",
      title: member.name,
      description: member.roleLabel
        ? `${member.roleLabel} · ${member.position}`
        : `${member.position} · ${SITE_CONFIG.shortName}`,
      href: "/team",
      category: "บุคลากรงานเทคโนโลยีสารสนเทศ",
      meta: member.roleLabel ?? member.position,
      keywords: [
        "บุคลากร",
        "เจ้าหน้าที่",
        member.position,
        ...(member.roleLabel ? [member.roleLabel] : []),
      ],
      searchableText: normalizeText(
        [
          member.name,
          member.position,
          member.roleLabel ?? "",
          "บุคลากร เจ้าหน้าที่ ทีมงาน",
          SITE_CONFIG.shortName,
        ].join(" ")
      ),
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

  // 3.1 แบบฟอร์มขอใช้บริการระบบสารสนเทศ (data/service-forms.ts)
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

  // 3.2 คู่มือการใช้งาน (data/manuals.ts)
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

  // 3.3 สื่อประชาสัมพันธ์ (data/pr-media.ts)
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

  // 4. หน้าหลักและเส้นทางสำคัญของเว็บไซต์ (data/navigation.ts)
  const extraPages: readonly {
    href: string;
    label: string;
    description: string;
    keywords: readonly string[];
  }[] = [
    ...PRIMARY_NAV_ITEMS.map((item) => ({
      href: item.href,
      label: item.label,
      description: item.description,
      keywords:
        item.href === "/contact"
          ? [
              "ติดต่อ",
              "แผนที่",
              "Google Map",
              "ที่อยู่",
              "โทรศัพท์",
              CONTACT_INFO.phoneInternal,
              CONTACT_INFO.officeLocationNote,
              CONTACT_INFO.email,
              CONTACT_INFO.lineOfficial.label,
              CONTACT_INFO.lineOfficial.id,
              "LINE",
              "ไลน์",
              CONTACT_INFO.addressLine1,
              CONTACT_INFO.addressLine2,
            ]
          : item.href === "/news"
            ? ["ข่าวประชาสัมพันธ์", "ประกาศระบบ", "พรีวิวข่าว"]
            : item.href === "/portfolio"
              ? ["ผลงาน", "โครงการ", "นวัตกรรม"]
              : [item.label],
    })),
    {
      href: "/team",
      label: "บุคลากร",
      description:
        "รู้จักทีมผู้ดูแลและพัฒนาระบบเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์",
      keywords: ["บุคลากร", "เจ้าหน้าที่", "ทีมงาน", "หัวหน้างานเทคโนโลยีสารสนเทศ"],
    },
    {
      href: "/documents",
      label: "เอกสารเผยแพร่",
      description:
        "เปิดอ่านและดาวน์โหลดเอกสารนโยบาย มาตรฐาน แบบฟอร์ม และแผนงานของหน่วยงานในรูปแบบไฟล์ PDF",
      keywords: ["เอกสารเผยแพร่", "เอกสาร", "PDF", "นโยบาย", "ดาวน์โหลด"],
    },
    {
      href: "/service-forms",
      label: "แบบฟอร์มขอใช้บริการระบบสารสนเทศ",
      description:
        "เลือกยื่นคำขอเปิดสิทธิ์และใช้บริการด้านเทคโนโลยีสารสนเทศออนไลน์สำหรับบุคลากรภายในโรงพยาบาล",
      keywords: ["แบบฟอร์มขอใช้บริการ", "แบบฟอร์ม", "Google Forms", "ออนไลน์"],
    },
    {
      href: "/manuals",
      label: "คู่มือการใช้งาน",
      description:
        "รวมคู่มือการติดตั้ง ตั้งค่า และวิธีแก้ไขปัญหาโปรแกรมหรืออุปกรณ์เบื้องต้นที่เปิดอ่านได้ทันที",
      keywords: ["คู่มือการใช้งาน", "คู่มือ", "PDF", "ติดตั้ง", "ตั้งค่า"],
    },
    {
      href: "/pr-media",
      label: "สื่อประชาสัมพันธ์",
      description:
        "รวมโปสเตอร์ อินโฟกราฟิก และเกร็ดความรู้ด้านไอทีและความปลอดภัยข้อมูลที่เข้าใจง่ายและนำไปใช้ได้จริง",
      keywords: ["สื่อประชาสัมพันธ์", "โปสเตอร์", "อินโฟกราฟิก", "SLA", "PDPA"],
    },
    {
      href: "/sitemap",
      label: "แผนผังเว็บไซต์ (Sitemap)",
      description:
        "รวมรายการหน้าและเนื้อหาทั้งหมดของเว็บไซต์ เพื่อให้เลือกเข้าถึงข้อมูลแต่ละส่วนได้อย่างสะดวก",
      keywords: ["sitemap", "แผนผังเว็บไซต์", "โครงสร้างเว็บ", "ลิงก์ทั้งหมด"],
    },
  ];

  for (const page of extraPages) {
    docs.push({
      id: `page:${page.href}`,
      type: "หน้าเว็บไซต์",
      title: page.label,
      description: page.description,
      href: page.href,
      category: "เมนูนำทาง",
      meta: page.href,
      keywords: page.keywords,
      searchableText: normalizeText(
        [page.label, page.description, page.href, ...page.keywords].join(" ")
      ),
    });
  }

  return docs;
}

export const SEARCH_INDEX: readonly SearchDocument[] = buildSearchIndex();

/** ค้นหาและจัดอันดับผลลัพธ์แบบทันที (รองรับทั้งภาษาไทยและอังกฤษ) */
export function searchSite(
  rawQuery: string,
  filterType: SearchDocType | "ทั้งหมด" = "ทั้งหมด"
): SearchResult[] {
  const normalized = normalizeText(rawQuery);
  const candidates =
    filterType === "ทั้งหมด"
      ? SEARCH_INDEX
      : SEARCH_INDEX.filter((doc) => doc.type === filterType);

  if (!normalized) {
    return candidates.map((doc) => ({ doc, score: 0 }));
  }

  const tokens = normalized.split(" ").filter(Boolean);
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

export interface TextSegment {
  text: string;
  match: boolean;
}

/** แยกข้อความเพื่อไฮไลต์คำค้นหาอย่างปลอดภัย (ไม่ใช้ innerHTML) */
export function splitHighlightSegments(
  text: string,
  rawQuery: string
): TextSegment[] {
  const normalized = normalizeText(rawQuery);
  if (!normalized) return [{ text, match: false }];

  const tokens = Array.from(
    new Set(normalized.split(" ").filter((t) => t.length > 0))
  ).sort((a, b) => b.length - a.length);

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
