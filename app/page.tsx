import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "@/components/site/Chrome";
import { PostList } from "@/components/site/PostList";
import { AppIcon, ProjectVisual, headline, skillMatrix, statusOf, techFrequency } from "@/components/site/shared";
import { BarChart } from "@/components/visuals/BarChart";
import { aboutFacts, aboutParagraphs, contact, hero } from "@/lib/content";
import { getPosts } from "@/lib/posts";
import { projects } from "@/lib/projects";

export default async function Home() {
  const posts = await getPosts();
  const matrix = skillMatrix(projects);
  const [lead, ...rest] = hero.pitch.split(". ");

  return (
    <main id="main">
      {/* Hero: statement left, key figures right */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <p className="text-[15px] font-medium text-accent">{hero.role}</p>
          <h1 className="mt-5 font-display text-[2.6rem] font-semibold leading-[1.08] tracking-tight text-foreground sm:text-6xl">
            {lead}.
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-copy">{rest.join(". ")}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#work" className="rounded-md bg-accent px-5 py-3 text-[15px] font-medium text-white hover:bg-foreground">
              View selected work
            </Link>
            <a href={`mailto:${contact.email}`} className="rounded-md border border-border-hover px-5 py-3 text-[15px] font-medium text-foreground hover:border-foreground">
              Email Gal
            </a>
          </div>
        </div>

        <figure className="self-end">
          <figcaption className="border-b-2 border-foreground pb-2 font-display text-lg font-semibold text-foreground">
            Key figures
          </figcaption>
          <table className="w-full text-left tabular-nums">
            <tbody>
              {projects.map((p) => {
                const m = headline(p);
                return (
                  <tr key={p.slug} className="border-b border-border align-baseline">
                    <th scope="row" className="py-3.5 pr-4 text-sm font-medium text-copy">
                      <span className="flex items-center gap-2">
                        <AppIcon project={p} size={22} />
                        {p.title}
                      </span>
                    </th>
                    <td className="py-3.5 pr-4 font-display text-2xl font-semibold whitespace-nowrap text-foreground">{m.value}</td>
                    <td className="py-3.5 text-sm text-muted">{m.label}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </figure>
      </section>

      {/* Selected work */}
      <section id="work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <SectionHead
          title="Selected work"
          lede="Four products I designed and built end to end, from a Linux scheduler to a Chrome extension. Each one has a case study with the architecture, the trade-offs and the measured results."
        />
        <div className="mt-12 space-y-20">
          {projects.map((p, i) => (
            <article key={p.slug} className={`grid items-center gap-8 lg:gap-14 ${i % 2 ? "lg:grid-cols-[1fr_1.5fr]" : "lg:grid-cols-[1.5fr_1fr]"}`}>
              <div className={`reveal overflow-hidden rounded-lg ring-1 ring-border ${i % 2 ? "lg:order-2" : ""}`}>
                <ProjectVisual project={p} live className="aspect-[16/10]" priority={i === 0} />
              </div>
              <div>
                <div className="flex items-center gap-4">
                  <AppIcon project={p} size={52} />
                  <div>
                    <p className="text-sm text-muted">{p.kind}</p>
                    <h3 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                      <Link href={`/projects/${p.slug}`} className="hover:text-accent">{p.title}</Link>
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-[17px] leading-relaxed text-copy">{p.tagline}</p>
                <dl className="mt-6 divide-y divide-border border-y border-border">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="flex items-baseline justify-between gap-6 py-2.5">
                      <dt className="text-sm text-muted">{m.label}</dt>
                      <dd className="font-semibold tabular-nums text-foreground">{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-medium">
                  <Link href={`/projects/${p.slug}`} className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
                    Read the case study
                  </Link>
                  {p.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-copy hover:text-foreground">
                      {link.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Capabilities: skills matrix */}
      <section id="capabilities" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <SectionHead
          title="Capabilities"
          lede="The tools I work with, and which of the projects above put them into production."
        />
        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b-2 border-foreground text-sm text-foreground">
                <th className="w-44 py-3 pr-6 font-semibold">Area</th>
                <th className="py-3 pr-6 font-semibold">Skills</th>
                <th className="w-56 py-3 font-semibold">Shipped in</th>
              </tr>
            </thead>
            <tbody>
              {matrix.map((group) => (
                <tr key={group.label} className="border-b border-border align-top">
                  <th scope="row" className="py-4 pr-6 text-[15px] font-semibold text-foreground">{group.label}</th>
                  <td className="py-4 pr-6 text-[15px] leading-relaxed text-copy">{group.skills.join(", ")}</td>
                  <td className="py-4 text-sm text-muted">
                    {group.shippedIn.length ? group.shippedIn.map((p) => p.title).join(", ") : "Coursework and freelance"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* By the numbers: one chart, one table */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <SectionHead title="Portfolio at a glance" lede="What the work has in common, and where each project stands today." />
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <BarChart
            title="Technologies used in more than one project"
            bars={techFrequency(projects)}
            max={projects.length}
            note={`Out of ${projects.length} projects. Counted from each project's stack.`}
          />
          <figure className="my-8">
            <figcaption className="text-sm text-foreground">Project overview</figcaption>
            <table className="mt-5 w-full text-left text-[15px]">
              <thead>
                <tr className="border-b-2 border-foreground text-sm">
                  <th className="py-2 pr-4 font-semibold">Project</th>
                  <th className="py-2 pr-4 font-semibold">Type</th>
                  <th className="py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.slug} className="border-b border-border">
                    <td className="py-3 pr-4 font-medium text-foreground">{p.title}</td>
                    <td className="py-3 pr-4 text-copy">{p.kind}</td>
                    <td className="py-3">
                      <span className={`inline-flex items-center gap-1.5 text-sm ${p.links.some((l) => l.kind === "live") ? "text-[#11704f]" : "text-muted"}`}>
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                        {statusOf(p)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        </div>
      </section>

      {/* Writing */}
      <section id="writing" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <SectionHead title="Writing" lede="Notes on the engineering decisions behind the projects." />
        <PostList posts={posts.slice(0, 3)} />
        {posts.length > 3 && (
          <Link href="/blog" className="mt-6 inline-block font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
            All {posts.length} posts
          </Link>
        )}
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <SectionHead title="About" />
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-[17px] leading-[1.75] text-copy">
            {aboutParagraphs.map((para) => (
              <p key={para.slice(0, 24)} className="max-w-[66ch]">{para}</p>
            ))}
          </div>
          <dl className="self-start border-t border-border">
            {aboutFacts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-border py-3 text-[15px]">
                <dt className="text-muted">{fact.label}</dt>
                <dd className="text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Contact band */}
      <section id="contact" className="bg-foreground text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">Hiring for a software role?</h2>
            <p className="mt-3 max-w-[52ch] text-lg text-white/75">
              I&apos;m open to full-time roles in Israel or remote. The fastest way to reach me is email.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${contact.email}`} className="rounded-md bg-white px-5 py-3 font-medium text-foreground hover:bg-accent hover:text-white">
              {contact.email}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-white/35 px-5 py-3 font-medium hover:border-white">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
