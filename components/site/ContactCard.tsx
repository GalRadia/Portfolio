import { contact, hero } from "@/lib/content";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { CalendarDays } from "lucide-react";

/** Closing contact card for a case study: who to talk to about this project, and how. */
export function ContactCard({ project }: { project: string }) {
  const schedule =
    contact.scheduleUrl ||
    `mailto:${contact.email}?subject=${encodeURIComponent(`Call about ${project}`)}&body=${encodeURIComponent("Hi Gal, I'd like to schedule a call. Times that work for me:")}`;
  const external = schedule.startsWith("http");
  return (
    <section aria-labelledby="contact-card" className="mx-auto max-w-6xl px-6 pb-20">
      <div className="grid gap-8 rounded-lg bg-foreground p-8 text-white md:grid-cols-[1fr_auto] md:items-end md:p-10">
        <div>
          <p className="text-sm text-white/70">
            {hero.name}, {hero.role}
          </p>
          <h2 id="contact-card" className="mt-2 font-display text-3xl font-semibold tracking-tight">
            Questions about {project}, or a role to talk about?
          </h2>
          <p className="mt-3 max-w-[56ch] text-white/75">
            I&apos;m open to full-time software engineering roles in Israel or remote, and happy to walk through how this was built.
          </p>
          <p className="mt-4 text-white/90">{contact.email}</p>
        </div>
        <div className="flex flex-wrap gap-3 text-[15px] font-medium">
          <a
            href={schedule}
            {...(external && { target: "_blank", rel: "noreferrer" })}
            className="flex items-center gap-2 rounded-md bg-white px-5 py-3 text-foreground hover:bg-accent hover:text-white"
          >
            <CalendarDays size={16} aria-hidden="true" /> Schedule a call
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-md border border-white/35 px-5 py-3 hover:border-white">
            <LinkedinIcon /> LinkedIn
          </a>
          <a href={contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-md border border-white/35 px-5 py-3 hover:border-white">
            <GithubIcon /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
