"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { contact, hero } from "@/lib/content";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Hero() {
  return (
    <section
      id="top"
      className="glow-radial relative flex min-h-[85vh] items-center px-6 pt-20"
    >
      <motion.div
        className="mx-auto max-w-5xl"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="font-mono text-xs uppercase tracking-[0.2em] text-accent"
        >
          Hi, I&apos;m
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-4 font-display text-5xl font-semibold tracking-tight text-foreground sm:text-7xl"
        >
          {hero.name}
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-4 max-w-2xl text-xl text-muted sm:text-2xl"
        >
          {hero.role}
        </motion.p>
        <motion.p variants={item} className="mt-4 max-w-xl text-base text-muted">
          {hero.pitch}
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            View Projects
            <ArrowRight size={16} />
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
        </motion.div>
      </motion.div>
    </section>
  );
}
