import { WorkshopStatus } from "@/lib/helper";
import { WorkshopTopic } from "@/types/workshop";

export const topicAccent: Record<WorkshopTopic, string> = {
  Gemini: "#dfeafe",
  Agents: "#ffe4dd",
  Cloud: "#e1f3e7",
  Apps: "#fff2c7",
  "Responsible AI": "#eee5ff",
};

export const statusStyleMap: Record<WorkshopStatus, string> = {
  open: "bg-[#e8f8ed] border-[#b8e7c6]",
  "almost-full": "bg-[#fff7df] border-[#f5de95]",
  full: "bg-[#ffeae5] border-[#f6b2a1]",
  live: "bg-[#e9f2ff] border-[#b8d0fb]",
  ended: "bg-[#efefef] border-[#d6d6d6]",
};

export const statusLabelMap: Record<WorkshopStatus, string> = {
  open: "Open",
  "almost-full": "Almost Full",
  full: "Full",
  live: "Live",
  ended: "Ended",
};
