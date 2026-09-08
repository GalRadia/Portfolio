import { ProjectCard } from "@/components/ProjectCard";
import { SectionMarker } from "@/components/ui/primitives";
import { projects } from "@/lib/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionMarker index="02" title="projects" meta={`${projects.length} repos`} />

        <div className="mt-10 space-y-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={`02.${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
