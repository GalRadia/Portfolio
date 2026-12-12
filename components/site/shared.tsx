// Data and visuals shared by the three design prototypes. Server-only (reads the filesystem).
import { readFileSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { ReactNode } from "react";
import { clsx } from "clsx";
import { notFound } from "next/navigation";
import { getCaseStudy, getCaseStudySlugs } from "@/lib/posts";
import { projects, type Project } from "@/lib/projects";
import { skillGroups } from "@/lib/skills";
import type { Bar } from "@/components/visuals/BarChart";
import { Cap2CookLoop } from "@/components/usage/Cap2CookLoop";
import { ReceiptoLoop } from "@/components/usage/ReceiptoLoop";
import { SchedulerLoop } from "@/components/usage/SchedulerLoop";

export const isLive = (p: Project) => p.links.some((link) => link.kind === "live");
export const statusOf = (p: Project) => (isLive(p) ? "Live" : "Open source");
export const primaryLink = (p: Project) => p.links[0];

/** The single strongest number per project: its first metric. */
export const headline = (p: Project) => p.metrics[0];

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9#+]/g, "");

/** Does a skill name (e.g. "Node.js / Express") show up in a project's tech list? */
function usesSkill(project: Project, skill: string) {
  const names = skill.split(" / ").map(norm).filter(Boolean);
  return project.tech.some((tech) => {
    const t = norm(tech);
    // Short names ("C", "Go") must match exactly, or "C" would match "Capacitor".
    return names.some((n) => n === t || (Math.min(n.length, t.length) > 2 && (t.startsWith(n) || n.startsWith(t))));
  });
}

/** Skill groups with the projects that actually ship them. */
export function skillMatrix(projects: Project[]) {
  return skillGroups.map((group) => ({
    ...group,
    shippedIn: projects.filter((p) => group.skills.some((s) => usesSkill(p, s))),
  }));
}

/** How many projects use each technology, for the home-page chart. */
export function techFrequency(projects: Project[], limit = 7): Bar[] {
  const counts = new Map<string, number>();
  for (const p of projects)
    for (const tech of p.tech) {
      const key = tech.replace(/ v?\d+$/, ""); // "React 19" counts as React
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
  return [...counts]
    .filter(([, n]) => n > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([label, value]) => ({ label, value }));
}

/** The "## " headings of a case study, for a table of contents. */
export function caseStudyHeadings(slug: string) {
  const file = readFileSync(path.join(process.cwd(), "content", "case-studies", `${slug}.mdx`), "utf8");
  return [...file.matchAll(/^## (.+)$/gm)].map((m) => ({ text: m[1], id: slugify(m[1]) }));
}

export const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Plain text of MDX heading children, for ids. */
export const textOf = (node: ReactNode): string =>
  typeof node === "string" || typeof node === "number"
    ? String(node)
    : Array.isArray(node)
      ? node.map(textOf).join("")
      : "";

/**
 * The best picture each project has, composed for a card: with `live`, the app
 * in use; otherwise landscape screenshots in a browser frame, phone screenshots
 * side by side, and illustrations centred on a tint.
 */
export function ProjectVisual({
  project,
  className,
  priority,
  chrome = true,
  live = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  /** Draw browser and phone frames. */
  chrome?: boolean;
  /** Show the app in use: a scripted loop, or the real recording where one exists. */
  live?: boolean;
}) {
  const shell = clsx("relative overflow-hidden", className);

  if (live) {
    if (project.slug === "receipto") return <ReceiptoLoop className={className} />;
    if (project.slug === "cap2cook") return <Cap2CookLoop className={className} />;
    if (project.slug === "artificial-scheduler") return <SchedulerLoop className={className} />;
    if (project.slug === "job-hunt-focus") {
      return (
        <div className={clsx(shell, "visual-tint flex items-center justify-center p-[5%]")}>
          <div className="w-full overflow-hidden rounded-lg bg-white shadow-[0_18px_40px_-18px_rgba(15,30,61,0.45)] ring-1 ring-black/10">
            <div className="flex gap-1.5 border-b border-black/5 bg-[#f3f4f6] px-3 py-2" aria-hidden="true">
              <span className="size-2 rounded-full bg-black/15" />
              <span className="size-2 rounded-full bg-black/15" />
              <span className="size-2 rounded-full bg-black/15" />
            </div>
            <div className="relative aspect-[1568/759]">
              {/* A real screen recording of the extension. */}
              <Image src={project.image.src} alt={project.image.alt} fill unoptimized priority={priority} className="object-contain" />
            </div>
          </div>
        </div>
      );
    }
  }

  if (project.slug === "job-hunt-focus") {
    return (
      <div className={clsx(shell, "visual-tint flex items-end justify-center px-[7%] pt-[7%]")}>
        <div className={clsx("w-full overflow-hidden bg-white", chrome && "rounded-t-lg shadow-[0_8px_30px_-12px_rgba(15,30,61,0.35)] ring-1 ring-black/5")}>
          {chrome && (
            <div className="flex gap-1.5 border-b border-black/5 bg-[#f3f4f6] px-3 py-2" aria-hidden="true">
              <span className="size-2 rounded-full bg-black/15" />
              <span className="size-2 rounded-full bg-black/15" />
              <span className="size-2 rounded-full bg-black/15" />
            </div>
          )}
          <div className="relative aspect-[16/10]">
            <Image
              src="/images/job-hunt-focus/2-tracker.png"
              alt="Job-Hunt Focus application tracker, with statuses from Saved to Offer"
              fill
              priority={priority}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === "receipto" && project.gallery) {
    const [a, b] = project.gallery;
    return (
      <div className={clsx(shell, "visual-tint flex items-end justify-center gap-[4%]")}>
        {[a, b].map((shot, i) => (
          <div
            key={shot.src}
            className={clsx(
              "relative aspect-[9/19] h-[92%] shrink-0 overflow-hidden bg-white",
              chrome && "rounded-t-[1.4rem] shadow-[0_8px_30px_-12px_rgba(15,30,61,0.35)] ring-[5px] ring-[#1b2233]",
              i === 1 && "translate-y-[8%]"
            )}
          >
            <Image src={shot.src} alt={shot.alt} fill priority={priority} sizes="(min-width: 1024px) 20vw, 40vw" className="object-cover object-top" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={clsx(shell, "visual-tint flex items-center justify-center p-[8%]")}>
      <div className="relative h-full w-full">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 40vw, 80vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}

export function caseStudyParams() {
  const slugs = getCaseStudySlugs();
  return projects.filter((p) => slugs.includes(p.slug)).map((p) => ({ slug: p.slug }));
}

/** The project, its MDX body and the project after it; 404s on an unknown slug. */
export async function loadCaseStudy(slug: string) {
  const index = projects.findIndex((entry) => entry.slug === slug);
  const Body = await getCaseStudy(slug);
  if (index === -1 || !Body) notFound();
  return { project: projects[index], Body, next: projects[(index + 1) % projects.length] };
}

/** The project's own app icon. Decorative: the title next to it names the project. */
export function AppIcon({ project, size }: { project: Project; size: number }) {
  return <Image src={project.icon} alt="" width={size} height={size} className="shrink-0 rounded-[22%]" />;
}
