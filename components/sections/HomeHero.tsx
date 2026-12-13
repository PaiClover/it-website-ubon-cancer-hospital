import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import { TEAM_MEMBERS } from "@/data/team";
import { HeroAnimatedBackdrop } from "@/components/sections/HeroAnimatedBackdrop";
import { HeroBackgroundSlider } from "@/components/sections/HeroBackgroundSlider";
import {
  ArrowRightIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/ui/Icons";

export function HomeHero() {
  const { heroBackground } = SITE_CONFIG;
  const hasPhotoSlides = heroBackground.images.length > 0;

  const animatedOverlay =
    !hasPhotoSlides || heroBackground.showAnimatedOverlay ? (
      <HeroAnimatedBackdrop subtle={hasPhotoSlides} />
    ) : null;

  return (
    <HeroBackgroundSlider
      images={heroBackground.images}
      intervalMs={heroBackground.intervalMs}
      animatedOverlay={animatedOverlay}
    >
      {/* เนื้อหาหลักจัดกึ่งกลางหน้าจอทั้งแนวตั้งและแนวนอน */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="animate-hero-in inline-flex items-center gap-2 rounded-full border border-medical-500/40 bg-medical-600/20 px-4 py-1.5 text-xs font-medium text-medical-200 backdrop-blur-xs sm:text-sm">
            <span className="animate-pulse-soft h-2 w-2 rounded-full bg-medical-400" />
            <ShieldCheckIcon className="h-3.5 w-3.5 shrink-0" />
            <span>
              {SITE_CONFIG.groupName} · {SITE_CONFIG.missionName}
            </span>
          </div>

          <h1 className="animate-hero-in animate-delay-100 mt-6 text-3xl font-bold leading-[1.3] tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.28]">
            {SITE_CONFIG.shortName}
            <span className="mt-1 block px-1 py-1.5 bg-gradient-to-r from-medical-200 via-medical-300 to-sky-300 bg-clip-text text-transparent">
              {SITE_CONFIG.hospitalName}
            </span>
          </h1>

          <p className="animate-hero-in animate-delay-200 mt-6 max-w-2xl text-base leading-relaxed text-slate-200/95 sm:text-lg">
            {SITE_CONFIG.tagline}
          </p>

          <div className="animate-hero-in animate-delay-300 mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 rounded-xl bg-medical-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-medical-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-medical-500 hover:shadow-medical-500/35"
            >
              แนะนำหน่วยงาน
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-medical-300/50 hover:bg-white/15"
            >
              บอร์ดแสดงผลงาน IT
            </Link>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-navy-950/35 px-5 py-3.5 text-sm font-medium text-slate-200 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-medical-200/40 hover:text-white"
            >
              ข่าวสารล่าสุด
            </Link>
          </div>

          {/* แถบข้อมูลด่วนด้านความน่าเชื่อถือ */}
          <div className="animate-hero-in animate-delay-300 mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 border-t border-white/12 pt-6 text-xs text-slate-300">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-medical-400" />
              Static-First โหลดเร็วสูง
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              มาตรฐาน PDPA &amp; ความปลอดภัยข้อมูล
            </span>
            <Link
              href="/about#team"
              className="inline-flex items-center gap-1.5 font-medium text-medical-200 transition-colors hover:text-white"
            >
              <UsersIcon className="h-3.5 w-3.5" />
              <span>บุคลากร IT {TEAM_MEMBERS.length} ท่าน</span>
            </Link>
          </div>
        </div>
      </div>
    </HeroBackgroundSlider>
  );
}
