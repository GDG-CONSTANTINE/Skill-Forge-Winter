"use client";

import Image from "next/image";

import mobileHero from "@/assets/mob-hero.gif";
import desktopHero from "@/assets/pc-hero.gif";

function HeroBanner() {
  return (
    <div
      data-reveal="up"
      className="relative overflow-hidden rounded-[2rem] border-[2px] border-[#111111] bg-[#313131] px-3 py-4 shadow-[0_8px_0_#111111,0_24px_48px_rgba(17,17,17,0.14)] md:px-5 md:py-5"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]" />

      <div className="relative flex items-center justify-center">
        <Image
          src={desktopHero}
          alt="Build with AI animated header"
          priority
          className="hidden h-auto w-full lg:block"
        />
        <Image
          src={mobileHero}
          alt="Build with AI animated header"
          priority
          className="h-auto w-full max-w-[36rem] lg:hidden"
        />
      </div>
    </div>
  );
}

export default HeroBanner;
