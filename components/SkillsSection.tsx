import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadge } from "@/components/TechBadge";
import { skillGroups } from "@/lib/skills";

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-border/60 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeading eyebrow="Skills" title="What I work with" />
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <ScrollReveal key={group.label} delay={index * 0.06}>
              <h3 className="font-mono text-xs uppercase tracking-wide text-muted">
                {group.label}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <TechBadge key={skill} label={skill} />
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
