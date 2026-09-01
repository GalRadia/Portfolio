import { contact } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
        <p>© {year} Gal Radia. Built with Next.js &amp; Tailwind CSS.</p>
        <a href={contact.github} target="_blank" rel="noreferrer" className="hover:text-foreground">
          github.com/galradia
        </a>
      </div>
    </footer>
  );
}
