import Image from "next/image";
import { clsx } from "clsx";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { TechBadge } from "@/components/TechBadge";
import { ProjectGallery } from "@/components/ProjectGallery";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors hover:border-border-hover">
      <div className="relative aspect-video w-full overflow-hidden bg-background">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-semibold text-foreground">
          {project.title}
        </h3>
        <p
          className={clsx(
            "mt-1 text-sm font-medium",
            project.accent === "receipto" ? "text-accent-receipto" : "text-accent-cap2cook"
          )}
        >
          {project.tagline}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2 text-sm text-muted">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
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
