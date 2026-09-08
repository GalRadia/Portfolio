import { Panel, PanelBar, SectionMarker } from "@/components/ui/primitives";
import { aboutFacts, aboutParagraphs } from "@/lib/content";

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionMarker index="01" title="about" meta="cat about.md" />

        <div className="mt-10 grid gap-10 md:grid-cols-[1.5fr_1fr]">
          <div className="max-w-2xl space-y-4 font-sans text-[15px] leading-relaxed text-muted">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          <Panel className="h-fit">
            <PanelBar label="facts" status={`${aboutFacts.length} entries`} />
            <dl className="divide-y divide-border/60">
              {aboutFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid gap-x-3 gap-y-0.5 px-4 py-2.5 text-xs sm:grid-cols-[6.5rem_1fr]"
                >
                  <dt className="text-muted">{fact.label.toLowerCase()}</dt>
                  <dd className="leading-relaxed text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Panel>
        </div>
      </div>
    </section>
  );
}
