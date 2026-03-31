"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Disc3, Globe, UserRound } from "lucide-react";

import RegistrationForm from "@/components/join-session/form";
import useGetWorkshopState from "@/hooks/useGetWorkshopState";
import {
  formatWorkshopDateRange,
  getSeatInfo,
  getWorkshopStatus,
  isRegistrationOpen,
} from "@/lib/helper";
import { statusLabelMap, statusStyleMap, topicAccent } from "@/lib/workshopPresentation";
import { workshopType } from "@/types/workshop";

function WorkshopDetailContent({
  workshop,
  variant = "modal",
  titleId,
}: {
  workshop: workshopType;
  variant?: "modal" | "page";
  titleId?: string;
}) {
  const { getWorkshopState } = useGetWorkshopState();
  const registrationsCount = getWorkshopState(workshop.id);
  const seatInfo = getSeatInfo(workshop, registrationsCount);
  const status = getWorkshopStatus(workshop, registrationsCount);
  const canRegister = isRegistrationOpen(workshop, registrationsCount);

  return (
    <section className={`space-y-4 ${variant === "page" ? "mx-auto w-full max-w-3xl py-4" : ""}`}>
      {variant === "page" ? (
        <Link
          href="/#workshops"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2f2f2f] transition-colors hover:text-[#111111]"
        >
          <ArrowLeft className="size-4" />
          Back to workshops
        </Link>
      ) : null}

      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span
              className="inline-flex items-center rounded-full border border-[#d7d7cc] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#151515]"
              style={{ backgroundColor: topicAccent[workshop.topic] }}
            >
              {workshop.topic}
            </span>
            <h1 id={titleId} className="mt-3 font-title text-3xl leading-tight text-[#151515] sm:text-4xl">
              {workshop.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4a4a4a] sm:text-base">
              {workshop.subtitle}
            </p>
          </div>

          <span className={`status-pill ${statusStyleMap[status]}`}>{statusLabelMap[status]}</span>
        </div>

        <div className="surface-soft space-y-4 p-4">
          <p className="text-sm leading-relaxed text-[#2f2f2f] sm:text-[15px]">{workshop.description}</p>

          <div className="flex flex-wrap gap-2">
            <span className="detail-meta-pill">
              <CalendarDays className="size-4 text-[#5d5d5d]" />
              {formatWorkshopDateRange(workshop.startAt, workshop.endAt)}
            </span>
            <span className="detail-meta-pill">
              <Globe className="size-4 text-[#5d5d5d]" />
              Online session
            </span>
          </div>
        </div>

        <div className="surface-soft flex items-start gap-3 p-3 sm:items-center sm:p-4">
          <Image
            src={workshop.instructor.photo}
            alt={workshop.instructor.name}
            width={72}
            height={72}
            className="size-14 rounded-full border border-[#d7d7cc] object-cover sm:size-[72px]"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#151515]">{workshop.instructor.name}</p>
            <p className="text-xs text-[#4b4b4b] sm:text-sm">{workshop.instructor.role}</p>
            <p className="mt-1 text-xs leading-relaxed text-[#5b5b5b] sm:text-sm">{workshop.instructor.bio}</p>
            {workshop.instructor.socialUrl ? (
              <a
                href={workshop.instructor.socialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#2054bf] hover:underline"
              >
                <UserRound className="size-3.5" />
                View profile
              </a>
            ) : null}
          </div>
        </div>

        <div className="surface-soft p-3 sm:p-4">
          <div className="mb-2 flex items-center justify-between gap-3 text-xs font-semibold text-[#414141]">
            <span>{seatInfo.registered} registered</span>
            <span>{seatInfo.remaining} seats left</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[#dfdfd5]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] to-[#34A853] transition-all duration-500"
              style={{ width: `${seatInfo.fillPercent}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#525252]">Agenda</p>
          <ul className="mt-3 space-y-2 text-sm text-[#2f2f2f]">
            {workshop.agenda.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="surface-soft p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#525252]">Outcomes</p>
          <ul className="mt-3 space-y-2 text-sm text-[#2f2f2f]">
            {workshop.outcomes.map((item) => (
              <li key={item} className="leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="surface-soft p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.13em] text-[#525252]">Prerequisites</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {workshop.prerequisites.map((item) => (
            <span
              key={item}
              className="rounded-[8px] border border-[#d5d5ca] bg-white px-2.5 py-1.5 text-xs font-medium text-[#2f2f2f]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="surface-card p-4 sm:p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#545454]">Registration</p>
            <h2 className="mt-1 font-title text-2xl text-[#151515]">Reserve your seat</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#4b4b4b]">
              Register now and we will send the community link right after confirmation.
            </p>
          </div>

          <a
            href={workshop.discordInvite}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-[10px] border border-[#d7d7cc] bg-[#f8f8f4] px-3 py-2 text-xs font-semibold text-[#2f2f2f] sm:inline-flex"
          >
            <Disc3 className="size-3.5" />
            Discord
          </a>
        </div>

        {canRegister ? (
          <RegistrationForm workshop={workshop} />
        ) : (
          <div className="surface-soft p-3 text-sm text-[#2f2f2f]">
            Registration is currently closed because this workshop is{" "}
            <strong className="capitalize">{statusLabelMap[status].toLowerCase()}</strong>.
            <a
              href={workshop.discordInvite}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#2054bf] hover:underline"
            >
              <Disc3 className="size-4" />
              Join Discord for updates
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default WorkshopDetailContent;
