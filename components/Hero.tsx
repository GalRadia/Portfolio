import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { HeroTerminal } from "@/components/hero/HeroTerminal";
import { Control, KeyCap } from "@/components/ui/primitives";
import { aboutFacts, contact, hero } from "@/lib/content";

export function Hero() {
  const currently = aboutFacts.find((fact) => fact.label === "Currently");

  return (
    <section
      id="top"
      className="relative z-10 px-5 pt-14 pb-20 md:pt-20 md:pb-28"
    >
      <div
        aria-hidden="true"
        className="glow-radial pointer-events-none absolute inset-x-0 top-0 h-[28rem]"
      />
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-center">
        <div>
          <p className="flex items-center gap-2 text-xs text-muted">
            <span aria-hidden="true" className="text-accent">
              ●
            </span>
            {currently ? currently.value.toLowerCase() : "shipping"}
          </p>
          <h1 className="mt-4 text-4xl tracking-tight text-foreground sm:text-6xl">
            {hero.name}
          </h1>
          <p className="mt-3 text-lg text-muted sm:text-xl">{hero.role}</p>
          <p className="mt-5 max-w-xl font-sans text-[15px] leading-relaxed text-muted">
            {hero.pitch}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Control href="#projects" tone="accent" icon={<ArrowRight size={13} />}>
              view projects
            </Control>
            <Control href={contact.github} external icon={<GithubIcon size={13} />}>
              github
            </Control>
          </div>

          {/* Keyboard-only affordances; the status bar button covers touch. */}
          <p className="mt-6 hidden flex-wrap items-center gap-1.5 text-xs text-muted sm:flex">
            <KeyCap>⌘</KeyCap>
            <KeyCap>K</KeyCap> for commands ·<KeyCap>?</KeyCap> for keys · or use the shell
          </p>
        </div>

        <HeroTerminal />
      </div>
    </section>
  );
}
