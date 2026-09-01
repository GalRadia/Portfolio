import Image from "next/image";
import { clsx } from "clsx";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { TechBadge } from "@/components/TechBadge";
import { ProjectGallery } from "@/components/ProjectGallery";
import type { Project } from "@/lib/projects";

const taglineClasses = {
  cap2cook: "text-accent-cap2cook",
  receipto: "text-accent-receipto",
  scheduler: "text-accent-scheduler",
} as const;

const bulletClasses = {
  cap2cook: "bg-accent-cap2cook",
  receipto: "bg-accent-receipto",
  scheduler: "bg-accent-scheduler",
} as const;

export function ProjectCard({ project }: { project: Project }) {
  const wide = project.wide === true;

  return (
    <article
      className={clsx(
        "group overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-hover",
        wide ? "flex flex-col md:flex-row" : "flex h-full flex-col"
      )}
    >
      <div
        className={clsx(
          "relative overflow-hidden bg-background",
          wide
            ? "aspect-[4/3] w-full shrink-0 p-4 sm:aspect-[16/9] md:aspect-auto md:w-[38%] md:self-stretch md:p-6"
            : "aspect-video w-full"
        )}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className={clsx(
            "transition-transform duration-500 group-hover:scale-105",
            wide ? "object-contain" : "object-cover"
          )}
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-display text-2xl font-semibold text-foreground">
            {project.title}
          </h3>
          {project.note && (
            <span className="font-mono text-[11px] text-muted">{project.note}</span>
          )}
        </div>
        <p className={clsx("mt-1 text-sm font-medium", taglineClasses[project.accent])}>
          {project.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className={clsx("mt-4 space-y-1.5", wide && "sm:columns-2 sm:gap-6")}>
          {project.features.map((feature) => (
            <li
              key={feature}
              className={clsx("flex gap-2 text-sm text-muted", wide && "break-inside-avoid")}
            >
              <span
                className={clsx(
                  "mt-1.5 h-1 w-1 shrink-0 rounded-full",
                  bulletClasses[project.accent]
                )}
              />
              {feature}
            </li>
          ))}
        </ul>

        {project.gallery && <ProjectGallery images={project.gallery} />}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <TechBadge key={tech} label={tech} variant={project.accent} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface-hover"
            >
              {link.kind === "live" ? <ArrowUpRight size={14} /> : <GithubIcon size={14} />}
              {link.label}
            </a>
          ))}
          {project.comingSoon && (
            <span className="inline-flex items-center rounded-full border border-border px-3.5 py-1.5 text-sm text-muted">
              Live demo coming soon
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
