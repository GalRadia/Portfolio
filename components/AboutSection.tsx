import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { aboutFacts, aboutParagraphs } from "@/lib/content";

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeading eyebrow="About" title="Who I am" />
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3">
          <ScrollReveal delay={0.1} className="space-y-5 md:col-span-2">
            {aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <dl className="space-y-4 rounded-2xl border border-border bg-surface p-6">
              {aboutFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-wide text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
