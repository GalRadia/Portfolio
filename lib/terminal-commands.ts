import { aboutParagraphs, contact, hero } from "@/lib/content";
import { projects } from "@/lib/projects";
import { sections } from "@/lib/sections";
import { skillGroups } from "@/lib/skills";

export type TerminalLine = {
  kind: "in" | "out" | "err" | "dim" | "accent";
  text: string;
};

export type CommandResult = {
  lines: TerminalLine[];
  clear?: boolean;
  /** Section id to scroll to after printing. */
  navigate?: string;
  /** External URL to open after printing. */
  open?: string;
};

const out = (text: string): TerminalLine => ({ kind: "out", text });
const dim = (text: string): TerminalLine => ({ kind: "dim", text });
const err = (text: string): TerminalLine => ({ kind: "err", text });
const accent = (text: string): TerminalLine => ({ kind: "accent", text });

const HELP: [string, string][] = [
  ["help", "this list"],
  ["whoami", "who is typing"],
  ["ls", "list files"],
  ["ls projects", "list projects with taglines"],
  ["cat about.md", "the long version"],
  ["cat skills.json", "everything I work with"],
  ["open <project>", "jump to a project"],
  ["cd <section>", "jump to a section"],
  ["contact", "how to reach me"],
  ["clear", "wipe the scrollback"],
];

const FILES = ["about.md", "skills.json", "contact.txt", "projects/"];

function pad(value: string, width: number) {
  return value.length >= width ? value : value + " ".repeat(width - value.length);
}

export function runCommand(raw: string): CommandResult {
  const input = raw.trim();
  if (!input) return { lines: [] };

  const [command, ...rest] = input.split(/\s+/);
  const argument = rest.join(" ").toLowerCase();
  const name = command.toLowerCase();

  switch (name) {
    case "help":
      return {
        lines: [
          dim("available commands"),
          ...HELP.map(([key, description]) => out(`  ${pad(key, 16)}${description}`)),
        ],
      };

    case "whoami":
      return {
        lines: [out(hero.name), dim(hero.role), out(hero.pitch)],
      };

    case "ls":
      if (argument.startsWith("projects")) {
        return {
          lines: projects.map((project) =>
            out(`  ${pad(project.slug, 22)}${project.tagline}`)
          ),
        };
      }
      if (argument) return { lines: [err(`ls: ${argument}: no such directory`)] };
      return { lines: [out(`  ${FILES.join("   ")}`)] };

    case "cat": {
      if (argument === "about.md") {
        return { lines: aboutParagraphs.flatMap((paragraph) => [out(paragraph), out("")]) };
      }
      if (argument === "skills.json") {
        return {
          lines: [
            out("{"),
            ...skillGroups.map((group) =>
              out(
                `  "${group.label.toLowerCase().replace(/ & /g, "_")}": [${group.skills
                  .map((skill) => `"${skill}"`)
                  .join(", ")}],`
              )
            ),
            out("}"),
          ],
        };
      }
      if (argument === "contact.txt") return runCommand("contact");
      if (!argument) return { lines: [err("cat: missing file operand")] };
      return { lines: [err(`cat: ${argument}: no such file`)] };
    }

    case "open": {
      const project = projects.find((entry) => entry.slug === argument);
      if (!project) {
        return {
          lines: [
            err(`open: ${argument || "<project>"}: unknown project`),
            dim(`try: ${projects.map((entry) => entry.slug).join(", ")}`),
          ],
        };
      }
      const live = project.links.find((link) => link.kind === "live");
      return {
        lines: [dim(`opening ${project.slug}...`)],
        navigate: project.slug,
        open: live?.href,
      };
    }

    case "cd":
    case "goto": {
      const target = argument.replace(/^[~/]+/, "").replace(/\/$/, "") || "top";
      const section = sections.find(
        (entry) => entry.label === target || entry.id === target
      );
      if (!section) return { lines: [err(`cd: ${argument}: no such section`)] };
      return { lines: [], navigate: section.id };
    }

    case "contact":
      return {
        lines: [
          out(`  ${pad("email", 12)}${contact.email}`),
          out(`  ${pad("github", 12)}${contact.github}`),
          out(`  ${pad("linkedin", 12)}${contact.linkedin}`),
        ],
      };

    case "pwd":
      return { lines: [out("/home/gal")] };

    case "echo":
      return { lines: [out(rest.join(" "))] };

    case "date":
      return { lines: [out(new Date().toString())] };

    case "clear":
      return { lines: [], clear: true };

    case "sudo":
      return { lines: [err("sudo: gal is not in the sudoers file. This incident has been logged.")] };

    case "vim":
    case "vi":
      return { lines: [dim("you're in vim now. good luck. (kidding - type clear)")] };

    case "exit":
      return { lines: [dim("there is no exit. try cd contact.")] };

    default:
      return {
        lines: [
          err(`command not found: ${command}`),
          dim("try 'help'"),
        ],
      };
  }
}

export const bootSequence: { input: string; lines: TerminalLine[] }[] = [
  {
    input: "whoami",
    lines: [out(hero.name), dim(hero.role), accent("type 'help' to look around")],
  },
];
