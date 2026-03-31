"use client";

import { Sparkles, Users } from "lucide-react";

import workshops from "@/data/workshops";

import { CodeBadge, LoopBadge, SparkBadge, StarburstMark } from "./ornaments";

const flowCards = [
  {
    title: "Google AI and cloud topics",
    copy: "The lineup covers Gemini, cloud workflows, responsible AI, and practical Google technologies.",
    icon: SparkBadge,
  },
  {
    title: "Follow with cloud credits",
    copy: "Use up to $5 in free cloud credits during guided exercises and build along with the instructors.",
    icon: CodeBadge,
  },
  {
    title: "Build live on Discord",
    copy: "The workshops stay interactive so you can follow, ask, test, and keep going with the group.",
    icon: LoopBadge,
  },
];

const expectationMoments = [
  {
    step: "01",
    title: "Join early",
    copy: "Open Discord, keep your tools ready, and settle in before the live build starts.",
  },
  {
    step: "02",
    title: "Build live",
    copy: "Follow the instructor step by step and use the checkpoints to stay in sync.",
  },
  {
    step: "03",
    title: "Keep going",
    copy: "Stay in the room after the session for links, follow-up questions, and next steps.",
  },
];

const expectationSignals = [
  {
    label: "Format",
    value: "Live build",
    copy: "Hands-on from the first minutes, not a passive webinar.",
  },
  {
    label: "Support",
    value: "Open room",
    copy: "Questions, quick help, and follow-up stay attached to the session.",
  },
];

function ContextStrip() {
  const topics = [...new Set(workshops.map((workshop) => workshop.topic))];

  return (
    <section id="experience" className="relative py-6 md:py-10">
      <div className="grid gap-5 lg:pl-[3.51%] lg:grid-cols-[0.92fr_1.08fr]">
        <div
          data-reveal="left"
          className="relative overflow-hidden rounded-[2rem] border-[2px] border-[#111111] bg-[#FBBC05] px-5 pb-5 pt-24 shadow-[0_8px_0_#111111,0_26px_48px_rgba(17,17,17,0.12)] md:px-6 lg:h-[43rem]"
        >
          <div className="absolute left-4 top-4 inline-flex items-center gap-3 rounded-full border-[2px] border-[#111111] bg-[#f7f5ee] px-4 py-2 shadow-[0_4px_0_#111111]">
            <StarburstMark className="size-8 opacity-80" />
            <span className="font-title text-lg leading-none text-[#151515] sm:text-xl">
              What to expect
            </span>
          </div>

          <div className="pointer-events-none absolute -right-3 top-[4.6rem] hidden md:block ornament-float">
            <SparkBadge className="size-[4.5rem]" />
          </div>
          <div className="pointer-events-none absolute -left-5 top-[13rem] hidden lg:block opacity-30 ornament-float-delayed">
            <CodeBadge className="size-[4.75rem]" />
          </div>
          <div className="pointer-events-none absolute right-10 top-[17rem] hidden lg:block opacity-25 ornament-float">
            <LoopBadge className="size-[4.4rem]" />
          </div>
          <div className="pointer-events-none absolute left-[56%] bottom-[7.5rem] hidden lg:block opacity-20 ornament-float-delayed">
            <StarburstMark className="size-14" />
          </div>

          <div className="relative z-10 flex h-full flex-col gap-4">
            <div className="rounded-[1.55rem] border-[2px] border-[#111111] bg-[#f7f5ee] p-5 shadow-[0_5px_0_#111111]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5b5b5b]">
                How the session works
              </p>
              <h3 className="mt-3 font-title text-3xl leading-[1.02] text-[#151515]">
                A live working room with a clear start, practical build time, and room to ask questions.
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#3f3f3f] sm:text-base">
                Join the room, build while the instructor builds, and leave with momentum instead of
                just notes.
              </p>
            </div>

            <div className="grid flex-1 gap-3 sm:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[1.35rem] border-[2px] border-[#111111] bg-[#f7f5ee] p-4 shadow-[0_5px_0_#111111]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5a5a5a]">
                  Workshop flow
                </p>
                <div className="mt-4 space-y-3">
                  {expectationMoments.map((moment) => (
                    <div
                      key={moment.step}
                      className="flex gap-3 border-b border-[#d8d4c7] pb-3 last:border-b-0 last:pb-0"
                    >
                      <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border-[2px] border-[#111111] bg-[#FBBC05] text-[11px] font-bold tracking-[0.14em] text-[#151515]">
                        {moment.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#151515]">{moment.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#3f3f3f]">
                          {moment.copy}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 auto-rows-fr">
                {expectationSignals.map((signal) => (
                  <article
                    key={signal.label}
                    className="rounded-[1.35rem] border-[2px] border-[#111111] bg-[#f7f5ee] p-4 shadow-[0_5px_0_#111111]"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5a5a5a]">
                      {signal.label}
                    </p>
                    <p className="mt-3 font-title text-[1.95rem] leading-[0.95] text-[#151515]">
                      {signal.value}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#3f3f3f]">{signal.copy}</p>
                  </article>
                ))}

                <div className="rounded-[1.35rem] border-[2px] border-[#111111] bg-[#151515] p-4 text-white shadow-[0_5px_0_#111111]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
                    The vibe
                  </p>
                  <p className="mt-3 font-title text-[1.65rem] leading-[1.02]">
                    Less watching. More building with the room.
                  </p>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border-[2px] border-[#111111] bg-[#f7f5ee] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#1f1f1f] shadow-[0_4px_0_#111111]">
              <Users className="size-3.5 text-[#4285F4]" />
              Live demos, checkpoints, and open chat from start to finish
            </div>
          </div>
        </div>

        <div
          data-reveal="right"
          style={{
            background: "linear-gradient(135deg, #3a3a3a 0%, #323232 52%, #3b3b3b 100%)",
          }}
          className="relative overflow-hidden rounded-[2rem] border-[2px] border-[#111111] p-5 text-white shadow-[0_8px_0_#111111,0_28px_52px_rgba(17,17,17,0.16)] md:p-6 lg:h-[43rem]"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.04),transparent)]" />

          <div className="relative flex h-full flex-col">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b7c6e0]">
                Inside the workshops
              </p>
              <h2 className="mt-2 font-title text-3xl leading-[1.02] text-white md:text-[2.35rem]">
                You will explore AI, cloud, and Google tools while building alongside the instructors.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#e2e2e2] md:text-base">
                The goal here is to show what the workshop experience feels like before someone
                picks a session below.
              </p>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {flowCards.map((card, index) => {
                const Icon = card.icon;

                return (
                  <article
                    key={card.title}
                    className="h-full rounded-[1.5rem] border border-[#5c5c5c] bg-[#444444] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-[#818181] bg-[#383838] px-3 text-xs font-bold tracking-[0.1em] text-white">
                        0{index + 1}
                      </span>
                      <Icon className="size-11 shrink-0" />
                    </div>

                    <h3 className="mt-4 text-base font-semibold leading-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#ededed]">{card.copy}</p>
                  </article>
                );
              })}
            </div>

            <div className="mt-auto space-y-4 pt-5">
              <div className="rounded-[1.35rem] border border-[#5c5c5c] bg-[#444444] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d6d6d6]">
                  Topics you will run into
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full border border-[#727272] bg-[#383838] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#727272] bg-white/6 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f1f1f1]">
                <Sparkles className="size-3.5 text-[#FBBC05]" />
                Follow along with free credits, live guidance, and community support
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContextStrip;
