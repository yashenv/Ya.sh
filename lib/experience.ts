export type Role = {
  company: string;
  position: string;
  points: string[];
  location: string;
  type: string;
  skills: string[];
  url: string;
  start: string;
  end: string | null;
};

/** Newest first. `end: null` means the role is current. */
export const roles: Role[] = [
  {
    company: "Aftershoot",
    position: "Platform Intern",
    points: ["Building infra to compete with industry giant valued at $107 billion."],
    location: "Hybrid",
    type: "Intern",
    skills: ["Go", "Rust", "Github workflows", "Terraform"],
    url: "https://aftershoot.com",
    start: "2026-03",
    end: null,
  },
  {
    company: "Auraverse.club",
    position: "Full Stack GenAI intern",
    points: [
      "Designed and integrated LLM-powered modules for marketing creative generation, internal document QA, and analytics summarisation, enhancing product automation and intelligence.",
      "Optimised API performance by reducing response time by 90% using Go concurrency (goroutines and channels), improving system efficiency.",
      "Worked with GCP for deployment, implemented CI/CD pipelines and Nginx configurations for smooth releases.",
    ],
    location: "Remote",
    type: "Intern",
    skills: ["Go", "LLMs", "GenAI", "GCP", "CI/CD", "Nginx", "Docker"],
    url: "https://auraverse.club",
    start: "2025-07",
    end: "2026-01",
  },
  {
    company: "Nikosta.in",
    position: "Full Stack Developer Intern",
    points: [
      "Built REST APIs in Go for client app, including user auth and event ticketing.",
      "Developed WebSocket-based group chats for event attendees at event ticketing platform.",
      "Contributed to frontend fixes for Nikosta's website and client portals.",
    ],
    location: "Remote",
    type: "Full-time",
    skills: ["Go", "Next.js", "WebSockets", "AWS", "Docker"],
    url: "https://nikosta.in",
    start: "2025-01",
    end: "2025-03",
  },
];
