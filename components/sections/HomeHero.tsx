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
      {/* หน้าปกนิตยสาร: จัดลำดับตัวอักษรชัดเจน พื้นที่ว่างสมดุล และเส้นคั่นบาง */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          {/* บรรทัดสังกัดหน่วยงานพร้อมเส้นคั่นข้างบางสไตล์นิตยสาร */}
          <div className="animate-hero-in flex items-center justify-center gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="hidden h-px w-8 bg-amber-glow-500/80 sm:block"
            />
            <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-xs font-medium tracking-wide text-frozen-water-500 sm:text-sm">
              <span>{SITE_CONFIG.groupName}</span>
              <span aria-hidden="true" className="hidden text-white/60 sm:inline">
                ·
              </span>
              <span>{SITE_CONFIG.missionName}</span>
            </p>
            <span
              aria-hidden="true"
              className="hidden h-px w-8 bg-amber-glow-500/80 sm:block"
            />
          </div>

          {/* ชื่อหน่วยงานหลักและชื่อโรงพยาบาลแบบ 2 ระดับขนาด หลีกเลี่ยงการตัดคำกลางคำบนมือถือ */}
          <h1 className="animate-hero-in animate-delay-100 mt-5 text-balance sm:mt-6">
            <span className="block text-[1.875rem] font-bold leading-[1.22] tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.18]">
              {SITE_CONFIG.shortName}
            </span>
            <span className="mt-2 block text-[1.375rem] font-bold leading-[1.3] tracking-tight text-amber-glow-500 sm:mt-3 sm:text-[2.125rem] lg:text-[2.625rem] lg:leading-[1.25]">
              {SITE_CONFIG.hospitalName}
            </span>
          </h1>

          {/* เส้นคั่นสีทองคั่นระหว่างชื่อหน่วยงานและคำโปรย */}
          <span
            aria-hidden="true"
            className="animate-hero-in animate-delay-100 mt-6 h-[2px] w-12 bg-amber-glow-500 sm:mt-7 sm:w-14"
          />

          {/* คำโปรยจัดสมดุลบรรทัดอัตโนมัติ (text-balance) */}
          <p className="animate-hero-in animate-delay-200 mt-6 max-w-[34rem] text-balance text-[15px] leading-[1.8] text-white/95 sm:mt-7 sm:text-lg sm:leading-[1.75]">
            {SITE_CONFIG.tagline}
          </p>

          {/* แถบลิงก์นำทางหลักสไตล์นิตยสารรวมไว้ในระดับเดียวอย่างเป็นระเบียบ */}
          <nav
            aria-label="ลิงก์ลัดหน้าแรก"
            className="animate-hero-in animate-delay-300 mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:mt-11 sm:gap-x-8"
          >
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 border-b-2 border-amber-glow-500 pb-1.5 text-sm font-bold tracking-wide text-white transition-colors hover:border-frozen-water-500 hover:text-honey-bronze-500 sm:text-[15px]"
            >
              <span>แนะนำหน่วยงาน</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-white/25 sm:inline-block"
            />

            <Link
              href="/portfolio"
              className="border-b border-white/50 pb-1.5 text-sm font-medium tracking-wide text-white/90 transition-colors hover:border-medical-300 hover:text-white"
            >
              ผลงานและนวัตกรรม
            </Link>
            <Link
              href="/news"
              className="border-b border-white/50 pb-1.5 text-sm font-medium tracking-wide text-white/90 transition-colors hover:border-medical-300 hover:text-white"
            >
              ข่าวสารล่าสุด
            </Link>
            <Link
              href="/team"
              className="border-b border-medical-300/60 pb-1.5 text-sm font-medium tracking-wide text-medical-300 transition-colors hover:border-white hover:text-white"
            >
              บุคลากร IT {TEAM_MEMBERS.length} ท่าน
            </Link>
          </nav>
        </div>
      </div>
    </HeroBackgroundSlider>
  );
}
