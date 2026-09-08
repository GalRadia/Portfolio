import { Panel, PanelBar, SectionMarker } from "@/components/ui/primitives";
import { skillGroups } from "@/lib/skills";

export function SkillsSection() {
  const total = skillGroups.reduce((count, group) => count + group.skills.length, 0);

  return (
    <section id="skills" className="relative z-10 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionMarker index="03" title="skills" meta="cat skills.json" />

        <Panel className="mt-10">
          <PanelBar label="skills.json" status={`${total} entries`} />
          <dl className="divide-y divide-border/60">
            {skillGroups.map((group) => (
              <div
                key={group.label}
                className="grid gap-x-6 gap-y-1 px-4 py-3 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="text-xs text-accent/85">{group.label.toLowerCase()}</dt>
                <dd className="text-xs leading-relaxed text-muted">
                  {group.skills.map((skill, index) => (
                    <span key={skill}>
                      {index > 0 && <span className="text-border-hover"> · </span>}
                      {skill}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </section>
  );
}
