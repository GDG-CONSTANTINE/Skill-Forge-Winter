import { workshopType } from "@/types/workshop";

export type WorkshopStatus = "open" | "almost-full" | "full" | "live" | "ended";

export function formatWorkshopDateRange(
  startAt?: string | null,
  endAt?: string | null,
  locale = "en-US"
) {
  if (!startAt || !endAt) {
    return "Schedule to be announced";
  }

  const start = new Date(startAt);
  const end = new Date(endAt);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return "Schedule to be announced";
  }

  const datePart = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(start);

  const startTime = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(start);

  const endTime = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
  }).format(end);

  return `${datePart} · ${startTime} - ${endTime}`;
}

export function getSeatInfo(workshop: workshopType, registrationsCount: number) {
  const registered = Math.max(0, registrationsCount);
  const remaining = Math.max(0, workshop.capacity - registered);
  const fillPercent = Math.min(100, Math.round((registered / workshop.capacity) * 100));

  return {
    capacity: workshop.capacity,
    registered,
    remaining,
    fillPercent,
  };
}

export function getWorkshopStatus(
  workshop: workshopType,
  registrationsCount: number,
  now = new Date()
): WorkshopStatus {
  const seatInfo = getSeatInfo(workshop, registrationsCount);

  if (workshop.startAt && workshop.endAt) {
    const startAt = new Date(workshop.startAt);
    const endAt = new Date(workshop.endAt);

    if (!Number.isNaN(startAt.getTime()) && !Number.isNaN(endAt.getTime())) {
      if (now >= endAt) return "ended";
      if (now >= startAt) return "live";
    }
  }

  if (seatInfo.remaining <= 0) return "full";
  if (seatInfo.fillPercent >= 85) return "almost-full";

  return "open";
}

export function hasWorkshopStarted(workshop: workshopType, now = new Date()) {
  if (!workshop.startAt) {
    return false;
  }

  const startAt = new Date(workshop.startAt);
  if (Number.isNaN(startAt.getTime())) {
    return false;
  }

  return now >= startAt;
}

export function isRegistrationOpen(
  workshop: workshopType,
  registrationsCount: number,
  now = new Date()
) {
  const status = getWorkshopStatus(workshop, registrationsCount, now);
  return status === "open" || status === "almost-full";
}
