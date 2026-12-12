export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "github";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  /** What it is, in a few words: "Chrome extension". */
  kind: string;
  /** The app's own icon, copied from its repo. */
  icon: string;
  description: string;
  features: string[];
  /** Two or three hard numbers a skimmer can take away. */
  metrics: { value: string; label: string }[];
  tech: string[];
  links: ProjectLink[];
  comingSoon?: boolean;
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
    icon: "/images/cap2cook/icon.png",
    title: "Cap2Cook",
    tagline: "Paste a link. Get a cookable recipe.",
    kind: "Web and Android app",
    description:
      "Turns a recipe buried in an Instagram post, a Facebook post, or any recipe site into a clean, structured, cookable format. A layered pipeline reads structured page data first, falls back to a printer-friendly parse, then hands the hard cases to an LLM. One codebase ships as the website and a native Android app. Hebrew-first and RTL by default, with an always-dark Cook Mode for use at the stove.",
    features: [
      "Scrapes Instagram, Facebook, and general recipe sites, tailored per platform",
      "Falls back through JSON-LD, printer page, then LLM, balancing cost and accuracy",
      "Swaps AI provider freely: Gemini or self-hosted Ollama",
      "Ships web and native Android from one codebase via Capacitor",
      "Runs Hebrew-first on an RTL-native design system",
      "Includes an always-dark Cook Mode with built-in timers",
    ],
    metrics: [
      { value: "3 tiers", label: "before paying for an LLM" },
      { value: "3 / 3", label: "identical runs on the pinned model" },
      { value: "512 MB", label: "container, headless Chrome included" },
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
    links: [
      { label: "Try it yourself", href: "https://cap2cook.com", kind: "live" },
    ],
    image: {
      src: "/images/cap2cook/cover.png",
      alt: "Cap2Cook logo: a chef hat on a red tile, with the line: save recipes from any site, Instagram and Facebook",
    },
  },
  {
    slug: "receipto",
    icon: "/images/receipto/icon.png",
    title: "Receipto",
    tagline: "Snap a receipt. See where your money goes.",
    kind: "Web and Android app",
    description:
      "Turns a photo of a paper receipt into an editable record: shop, date, line items, discounts, total. Gemini Flash-Lite and Cloud Vision OCR read it in about 4 seconds. Nothing saves automatically, every read lands in a review step first. Past that it tracks spending by category, month, shop, and day of week. Fully bilingual Hebrew and English, tuned for Israeli receipts.",
    features: [
      "Reads receipts with Gemini Flash-Lite plus Cloud Vision OCR in ~4s",
      "Routes every AI read through an editable review step before saving",
      "Searches down to the line item across every scanned receipt",
      "Charts spending by category, month, shop, and day of week",
      "Runs fully bilingual in Hebrew and English, RTL-correct",
      "Hands data back on demand: CSV export and full account deletion",
    ],
    metrics: [
      { value: "~4s", label: "per receipt" },
      { value: "~$1.89", label: "per 1,000 scans" },
      { value: "2 min → 4s", label: "vs. the self-hosted first version" },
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
      "Google Gemini",
      "Cloud Vision OCR",
      "Cloud Run",
    ],
    links: [
      { label: "Try it yourself", href: "https://receipto-app.com", kind: "live" },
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
    icon: "/images/artificial-scheduler/icon.svg",
    title: "Artificial Scheduler",
    tagline: "Machine learning that reprioritizes Linux processes in real time.",
    kind: "Linux systems and ML",
    description:
      "Watches processes as they start and exit, predicts how long each one runs, and rewrites its nice value before it competes for CPU. eBPF programs on the kernel tracepoints capture events at low overhead. Each binary gets fingerprinted by ELF section sizes, memory, and I/O, then XGBoost predicts turnaround time and K-means assigns a priority class. Every decision logs to SQLite for retraining. Cuts average turnaround time by over 5%.",
    features: [
      "Monitors process exec and exit through eBPF tracepoints at low overhead",
      "Predicts turnaround time with XGBoost before a process competes for CPU",
      "Assigns a priority class with K-means, mapped to nice ranges",
      "Fingerprints binaries by ELF section sizes, memory, and I/O",
      "Logs every prediction and outcome to SQLite for retraining",
      "Cuts average turnaround time by over 5% against baseline",
    ],
    metrics: [
      { value: "82.7%", label: "of predictions within ±15%" },
      { value: ">5%", label: "lower average turnaround" },
      { value: "5,149", label: "recorded runs to train on" },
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
  {
    slug: "job-hunt-focus",
    icon: "/images/job-hunt-focus/icon.png",
    title: "Job-Hunt Focus",
    tagline: "A Chrome extension that keeps a job search focused and organized.",
    kind: "Chrome extension",
    description:
      "Focus sessions that block distractions, plus a full application tracker, in one extension. During a session, a single declarativeNetRequest rule blocks the sites you choose, or everything except job sites. Jobs save from any tab in one click, move through Saved, Applied, Interview and Offer, and get re-checked in the background for closed postings. It also reads recruiter emails to update statuses. No server, no account, no analytics: everything stays in chrome.storage on your machine.",
    features: [
      "Blocks distractions only while a focus session runs, with a block list or job sites only",
      "Saves a job from the popup, the right-click menu, or Alt+Shift+S",
      "Tracks every application from Saved to Offer, with notes and interview reminders",
      "Re-checks watched postings in the background and flags the closed ones",
      "Updates statuses from recruiter emails, in English and Hebrew",
      "Imports and exports CSV, with Excel-safe output",
    ],
    metrics: [
      { value: "Live", label: "on the Chrome Web Store" },
      { value: "0", label: "servers, accounts or trackers" },
      { value: "1 click", label: "to save a job from any tab" },
    ],
    tech: [
      "TypeScript",
      "Chrome Manifest V3",
      "declarativeNetRequest",
      "chrome.storage",
      "chrome.alarms",
      "node:test",
      "Puppeteer",
      "GitHub Actions",
      "Workload Identity Federation",
    ],
    links: [
      {
        label: "Chrome Web Store",
        href: "https://chromewebstore.google.com/detail/bjfgpakkikmnobjddimjhlaadmidboak",
        kind: "live",
      },
      { label: "GitHub", href: "https://github.com/GalRadia/job-hunt-focus", kind: "github" },
    ],
    image: {
      src: "/images/job-hunt-focus/demo.gif",
      alt: "Job-Hunt Focus popup: a 25-minute focus timer, daily goal progress, and a job to-do list",
    },
    gallery: [
      { src: "/images/job-hunt-focus/2-tracker.png", alt: "Application tracker table with statuses from Saved to Offer" },
      { src: "/images/job-hunt-focus/3-blocked.png", alt: "Blocked-site page showing time left and the next to-dos" },
      { src: "/images/job-hunt-focus/1-focus.png", alt: "Popup with the focus timer and daily goal" },
      { src: "/images/job-hunt-focus/5-jobs.png", alt: "Saved jobs list in the popup" },
    ],
  },
];
