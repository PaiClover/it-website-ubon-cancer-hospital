# เว็บไซต์งานเทคโนโลยีสารสนเทศ โรงพยาบาลมะเร็งอุบลราชธานี

เว็บไซต์อย่างเป็นทางการของ **งานเทคโนโลยีสารสนเทศ กลุ่มงานดิจิทัลการแพทย์ ภารกิจด้านการพัฒนาระบบสุขภาพ โรงพยาบาลมะเร็งอุบลราชธานี** พัฒนาด้วยสถาปัตยกรรมแบบ **Static-First ความเร็วสูง ไม่ใช้ฐานข้อมูลแบบดั้งเดิม** และออกแบบมาเพื่อ Deploy บน **Vercel** โดยเฉพาะ

## เทคโนโลยีที่ใช้

- **Framework**: Next.js 16 (App Router, Turbopack, Cache Components & Partial Prefetching)
- **UI & Styling**: React 19, Tailwind CSS 4, ฟอนต์ภาษาไทย **Anuphan** (`next/font/google`), โหมดสว่าง/มืด (Light/Dark Mode)
- **Language**: TypeScript 5
- **Visitor Analytics Store**: Upstash Redis REST API (รองรับ Free Tier บน Vercel Marketplace และมีโหมดจำลองในเครื่องตอนพัฒนา)

## ฟีเจอร์หลัก

- **หน้าปก Hero Banner แบบอินเทอร์แอกทีฟ**: สไลด์ภาพปกแบบ Crossfade พร้อมแอนิเมชันพื้นหลัง **Network Constellation** บน HTML5 Canvas ที่ตอบสนองเมาส์ หยุดพักอัตโนมัติเมื่อเลื่อนพ้นหน้าจอ และรองรับ `prefers-reduced-motion`
- **สถาปัตยกรรม Static-First + สารบัญข้ามส่วน**: Pre-render หน้าเว็บล่วงหน้าทุกหน้าเพื่อความเร็วสูงสุด พร้อมสารบัญหัวข้อ (`PageSectionNav`) บนหน้าแรกและหน้าเกี่ยวกับหน่วยงาน
- **แนะนำหน่วยงานและบุคลากร (`/about`, `/team`)**: โครงสร้างสังกัด วิสัยทัศน์ พันธกิจ ขอบเขตบริการ มาตรฐานการทำงาน และทำเนียบบุคลากรพร้อมตัวขยายดูรูปภาพเต็มสัดส่วน
- **ประชาสัมพันธ์ครบวงจร (`/news`, `/pr-media`, `/portfolio`)**:
  - **ข่าวสาร**: กรองตามหมวดหมู่ มีหน้าต่าง Quick Preview, รูปภาพแทรกระหว่างย่อหน้า และแกลเลอรี Lightbox
  - **สื่อประชาสัมพันธ์**: โปสเตอร์และอินโฟกราฟิกสัดส่วน A4 พร้อมตัวขยายภาพเต็มจอ
  - **ผลงานและนวัตกรรม**: แสดงรายละเอียดโครงการ ผลลัพธ์ ภาพประกอบ และ Quick Preview
- **บริการและเอกสาร (`/service-forms`, `/manuals`, `/documents`)**:
  - **แบบฟอร์มขอใช้บริการระบบสารสนเทศ**: ศูนย์รวมแบบฟอร์มออนไลน์ผ่าน Google Forms
  - **คู่มือการใช้งาน & เอกสารเผยแพร่**: รองรับการพรีวิวไฟล์ `.pdf`, รูปภาพ และ `.txt` ในหน้าเว็บทันที พร้อมปุ่มเปิดแท็บใหม่และดาวน์โหลด
- **ระบบค้นหาทั้งเว็บไซต์ (`/search` และหน้าต่างค้นหาแบบด่วน)**: ค้นหาและไฮไลต์คำค้นแบบทันทีจาก Static Search Index ครอบคลุม 6 หมวดเนื้อหา (ข่าวสาร, ผลงาน, เอกสารเผยแพร่, แบบฟอร์มขอใช้บริการ, คู่มือการใช้งาน และสื่อประชาสัมพันธ์)
- **PDPA & Cookie Consent**: แถบขอความยินยอมคุกกี้ หน้าต่างตั้งค่าความเป็นส่วนตัว ลิงก์เอกสารนโยบาย PDPA ฉบับจริงใน Footer และประกาศลิขสิทธิ์ปี ค.ศ. อัตโนมัติ
- **สถิติการเข้าชมเว็บไซต์ (`/api/stats`)**: แสดงยอด **วันนี้ / เมื่อวาน / 7 วันล่าสุด / เดือนที่แล้ว / ปีนี้ / ผู้เข้าชมทั้งหมด** ตามเวลาประเทศไทย (`Asia/Bangkok`) โดยนับเฉพาะผู้เข้าชมครั้งแรกที่ยินยอมคุกกี้วิเคราะห์ (ตรวจซ้ำด้วย `localStorage` และ `HttpOnly` Cookie)
- **ข้อมูลติดต่อและแผนที่ (`/contact`)**: ที่อยู่หน่วยงาน เบอร์โทรศัพท์ภายใน `8122` อีเมล LINE ทางการพร้อม QR Code และแผนที่ Google Maps
- **SEO & Sitemap อัตโนมัติ (`/sitemap.xml`, `/robots.txt`)**: สร้างรายการ URL ทั้งหมดอัตโนมัติจากไฟล์ข้อมูลใน `data/` ทุกครั้งที่ Build

## โครงสร้างเส้นทางหลัก (Routes)

| เส้นทาง | รายละเอียด |
| --- | --- |
| `/` | หน้าแรก (Hero Banner และ 6 หมวดเนื้อหาหลักแบบสไลเดอร์) |
| `/about` | เกี่ยวกับหน่วยงาน |
| `/team` | บุคลากรงานเทคโนโลยีสารสนเทศ |
| `/news`, `/news/[slug]` | ข่าวสารและประกาศ / รายละเอียดข่าว |
| `/pr-media`, `/pr-media/[slug]` | สื่อประชาสัมพันธ์ / รายละเอียดโปสเตอร์ |
| `/portfolio`, `/portfolio/[slug]` | ผลงานและนวัตกรรม / รายละเอียดผลงาน |
| `/service-forms`, `/service-forms/[slug]` | แบบฟอร์มขอใช้บริการ / รายละเอียดแบบฟอร์ม |
| `/manuals`, `/manuals/[slug]` | คู่มือการใช้งาน / หน้าพรีวิวและดาวน์โหลดคู่มือ |
| `/documents`, `/documents/[slug]` | เอกสารเผยแพร่ / หน้าพรีวิวและดาวน์โหลดเอกสาร |
| `/contact` | ข้อมูลติดต่อและแผนที่ตั้ง |
| `/search` | หน้าค้นหาข้อมูลแบบเต็ม |
| `/api/stats` | API อ่านและบันทึกสถิติการเข้าชมเว็บไซต์ |
| `/sitemap.xml`, `/robots.txt` | ไฟล์ SEO สำหรับ Search Engine |

## ตำแหน่งไฟล์สำหรับแก้ไขข้อมูลและสื่อ

เมื่อเพิ่มหรือแก้ไขข้อมูลในโฟลเดอร์ `data/` หน้าแรก หน้ารายละเอียด ระบบค้นหา และ `sitemap.xml` จะอัปเดตให้อัตโนมัติ

| หมวดข้อมูล | ไฟล์ข้อมูล | โฟลเดอร์ไฟล์รูปภาพ / เอกสาร |
| --- | --- | --- |
| ข้อมูลเว็บ โลโก้ และภาพสไลด์ Hero | `data/site.ts` | `public/images/logo_it_ubch.png`, `public/images/hero/` |
| เมนู Navbar, Footer และไฟล์ PDPA | `data/navigation.ts` | `public/documents/policy_pdpa_dms.pdf`, `public/documents/privacy_notice.pdf` |
| แนะนำหน่วยงาน วิสัยทัศน์ พันธกิจ | `data/about.ts` | — |
| ทำเนียบบุคลากร | `data/team.ts` | `public/images/team/` |
| ข่าวสารและประกาศ | `data/news.ts` | `public/images/news/` |
| สื่อประชาสัมพันธ์ | `data/pr-media.ts` | `public/images/pr-media/` |
| ผลงานและนวัตกรรม | `data/portfolio.ts` | `public/images/portfolio/` |
| คู่มือการใช้งาน | `data/manuals.ts` | `public/manuals/`, `public/images/manuals/` |
| เอกสารเผยแพร่ | `data/documents.ts` | `public/documents/` |
| แบบฟอร์มขอใช้บริการ | `data/service-forms.ts` | `public/images/service-forms/` |
| ข้อมูลติดต่อ LINE QR และแผนที่ | `data/contact.ts` | `public/images/contact/` |
| ไอคอนเว็บไซต์ (Favicon) | `app/icon.png` | — |

## การรันและตรวจสอบในเครื่องพัฒนา

```bash
# ติดตั้งแพ็กเกจ
npm install

# รันเซิร์ฟเวอร์พัฒนา (http://localhost:3000)
npm run dev

# ตรวจสอบ TypeScript, ESLint และ Production Build
npx tsc --noEmit
npm run lint
npm run build
```

## การตั้งค่า Environment Variables และ Deploy ขึ้น Vercel

ดูรายการตัวแปรตัวอย่างได้ในไฟล์ `.env.example` (ไม่ต้องสร้างหรือ commit ไฟล์ `.env` ขึ้น GitHub)

1. เชื่อมต่อ GitHub Repository ใน [Vercel](https://vercel.com) แล้วกด **Deploy** (Vercel จะตรวจจับ Next.js และรัน `npm run build` อัตโนมัติ)
2. ไปที่ **Settings → Environment Variables** เพื่อตั้งค่าโดเมนจริงสำหรับ SEO และ Sitemap:
   - `NEXT_PUBLIC_SITE_URL` = URL จริงของเว็บไซต์ (เช่น `https://your-domain.vercel.app` โดยไม่ต้องใส่ `/` ปิดท้าย)
3. *(แนะนำสำหรับสถิติผู้เข้าชมจริง)* ไปที่แท็บ **Storage → Create Database → Upstash for Redis (Free)** เลือก Region **Singapore (`ap-southeast-1`)** แล้วเชื่อมต่อกับโปรเจกต์ ระบบจะเพิ่มตัวแปร `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` (หรือ `KV_REST_API_URL` / `KV_REST_API_TOKEN`) ให้อัตโนมัติ
4. ไปที่แท็บ **Deployments** แล้วกด **Redeploy** เพื่อให้ค่า Environment Variables ใหม่มีผล

---

© Information Technology Unit, Ubon Ratchathani Cancer Hospital. All rights reserved.
