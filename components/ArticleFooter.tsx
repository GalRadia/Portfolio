import Link from "next/link";
import { contact } from "@/lib/content";

/** Closing block for posts and case studies: a hiring line, email, and a way back. */
export function ArticleFooter({ backHref, backLabel }: { backHref: string; backLabel: string }) {
  return (
    <footer className="mt-16 border-t-2 border-foreground pt-6">
      <p className="font-display text-xl font-semibold text-foreground">Hiring, or building something similar?</p>
      <p className="mt-2 text-copy">I&apos;m open to full-time software engineering roles in Israel or remote.</p>
      <div className="mt-6 flex flex-wrap items-center gap-3 text-[15px] font-medium">
        <a href={`mailto:${contact.email}`} className="rounded-md bg-accent px-4 py-2.5 text-white hover:bg-foreground">
          Email Gal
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
