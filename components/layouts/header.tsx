"use client";

import { ArrowRight, Disc3, LaptopMinimal } from "lucide-react";

import { BUILD_WITH_AI_EVENT } from "@/data/workshops";

import HeroBanner from "./hero-banner";
import { ConnectorTrace } from "./ornaments";

function Header() {
  return (
    <header className="relative animate-fade-in pb-4 pt-6 md:pt-8">
      <div className="hero-topbar">
        <div className="hero-brand-lockup">
          <span className="hero-brand-dot" />
          <span>GDG Constantine</span>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a href="#workshops" className="hero-nav-link">
            Workshops
          </a>
          <a href="#community" className="hero-nav-link">
            Community
          </a>
        </div>
      </div>

      <div className="mt-6">
        <HeroBanner />
      </div>

      <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_52px_minmax(320px,0.88fr)] lg:items-start">
        <div data-reveal="left" className="space-y-6">
          <div className="space-y-3">
            <p className="hero-kicker">Ramadan workshops, online via Discord</p>
            <h1 className="font-title text-4xl leading-[0.98] text-[#151515] sm:text-5xl lg:text-[4.35rem]">
              Let&apos;s start building.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#4a4a4a] sm:text-lg">
              Build with AI workshops are starting during Ramadan, online with the GDG Constantine
              community on Discord. Start now by checking the sessions, choosing your track, and
              joining the server to stay close to the mentors and members.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#workshops"
              className="action-primary inline-flex h-11 items-center justify-center gap-2 px-5 text-sm font-semibold"
            >
              Explore Workshops
              <ArrowRight className="size-4" />
            </a>
            <a
              href={BUILD_WITH_AI_EVENT.discordInvite}
              target="_blank"
              rel="noopener noreferrer"
              className="action-secondary inline-flex h-11 items-center justify-center gap-2 px-5 text-sm font-semibold"
            >
              <Disc3 className="size-4" />
              Join Discord
            </a>
          </div>
        </div>

        <div className="hidden lg:flex lg:flex-col lg:items-center">
          <span className="h-10 w-px bg-[#111111]/12" />
          <span className="h-full min-h-[21rem] w-px bg-gradient-to-b from-[#111111]/12 via-[#4285F4]/45 to-transparent" />
        </div>

        <div data-reveal="right" className="space-y-4">
          <div className="surface-card rounded-[1.8rem] p-5 md:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4f4f4f]">
              Workshop snapshot
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-[1.2rem] border-[1.5px] border-[#d9d6cc] bg-[#fbfaf5] p-4">
                <div className="flex items-center gap-2 text-[#34A853]">
                  <Disc3 className="size-4" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5b5b5b]">
                    Where
                  </p>
                </div>
                <p className="mt-2 font-title text-3xl text-[#151515]">Online</p>
                <p className="mt-2 text-sm text-[#494949]">
                  Live on Discord with room for questions, follow-up, and community chat.
                </p>
              </div>

              <div className="rounded-[1.2rem] border-[1.5px] border-[#d9d6cc] bg-[#fbfaf5] p-4">
                <div className="flex items-center gap-2 text-[#EA4335]">
                  <LaptopMinimal className="size-4" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5b5b5b]">
                    What
                  </p>
                </div>
                <p className="mt-2 font-title text-3xl text-[#151515]">Hands-on</p>
                <p className="mt-2 text-sm text-[#494949]">
                  Practical workshops around Google AI, cloud, and product-building tools.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div data-reveal="up" className="mt-10">
        <a href="#experience" className="group block">
          <div className="relative mx-auto max-w-[76rem] px-1 py-4 lg:min-h-[19rem]">
            <div className="relative z-10 mx-auto max-w-4xl rounded-[2rem] border-[2px] border-[#111111] bg-[#f7f5ee]/96 p-5 text-center shadow-[0_6px_0_#111111,0_22px_40px_rgba(17,17,17,0.08)] backdrop-blur-sm sm:p-6 lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[min(100%,54rem)] lg:-translate-x-1/2 lg:-translate-y-1/2">
              <h2 className="font-title text-3xl leading-[1.02] text-[#151515] sm:text-4xl lg:text-[3.8rem]">
                Explore what you&apos;ll find in these workshops.{" "}
                <span className="text-[#4285F4]">Online.</span>
              </h2>
              <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-[#4b4b4b] sm:text-lg">
                Community-led sessions, Google AI tools, live support on Discord, and guided
                practice with the people building alongside you.
              </p>
            </div>

            <div className="mt-6 flex justify-center lg:absolute lg:inset-x-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2">
              <ConnectorTrace className="w-full max-w-[74rem] transition-transform duration-200 group-hover:translate-y-1" />
            </div>
          </div>
        </a>
      </div>
    </header>
  );
}

export default Header;
