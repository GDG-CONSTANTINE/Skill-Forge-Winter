export type WorkshopTopic =
  | "Gemini"
  | "Agents"
  | "Cloud"
  | "Apps"
  | "Responsible AI";

export type WorkshopFormat = "Online" | "In-person" | "Hybrid";

export type workshopType = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  topic: WorkshopTopic;
  format: WorkshopFormat;
  startAt?: string | null;
  endAt?: string | null;
  location: string;
  capacity: number;
  discordInvite: string;
  tags: string[];
  agenda: string[];
  outcomes: string[];
  prerequisites: string[];
  instructor: {
    name: string;
    role: string;
    photo: StaticImageData | string;
    bio: string;
    socialUrl?: string;
  };
};
