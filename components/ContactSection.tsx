import { FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { Control, KeyCap, SectionMarker } from "@/components/ui/primitives";
import { contact } from "@/lib/content";

export function ContactSection() {
  return (
    <section id="contact" className="relative z-10 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionMarker index="04" title="contact" meta={contact.email} />

        <div className="mt-10 max-w-2xl">
          <p className="text-2xl text-foreground sm:text-3xl">Let&apos;s build something</p>
          <p className="mt-3 font-sans text-[15px] text-muted">
            Building something? My inbox is open.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Control href={`mailto:${contact.email}`} tone="accent" icon={<Mail size={14} />}>
              mail me
            </Control>
            <Control href={contact.github} external icon={<GithubIcon size={14} />}>
              github
            </Control>
            {contact.linkedin && (
              <Control href={contact.linkedin} external icon={<LinkedinIcon size={14} />}>
                linkedin
              </Control>
            )}
            {contact.resumeUrl && (
              <Control href={contact.resumeUrl} external icon={<FileText size={14} />}>
                resume
              </Control>
            )}
          </div>

          <p className="mt-6 flex flex-wrap items-center gap-1.5 text-xs text-muted">
            or press <KeyCap>⌘</KeyCap>
            <KeyCap>K</KeyCap> and run
            <span className="text-foreground">copy email</span>
          </p>
        </div>
      </div>
    </section>
  );
}
