export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "github";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  tech: string[];
  accent: "cap2cook" | "receipto" | "scheduler";
  links: ProjectLink[];
  comingSoon?: boolean;
  /** Renders full-width, image beside the copy instead of above it. */
  wide?: boolean;
  /** Shown under the title, e.g. for co-authored work. */
  note?: string;
  image: {
    src: string;
    alt: string;
  };
  gallery?: {
    src: string;
    alt: string;
  }[];
};

export const projects: Project[] = [
  {
    slug: "cap2cook",
    title: "Cap2Cook",
    tagline: "Paste a link. Get a cookable recipe.",
    description:
      "Cap2Cook turns a recipe buried in an Instagram post, a Facebook post, or any recipe website into a clean, structured, cookable format — no more scrolling past a life story to find the ingredient list. A layered extraction pipeline tries structured page data first, falls back to a printer-friendly parse, and finally an LLM (Gemini or a self-hosted Ollama model) for the hard cases, keeping it both fast and cheap. One codebase ships as both the website and a native Android app via Capacitor. It's Hebrew-first and RTL by default, with a dedicated always-dark Cook Mode with built-in timers for actually using it at the stove.",
    features: [
      "Multi-source scraping tailored per platform (Instagram / Facebook / general web)",
      "JSON-LD → printer-page → LLM fallback pipeline for cost & accuracy",
      "Swappable AI provider — Gemini or self-hosted Ollama",
      "One codebase → web app + native Android via Capacitor",
      "Hebrew-first, RTL-native \"Shuk\" design system",
      "Always-dark Cook Mode with built-in timers",
    ],
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Framer Motion",
      "TanStack Query",
      "Zustand",
      "Capacitor",
      "ASP.NET Core",
      "EF Core",
      "PostgreSQL",
      "Supabase",
      "Google Gemini",
      "Ollama",
      "PuppeteerSharp",
      "Turborepo",
    ],
    accent: "cap2cook",
    links: [
      { label: "Live Demo", href: "https://cap2cook.com", kind: "live" },
      { label: "GitHub", href: "https://github.com/galradia/cap2cook", kind: "github" },
    ],
    image: {
      src: "/images/cap2cook/hero.png",
      alt: "Cap2Cook app hero artwork",
    },
  },
  {
    slug: "receipto",
    title: "Receipto",
    tagline: "Snap a receipt. See where your money goes.",
    description:
      "Receipto turns a photo of a paper receipt into an editable, structured record — shop, date, every line item, discounts, total — using Gemini 2.5 Flash-Lite alongside Google Cloud Vision OCR, in about 4 seconds per receipt. Nothing saves automatically: every AI read lands in an editable review step first, because even a confident model gets a line item wrong sometimes. Past that, it's a real expense tracker — spending analytics by category, month, shop, and day of week, item-level search across every receipt you've scanned, and CSV export or full account deletion when you want your data out. Fully bilingual (Hebrew/English, RTL-correct) and tuned specifically for Israeli receipts and shop formats. Ships as a web app and, from the same codebase, a native Android app via Capacitor.",
    features: [
      "AI receipt scanning — Gemini 2.5 Flash-Lite + Cloud Vision OCR, ~4s per receipt",
      "Mandatory editable review step before anything saves",
      "Item-level search across every scanned receipt",
      "Spending analytics dashboard — category, month, shop, day of week",
      "Full Hebrew + English localization, RTL, tuned for Israeli receipts",
      "Data ownership — CSV export and full account/data deletion",
    ],
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "shadcn/ui",
      "Radix UI",
      "Recharts",
      "i18next",
      "Capacitor",
      "Firebase",
      "Python",
      "FastAPI",
      "Google Gemini 2.5",
      "Cloud Vision OCR",
      "Cloud Run",
    ],
    accent: "receipto",
    comingSoon: true,
    links: [
      { label: "GitHub — Web", href: "https://github.com/galradia/receipto-web", kind: "github" },
      {
        label: "GitHub — Analysis Service",
        href: "https://github.com/galradia/receipto-analysis-service",
        kind: "github",
      },
    ],
    image: {
      src: "/images/receipto/feature-graphic.png",
      alt: "Receipto feature graphic",
    },
    gallery: [
      { src: "/images/receipto/screenshot-1.jpg", alt: "Receipto app screenshot 1" },
      { src: "/images/receipto/screenshot-2.jpg", alt: "Receipto app screenshot 2" },
      { src: "/images/receipto/screenshot-3.jpg", alt: "Receipto app screenshot 3" },
      { src: "/images/receipto/screenshot-4.jpg", alt: "Receipto app screenshot 4" },
    ],
  },
  {
    slug: "artificial-scheduler",
    title: "Artificial Scheduler",
    tagline: "Machine learning that reprioritizes Linux processes in real time.",
    description:
      "A scheduling daemon that watches processes as they start and exit, predicts how long each one will run, and rewrites its nice value before it competes for CPU. eBPF programs attached to the kernel's sched_process_exec and sched_process_exit tracepoints capture events with minimal overhead, then each binary is fingerprinted — ELF section sizes, memory footprint, I/O counters — and fed to an XGBoost regressor for turnaround-time prediction and a K-means model for priority class. Every decision and outcome is logged to SQLite so the models can be retrained on real workloads. Across multi-workload testing it cut average turnaround time by over 5% against an unmodified baseline.",
    features: [
      "eBPF tracepoint monitoring via BCC — process exec/exit captured at low overhead",
      "XGBoost regressor predicts turnaround time before a process competes for CPU",
      "K-means clustering assigns a priority class mapped to nice ranges",
      "ELF binary analysis — section sizes used as model features alongside memory & I/O",
      "SQLite logging of every prediction and outcome for model retraining",
      "Measured >5% average turnaround-time improvement over baseline",
    ],
    tech: [
      "Python",
      "C",
      "eBPF / BCC",
      "XGBoost",
      "scikit-learn",
      "K-means",
      "pandas",
      "NumPy",
      "SQLite",
      "psutil",
      "Linux kernel",
    ],
    accent: "scheduler",
    wide: true,
    note: "Built with Ziv Shamli",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/galradia/Artificial_Scheduler",
        kind: "github",
      },
    ],
    image: {
      src: "/images/artificial-scheduler/pipeline.svg",
      alt: "Diagram: eBPF observes processes, ML models predict turnaround time, processes are reprioritized by nice value",
    },
  },
];
