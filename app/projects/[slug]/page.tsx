import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AppIcon, ProjectVisual, caseStudyParams, loadCaseStudy, statusOf } from "@/components/site/shared";
import { ContactCard } from "@/components/site/ContactCard";
import { Lightbox } from "@/components/site/Lightbox";
import { TLDR } from "@/components/visuals/TLDR";
import { projects } from "@/lib/projects";

export const dynamicParams = false;
export const generateStaticParams = caseStudyParams;

const mdx = {
  TLDR: (props: Parameters<typeof TLDR>[0]) => <TLDR {...props} title="Executive summary" />,
};

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} case study - Gal Radia`,
    description: project.tagline,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function CaseStudy({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const { project, Body, next } = await loadCaseStudy(slug);

  const facts = [
    { label: "Type", value: project.kind },
    { label: "Status", value: statusOf(project) },
    { label: "Stack", value: project.tech.slice(0, 6).join(", ") + (project.tech.length > 6 ? ` and ${project.tech.length - 6} more` : "") },
    ...(project.note ? [{ label: "Team", value: project.note }] : []),
  ];

  return (
    <main id="main">
      <header className="mx-auto max-w-6xl px-6 pt-10">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href={"/#work"} className="hover:text-foreground">Selected work</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span className="text-foreground">{project.title}</span>
        </nav>
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-[15px] font-medium text-accent">Case study</p>
            <h1 className="mt-3 flex items-center gap-4 font-display text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
              <AppIcon project={project} size={60} />
              {project.title}
            </h1>
          </div>
          <p className="text-xl leading-relaxed text-copy">{project.tagline}</p>
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-6xl px-6">
        <ProjectVisual project={project} live className="aspect-[4/3] rounded-lg ring-1 ring-border sm:aspect-[21/9]" priority />
      </div>

      {/* At a glance: facts and key results as one ruled table band */}
      <section aria-label="At a glance" className="mx-auto mt-12 max-w-6xl px-6">
        <div className="grid gap-10 border-y-2 border-foreground py-8 lg:grid-cols-[1fr_1.2fr]">
          <dl className="space-y-3 text-[15px]">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[5.5rem_1fr] gap-4">
                <dt className="text-muted">{f.label}</dt>
                <dd className="text-foreground">{f.value}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[5.5rem_1fr] gap-4">
              <dt className="text-muted">Links</dt>
              <dd className="flex flex-wrap gap-x-5 gap-y-1">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-accent hover:underline">
                    {link.label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </dd>
            </div>
          </dl>
          <dl className="grid grid-cols-3 gap-6">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col-reverse justify-end border-l border-border pl-5">
                <dt className="mt-2 text-sm leading-snug text-muted">{m.label}</dt>
                <dd className="font-display text-2xl font-semibold tabular-nums text-foreground sm:text-3xl">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <article className="case-body mx-auto max-w-3xl px-6 pb-8">
        <Body components={mdx} />
      </article>

      {project.gallery && (
        <section className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="border-t-2 border-foreground pt-5 font-display text-2xl font-semibold text-foreground">Screens</h2>
          <p className="mt-2 text-sm text-muted">Select a screen to see it full size.</p>
          <Lightbox images={project.gallery} className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4" thumbClassName="aspect-[4/5]" />
        </section>
      )}

      <nav aria-label="Next case study" className="mx-auto max-w-6xl px-6 pb-10 pt-6">
        <Link href={`/projects/${next.slug}`} className="group grid items-center gap-6 rounded-lg bg-surface p-6 sm:grid-cols-[1fr_14rem]">
          <div>
            <p className="text-sm text-muted">Next case study</p>
            <p className="mt-1 flex items-center gap-3 font-display text-3xl font-semibold text-foreground group-hover:text-accent">
              <AppIcon project={next} size={36} />
              {next.title}
            </p>
            <p className="mt-2 text-copy">{next.tagline}</p>
          </div>
          <ProjectVisual project={next} chrome={false} className="hidden aspect-[16/10] rounded-md sm:flex" />
        </Link>
      </nav>

      <ContactCard project={project.title} />
    </main>
  );
}
