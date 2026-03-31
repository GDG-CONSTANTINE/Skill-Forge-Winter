"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, Globe, SlidersHorizontal, UserRound } from "lucide-react";
import { CSSProperties, useMemo, useState } from "react";

import SessionDialog from "@/components/join-session/session-dialog";
import workshops from "@/data/workshops";
import useGetWorkshopState from "@/hooks/useGetWorkshopState";
import {
  formatWorkshopDateRange,
  getSeatInfo,
  getWorkshopStatus,
  isRegistrationOpen,
} from "@/lib/helper";
import { statusLabelMap, statusStyleMap, topicAccent } from "@/lib/workshopPresentation";
import { WorkshopTopic, workshopType } from "@/types/workshop";

function WorkshopCard({
  workshop,
  registrations,
  cta,
}: {
  workshop: workshopType;
  registrations: number;
  cta: React.ReactNode;
}) {
  const seatInfo = getSeatInfo(workshop, registrations);
  const status = getWorkshopStatus(workshop, registrations);
  const isOpen = isRegistrationOpen(workshop, registrations);

  return (
    <article className="event-card flex h-full flex-col">
      <div className="flex items-start justify-between gap-3">
        <span
          className="inline-flex items-center rounded-full border border-[#d7d7cc] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#151515]"
          style={{ backgroundColor: topicAccent[workshop.topic] }}
        >
          {workshop.topic}
        </span>
        <span className={`status-pill ${statusStyleMap[status]}`}>{statusLabelMap[status]}</span>
      </div>

      <div className="mt-4 flex-1">
        <h3 className="font-title text-2xl leading-tight text-[#151515]">{workshop.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#4b4b4b]">{workshop.subtitle}</p>

        <div className="mt-4 grid gap-2 text-sm text-[#3f3f3f]">
          <p className="inline-flex items-center gap-2">
            <CalendarDays className="size-4 text-[#5f87f4]" />
            {formatWorkshopDateRange(workshop.startAt, workshop.endAt)}
          </p>
          <p className="inline-flex items-center gap-2">
            <Globe className="size-4 text-[#5f87f4]" />
            Online session
          </p>
          <p className="inline-flex items-center gap-2">
            <UserRound className="size-4 text-[#5f87f4]" />
            {workshop.instructor.name}
          </p>
        </div>
      </div>

      <div className="surface-soft mt-5 p-3">
        <div className="mb-2 flex items-center justify-between gap-3 text-xs font-semibold text-[#414141]">
          <span>{seatInfo.registered} registered</span>
          <span>{seatInfo.remaining} seats left</span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-[#e3e1d8]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853] transition-all duration-500"
            style={{ width: `${seatInfo.fillPercent}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        {cta}
        {!isOpen ? <span className="text-xs font-medium text-[#6a6a6a]">Join Discord for updates</span> : null}
      </div>
    </article>
  );
}

function Cards() {
  const { getWorkshopState } = useGetWorkshopState();
  const [activeTopic, setActiveTopic] = useState<WorkshopTopic | "All">("All");
  const [selectedWorkshop, setSelectedWorkshop] = useState<workshopType | null>(null);

  const topics = useMemo(
    () => ["All", ...new Set(workshops.map((workshop) => workshop.topic))] as (WorkshopTopic | "All")[],
    []
  );

  const filteredWorkshops = useMemo(
    () =>
      activeTopic === "All"
        ? workshops
        : workshops.filter((workshop) => workshop.topic === activeTopic),
    [activeTopic]
  );

  return (
    <section id="workshops" className="space-y-5 md:space-y-6">
      <div data-reveal="up" className="surface-card p-5 md:p-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#4b4b4b]">
            <SlidersHorizontal className="size-3.5" />
            Filter by topic
          </p>
          <h2 className="mt-2 font-title text-3xl text-[#151515] md:text-4xl">Choose a workshop</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4b4b4b] md:text-base">
            Pick a topic to narrow the list, then open the full workshop details before registering.
          </p>
        </div>

        <div className="mt-5 flex snap-x gap-2 overflow-x-auto pb-1">
          {topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setActiveTopic(topic)}
              className={`filter-chip whitespace-nowrap ${activeTopic === topic ? "filter-chip-active" : ""}`}
            >
              {topic === "All" ? "All sessions" : topic}
            </button>
          ))}
        </div>
      </div>

      {filteredWorkshops.length === 0 ? (
        <div data-reveal="up" className="surface-card px-4 py-10 text-center text-sm text-[#3f3f3f]">
          No workshops match the current topic filter.
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredWorkshops.map((workshop, index) => {
            const registrations = getWorkshopState(workshop.id);

            return (
              <div
                key={workshop.id}
                data-reveal="up"
                style={{ "--reveal-delay": `${Math.min(index * 70, 280)}ms` } as CSSProperties}
                className="h-full"
              >
                <div className="md:hidden">
                  <WorkshopCard
                    workshop={workshop}
                    registrations={registrations}
                    cta={
                      <Link
                        href={`/workshops/${workshop.slug}`}
                        className="action-primary inline-flex h-11 w-full items-center justify-center gap-2 px-4 text-sm font-semibold"
                      >
                        See Details
                        <ArrowUpRight className="size-4" />
                      </Link>
                    }
                  />
                </div>

                <div className="hidden md:block">
                  <WorkshopCard
                    workshop={workshop}
                    registrations={registrations}
                    cta={
                      <button
                        type="button"
                        onClick={() => setSelectedWorkshop(workshop)}
                        className="action-primary inline-flex h-11 w-full items-center justify-center gap-2 px-4 text-sm font-semibold"
                      >
                        See Details
                        <ArrowUpRight className="size-4" />
                      </button>
                    }
                  />
                </div>
              </div>
            );
          })}
          </div>
          <SessionDialog
            session={selectedWorkshop}
            open={Boolean(selectedWorkshop)}
            onClose={() => setSelectedWorkshop(null)}
          />
        </>
      )}
    </section>
  );
}

export default Cards;
