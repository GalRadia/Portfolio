import Link from "next/link";
import { contact, hero } from "@/lib/content";
import { GithubIcon, LinkedinIcon } from "@/components/icons/BrandIcons";


const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/blog", label: "Blog" },
  { href: "/#about", label: "About" },
];

export function Masthead() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight text-foreground">
          Gal Radia
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] text-copy md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={`mailto:${contact.email}`}
          className="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-white hover:bg-accent"
        >
          Get in touch
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {hero.name}, {hero.role}
        </p>
        <div className="flex items-center gap-5">
          <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-foreground">
            <GithubIcon size={18} />
          </a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-foreground">
            <LinkedinIcon size={18} />
          </a>
          <a href={`mailto:${contact.email}`} className="hover:text-foreground">
            {contact.email}
          </a>
        </div>
      </div>
    </footer>
  );
}

/** Section heading: serif title with a short standfirst, under a heavy rule that draws in. */
export function SectionHead({ title, lede, as: Tag = "h2" }: { title: string; lede?: string; as?: "h1" | "h2" }) {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_1.4fr] md:gap-10">
      <span aria-hidden="true" className="reveal-rule mb-2 block h-0.5 bg-foreground md:col-span-2" />
      <Tag className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{title}</Tag>
      {lede && <p className="max-w-[60ch] text-[17px] leading-relaxed text-copy md:pt-2">{lede}</p>}
    </div>
  );
}
