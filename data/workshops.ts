import { workshopType } from "@/types/workshop";
import fallbackAvatar from "@/assets/pic.png";

export const BUILD_WITH_AI_EVENT = {
  name: "Build with AI Constantine",
  chapter: "Google Developer Groups Constantine",
  dateRange: "Schedule to be announced",
  venue: "Online sessions",
  city: "Constantine",
  discordInvite:
    process.env.NEXT_PUBLIC_DISCORD_INVITE ?? "https://discord.gg/gdg",
  callToAction: "Build practical AI projects with GDG community Members and Google Developers Experts.",
};

const workshops: workshopType[] = [
  {
    id: "gemini-studio-bootcamp",
    slug: "gemini-studio-bootcamp",
    title: "Gemini API Bootcamp",
    subtitle: "From prompt ideas to production-ready flows",
    description:
      "Design and evaluate prompt workflows with Gemini, then wire them into a polished web experience with streaming responses, guardrails, and fallback logic.",
    topic: "Gemini",
    format: "Online",
    startAt: null,
    endAt: null,
    location: "Online session",
    capacity: 90,
    discordInvite: BUILD_WITH_AI_EVENT.discordInvite,
    tags: ["Gemini API", "Prompt Engineering", "Evaluation"],
    agenda: [
      "Prompt design patterns that reduce hallucinations",
      "Streaming completions with Next.js",
      "Evaluation checklist before shipping",
    ],
    outcomes: [
      "A reusable prompt + response architecture",
      "Hands-on Gemini integration starter",
      "Quality checklist for real-world launch",
    ],
    prerequisites: [
      "Basic JavaScript",
      "Laptop with Node.js installed",
      "Google account for AI Studio",
    ],
    instructor: {
      name: "Asma Merabet",
      role: "AI Engineer & Google Developer Expert in AI",
      photo: fallbackAvatar,
      bio: "AI researcher and engineering mentor focused on practical, explainable systems.",
      socialUrl: "https://gdg.community.dev/u/m6gcga/",
    },
  },
  {
    id: "adk-multi-agent-lab",
    slug: "adk-multi-agent-lab",
    title: "Agentic Systems with ADK",
    subtitle: "Build multi-agent assistants that can plan and execute",
    description:
      "Move beyond single prompts by orchestrating specialized agents for research, decision-making, and execution with Google's Agent Development Kit.",
    topic: "Agents",
    format: "Online",
    startAt: null,
    endAt: null,
    location: "Online session",
    capacity: 70,
    discordInvite: BUILD_WITH_AI_EVENT.discordInvite,
    tags: ["ADK", "Multi-agent", "Tooling"],
    agenda: [
      "Agent roles and memory strategy",
      "Tool calling and orchestration",
      "Observability and debugging tactics",
    ],
    outcomes: [
      "A modular multi-agent project skeleton",
      "Execution tracing and debugging workflow",
      "Best practices for agent reliability",
    ],
    prerequisites: [
      "Python basics",
      "Familiarity with APIs",
      "A GitHub account",
    ],
    instructor: {
      name: "Amel Sellami",
      role: "Research Engineer, InstaDeep · GDE in ML",
      photo: fallbackAvatar,
      bio: "Builds production ML systems and mentors teams on agent architecture.",
      socialUrl: "https://gdg.community.dev/u/mbdypt/",
    },
  },
  {
    id: "vertex-rag-in-practice",
    slug: "vertex-rag-in-practice",
    title: "Vertex AI RAG in Practice",
    subtitle: "Grounded generation with your own knowledge base",
    description:
      "Create a retrieval-augmented generation pipeline with embeddings, chunking strategy, and evaluation metrics to keep answers trustworthy.",
    topic: "Cloud",
    format: "Online",
    startAt: null,
    endAt: null,
    location: "Online session",
    capacity: 180,
    discordInvite: BUILD_WITH_AI_EVENT.discordInvite,
    tags: ["Vertex AI", "RAG", "Embeddings"],
    agenda: [
      "Data preparation and chunking strategy",
      "Embedding + vector retrieval pipeline",
      "Grounded answer evaluation",
    ],
    outcomes: [
      "End-to-end RAG architecture",
      "Metrics to measure relevance and faithfulness",
      "Production checklist for cloud deployment",
    ],
    prerequisites: ["Google Cloud account", "Backend basics", "Laptop"],
    instructor: {
      name: "Gbemisola Esho",
      role: "Cloud Security Engineer · Google Developer Expert",
      photo: fallbackAvatar,
      bio: "Helps teams deploy secure and scalable cloud-native AI applications.",
      socialUrl: "https://gdg.community.dev/u/m9qzg6/",
    },
  },
  {
    id: "firebase-ai-starter-kit",
    slug: "firebase-ai-starter-kit",
    title: "Firebase AI App Sprint",
    subtitle: "Ship fast with GenAI features and auth",
    description:
      "Prototype an AI-powered app end-to-end with Firebase Auth, Firestore, and serverless functions, then instrument it for analytics.",
    topic: "Apps",
    format: "Online",
    startAt: null,
    endAt: null,
    location: "Online session",
    capacity: 60,
    discordInvite: BUILD_WITH_AI_EVENT.discordInvite,
    tags: ["Firebase", "Auth", "Firestore"],
    agenda: [
      "Architecture for AI-first apps",
      "Authentication and role-aware access",
      "Deploying and monitoring usage",
    ],
    outcomes: [
      "A deployable Firebase app template",
      "Secure auth + data access patterns",
      "Usage tracking baseline",
    ],
    prerequisites: ["JavaScript basics", "Firebase account", "Laptop"],
    instructor: {
      name: "Mouad Amireche",
      role: "Backend Engineer",
      photo: fallbackAvatar,
      bio: "Designs reliable backend systems and teaches practical architecture patterns.",
    },
  },
  {
    id: "responsible-ai-playbook",
    slug: "responsible-ai-playbook",
    title: "Responsible AI Playbook",
    subtitle: "Safety, bias, and explainability for real products",
    description:
      "Implement practical safeguards around model behavior, evaluate fairness risks, and set up human-in-the-loop review before release.",
    topic: "Responsible AI",
    format: "Online",
    startAt: null,
    endAt: null,
    location: "Online session",
    capacity: 110,
    discordInvite: BUILD_WITH_AI_EVENT.discordInvite,
    tags: ["Safety", "Evaluation", "Governance"],
    agenda: [
      "Risk framing and threat modeling",
      "Bias and fairness evaluation",
      "Human review and escalation policy",
    ],
    outcomes: [
      "Responsible AI checklist",
      "Policy-ready evaluation notes",
      "Workflow for continuous monitoring",
    ],
    prerequisites: ["No advanced math required", "Interest in AI governance"],
    instructor: {
      name: "Abd eldjallil Meskali",
      role: "Product Engineer & Community Organizer",
      photo: fallbackAvatar,
      bio: "Bridges product design and engineering execution for community-driven tech events.",
    },
  },
  {
    id: "community-demo-day",
    slug: "community-demo-day",
    title: "Build with AI Demo Day",
    subtitle: "Present what you built and get expert feedback",
    description:
      "Showcase projects, pitch improvements, and get actionable feedback from mentors on technical quality, user experience, and launch strategy.",
    topic: "Apps",
    format: "Online",
    startAt: null,
    endAt: null,
    location: "Online session",
    capacity: 150,
    discordInvite: BUILD_WITH_AI_EVENT.discordInvite,
    tags: ["Showcase", "Feedback", "Community"],
    agenda: [
      "Lightning demos",
      "Mentor feedback rounds",
      "Roadmap planning for next milestone",
    ],
    outcomes: [
      "Structured feedback on your project",
      "A clear post-event roadmap",
      "Connections with contributors and mentors",
    ],
    prerequisites: ["An MVP or prototype", "2-minute demo script"],
    instructor: {
      name: "Build with AI Mentors Panel",
      role: "GDG Leads, GDEs, and Industry Practitioners",
      photo: fallbackAvatar,
      bio: "A mixed panel focused on helping participants ship practical AI products.",
    },
  },
];

export const workshopIndex = new Map(workshops.map((workshop) => [workshop.id, workshop]));
export const workshopSlugIndex = new Map(workshops.map((workshop) => [workshop.slug, workshop]));

export default workshops;
