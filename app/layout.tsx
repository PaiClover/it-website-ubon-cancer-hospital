import { Suspense } from "react";
import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, JetBrains_Mono } from "next/font/google";
import { SITE_CONFIG } from "@/data/site";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { NavbarClient, NavbarFallback } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { CookieConsent } from "@/components/privacy/CookieConsent";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";
import "./globals.css";

const ibmPlexThai = IBM_Plex_Sans_Thai({
  variable: "--font-ibm-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  title: {
    default: SITE_CONFIG.fullName,
    template: `%s | ${SITE_CONFIG.shortName} ${SITE_CONFIG.hospitalName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "งานเทคโนโลยีสารสนเทศ",
    "โรงพยาบาลมะเร็งอุบลราชธานี",
    "กลุ่มงานดิจิทัลการแพทย์",
    "ภารกิจด้านการพัฒนาระบบสุขภาพ",
    "IT โรงพยาบาล",
  ],
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.fullName,
    title: SITE_CONFIG.fullName,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${ibmPlexThai.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        {/* ตั้งค่าธีมมืด/สว่างก่อนเบราว์เซอร์วาดหน้าเว็บเพื่อไม่ให้เกิดอาการจอกระพริบ */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-canvas text-foreground dark:bg-dark-canvas dark:text-slate-100">
        {/* ลิงก์ข้ามไปยังเนื้อหาหลัก เพื่อการเข้าถึง (Accessibility) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg dark:focus:bg-medical-600"
        >
          ข้ามไปยังเนื้อหาหลัก
        </a>

        <Suspense fallback={<NavbarFallback />}>
          <NavbarClient />
        </Suspense>

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />

        {/* ระบบเลื่อนขึ้นบนสุดเมื่อเปลี่ยนหน้า นับสถิติการเข้าชมครั้งแรก และแถบขอความยินยอมคุกกี้ (PDPA) */}
        <Suspense fallback={null}>
          <ScrollToTop />
        </Suspense>
        <VisitorTracker />
        <CookieConsent />
      </body>
    </html>
  );
}
