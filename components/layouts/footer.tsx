import { BUILD_WITH_AI_EVENT } from "@/data/workshops";
import { CalendarDays, Disc3, Mail, Monitor } from "lucide-react";

import { CodeBadge, GlobeMark, LoopBadge, SparkBadge, StarburstMark } from "./ornaments";

function Footer() {
  return (
    <footer
      id="community"
      data-reveal="up"
      className="surface-card mt-8 overflow-hidden px-0 py-0 md:mt-10"
    >
      <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
        <div className="bg-[#111111] px-5 py-6 text-white md:px-6 md:py-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#90a5cc]">
            Keep building
          </p>
          <h2 className="mt-3 max-w-xl font-title text-3xl leading-[1.02] text-white md:text-[3.2rem]">
            Join GDG Constantine for these workshops.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#bfd0f1] md:text-base">
            Workshops get people in the room. The community keeps the momentum alive with follow-up
            chats, reminders, and the next Build with AI session drop.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#3a537c] bg-white/5 px-3 py-2 text-[#eef4ff]">
              <CalendarDays className="size-3.5 text-[#FBBC05]" />
              {BUILD_WITH_AI_EVENT.dateRange}
            </p>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#3a537c] bg-white/5 px-3 py-2 text-[#eef4ff]">
              <Monitor className="size-3.5 text-[#34A853]" />
              {BUILD_WITH_AI_EVENT.venue}
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={BUILD_WITH_AI_EVENT.discordInvite}
              target="_blank"
              rel="noopener noreferrer"
              className="action-primary inline-flex h-11 items-center justify-center gap-2 px-5 text-sm font-semibold"
            >
              <Disc3 className="size-4" />
              Join Discord
            </a>
            <a
              href="mailto:gdgconstantine@gmail.com"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[0.7rem] border-[2px] border-white/80 bg-transparent px-5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#111111]"
            >
              <Mail className="size-4" />
              Contact organizers
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[25rem] items-center justify-center overflow-hidden bg-[#f7f5ee] px-5 py-8 md:px-6 md:py-9">
          <div className="absolute right-5 top-6 hidden flex-col gap-3 md:flex">
            <span className="h-10 w-10 rounded-full border-[2px] border-[#111111] bg-[#c8e3ec]" />
            <span className="h-10 w-10 rounded-full border-[2px] border-[#111111] bg-[#c8e3ec]" />
            <span className="h-10 w-10 rounded-full border-[2px] border-[#111111] bg-[#c8e3ec]" />
          </div>

          <div className="absolute left-2 top-3 hidden lg:block ornament-float-delayed">
            <StarburstMark className="h-20 w-20 opacity-75" />
          </div>

          <div className="relative mx-auto max-w-[34rem] z-100">
            <div className="rounded-[2.1rem] border-[2px] border-[#111111] bg-white px-5 py-6 shadow-[0_8px_0_#111111,0_26px_46px_rgba(17,17,17,0.12)]">
              <div className="flex items-center justify-center gap-3 sm:gap-4">
                <span className="ornament-float">
                  <CodeBadge className="size-14 -rotate-3 sm:size-16" />
                </span>
                <span className="ornament-float-delayed">
                  <SparkBadge className="size-[4.15rem] sm:size-[4.6rem]" />
                </span>
                <span className="ornament-float">
                  <LoopBadge className="size-14 rotate-3 sm:size-16" />
                </span>
              </div>

              <div className="mt-5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5b5b5b]">
                  Google Developer Groups
                </p>
                <h3 className="mt-2 font-title text-4xl leading-none text-[#151515] sm:text-5xl">
                  Join us
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4b4b4b] sm:text-base">
                  Register for a session, get your confirmation, and stay close to the people
                  building alongside you.
                </p>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-6 bottom-7 hidden items-end justify-between lg:flex">
            <div className="ornament-float">
              <GlobeMark className="h-20 w-20 opacity-80" />
            </div>
            <div className="translate-y-1">
              {/* <HookArrow className="h-16 w-40 opacity-80" /> */}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#e3e3d8] px-5 py-3 text-xs font-semibold text-[#656565] md:px-6">
        {BUILD_WITH_AI_EVENT.chapter}. Build with AI community program.
      </div>
    </footer>
  );
}

export default Footer;
