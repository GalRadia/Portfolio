export type SkillGroup = {
  label: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["C#", "Java", "Python", "TypeScript", "C / C++", "MIPS Assembly"],
  },
  {
    label: "Backend & APIs",
    skills: [
      "ASP.NET Core",
      "FastAPI",
      "Node.js / Express",
      "NestJS",
      "RESTful API design",
      "Entity Framework Core",
      "Clean Architecture",
    ],
  },
  {
    label: "Frontend",
    skills: [
      "React",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Radix UI / shadcn",
      "TanStack Query",
      "Zustand",
      "Recharts",
    ],
  },
  {
    label: "Data",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firestore",
      "LINQ",
      "DB design & performance tuning",
    ],
  },
  {
    label: "AI & Agents",
    skills: [
      "Google Gemini API",
      "Google Cloud Vision API",
      "LLM pipeline design",
      "Prompt & schema design",
      "Tool / function calling",
      "OCR & vision models",
      "Claude Code",
      "Ollama (self-hosted LLMs)",
    ],
  },
  {
    label: "Cloud & Infra",
    skills: [
      "Firebase",
      "Supabase",
      "Docker / Docker Compose",
      "Google Cloud Run",
      "Vercel",
    ],
  },
  {
    label: "Mobile",
    skills: ["Android development (Java)", "Android SDK", "Capacitor", "Native camera & auth integration"],
  },
  {
    label: "Tools & Auth",
    skills: [
      "JWT",
      "OAuth 2.0",
      "Git",
      "Linux / eBPF",
      "Wireshark",
      "Turborepo / pnpm workspaces",
    ],
  },
];
