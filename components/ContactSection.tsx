import { Mail, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionHeading } from "@/components/SectionHeading";
import { contact } from "@/lib/content";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-border/60 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something"
            align="center"
          />
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Have a project in mind, or just want to talk shop about AI-powered
            products? My inbox is open.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.03]"
            >
              <Mail size={16} />
              {contact.email}
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
            {contact.linkedin && (
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface"
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
            )}
            {contact.resumeUrl && (
              <a
                href={contact.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface"
              >
                <FileText size={16} />
                Resume
              </a>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
