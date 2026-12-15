import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { contact, scheduleHref } from "@/lib/content";

/** Closing block for posts: a hiring line, a call to book, and a way back. */
export function ArticleFooter({ backHref, backLabel, topic }: { backHref: string; backLabel: string; topic: string }) {
  const schedule = scheduleHref(topic);
  return (
    <footer className="mt-16 border-t-2 border-foreground pt-6">
      <p className="font-display text-xl font-semibold text-foreground">Hiring, or building something similar?</p>
      <p className="mt-2 text-copy">I&apos;m open to full-time software engineering roles in Israel or remote.</p>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-[15px] font-medium">
        <a
          href={schedule}
          {...(schedule.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
          className="flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-white hover:bg-foreground"
        >
          <CalendarDays size={16} aria-hidden="true" /> Schedule a call
        </a>
        <a href={contact.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-border-hover px-4 py-2.5 text-foreground hover:border-foreground">
          LinkedIn
        </a>
        <Link href={backHref} className="px-2 py-2.5 text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
          {backLabel}
        </Link>
      </div>
    </footer>
  );
}
