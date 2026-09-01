export type SkillGroup = {
  label: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    skills: [
      "React",
      "TypeScript",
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
    label: "Mobile",
    skills: ["Capacitor", "Android", "Native camera & auth integration"],
  },
  {
    label: "Backend",
    skills: ["ASP.NET Core", "FastAPI", "EF Core", "Clean Architecture"],
  },
  {
    label: "Data & AI",
    skills: [
      "PostgreSQL",
      "Supabase",
      "Firebase (Firestore / Auth / Storage)",
      "Google Gemini",
      "Google Cloud Vision OCR",
    ],
  },
  {
    label: "Infra & Tooling",
    skills: ["Docker", "Google Cloud Run", "Turborepo / pnpm workspaces"],
  },
];
