import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";
import { TEAM_MEMBERS } from "@/data/team";
import { HeroAnimatedBackdrop } from "@/components/sections/HeroAnimatedBackdrop";
import { HeroBackgroundSlider } from "@/components/sections/HeroBackgroundSlider";
import { ArrowRightIcon } from "@/components/ui/Icons";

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
      {/* หน้าปกนิตยสาร: เนื้อหาหลักจัดกึ่งกลางด้วยพื้นที่ว่าง ลำดับตัวอักษรชัดเจน และเส้นคั่นบาง */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <p className="animate-hero-in font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-frozen-water-500 sm:text-xs">
            {SITE_CONFIG.groupName} · {SITE_CONFIG.missionName}
          </p>

          <span
            aria-hidden="true"
            className="animate-hero-in mt-5 h-[2px] w-16 bg-amber-glow-500"
          />

          <h1 className="animate-hero-in animate-delay-100 mt-6 text-3xl font-bold leading-[1.3] tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.26]">
            {SITE_CONFIG.shortName}
            <span className="mt-1.5 block px-1 py-1 text-amber-glow-500">
              {SITE_CONFIG.hospitalName}
            </span>
          </h1>

          <p className="animate-hero-in animate-delay-200 mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {SITE_CONFIG.tagline}
          </p>

          {/* ลิงก์นำทางสไตล์นิตยสาร (เส้นใต้บาง ไม่มีกล่องสี่เหลี่ยมหรือเงา) */}
          <div className="animate-hero-in animate-delay-300 mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 border-b-2 border-amber-glow-500 pb-1.5 text-sm font-bold tracking-wide text-white transition-colors hover:border-frozen-water-500 hover:text-honey-bronze-500"
            >
              <span>แนะนำหน่วยงาน</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/portfolio"
              className="border-b border-white/40 pb-1.5 text-sm font-medium tracking-wide text-slate-200 transition-colors hover:border-medical-300 hover:text-white"
            >
              บอร์ดแสดงผลงาน IT
            </Link>
            <Link
              href="/news"
              className="border-b border-white/40 pb-1.5 text-sm font-medium tracking-wide text-slate-200 transition-colors hover:border-medical-300 hover:text-white"
            >
              ข่าวสารล่าสุด
            </Link>
          </div>

          {/* แถบข้อมูลประกอบใต้เส้นคั่นบาง */}
          <div className="animate-hero-in animate-delay-300 mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/20 pt-6 text-xs tracking-wide text-slate-200">
            <span>มาตรฐาน PDPA &amp; ความปลอดภัยข้อมูล</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <Link
              href="/about#team"
              className="font-medium text-medical-300 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              บุคลากร IT {TEAM_MEMBERS.length} ท่าน
            </Link>
          </div>
        </div>
      </div>
    </HeroBackgroundSlider>
  );
}
