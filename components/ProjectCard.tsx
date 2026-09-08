import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProjectDemo } from "@/components/demos/ProjectDemo";
import { hasDemo } from "@/lib/demos";
import { Control, Panel, PanelBar } from "@/components/ui/primitives";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project, index }: { project: Project; index: string }) {
  return (
    <article id={project.slug} className="scroll-mt-20">
      <Panel>
        <PanelBar
          index={index}
          label={project.title}
          statusTone={project.comingSoon ? "muted" : "accent"}
          status={
            <span className="flex items-center gap-3">
              {project.note && <span className="hidden text-muted sm:inline">{project.note}</span>}
              <span>{project.comingSoon ? "in progress" : "shipped"}</span>
            </span>
          }
        />

        <div className="p-4 sm:p-6">
          <p className="text-lg text-accent sm:text-xl">{project.tagline}</p>
          <p className="mt-3 max-w-3xl font-sans text-sm leading-relaxed text-muted">
            {project.description}
          </p>

          <div className="mt-6">
            {hasDemo(project.slug) ? (
              <ProjectDemo slug={project.slug} />
            ) : (
              <div className="relative aspect-video w-full overflow-hidden border border-border bg-background">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 768px) 70vw, 100vw"
                  className="object-contain"
                />
              </div>
            )}
          </div>

          {project.gallery && <ProjectGallery images={project.gallery} />}

          <ul className="mt-6 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-xs leading-relaxed text-muted">
                <span aria-hidden="true" className="text-accent/60">
                  ▸
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[11px] leading-relaxed text-muted/80">
            {project.tech.map((tech, techIndex) => (
              <span key={tech}>
                {techIndex > 0 && <span className="text-border-hover"> · </span>}
                {tech}
              </span>
            ))}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-5">
            {project.links.map((link) => (
              <Control
                key={link.href}
                href={link.href}
                external
                icon={
                  link.kind === "live" ? <ArrowUpRight size={13} /> : <GithubIcon size={13} />
                }
              >
                {link.label.toLowerCase()}
              </Control>
            ))}
            {project.comingSoon && (
              <span className="px-1 text-xs text-muted">live link coming soon</span>
            )}
          </div>
        </div>
      </Panel>
    </article>
  );
}
