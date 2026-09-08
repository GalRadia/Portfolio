import { contact } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border px-5 py-5">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[11px] text-muted">
        <span>
          <span className="text-accent">$</span> © {year} Gal Radia · built with Next.js and
          Tailwind CSS
        </span>
        <span className="flex items-center gap-4">
          <span className="hidden sm:inline">press ? for keys</span>
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            github.com/galradia
          </a>
        </span>
      </div>
    </footer>
  );
}
