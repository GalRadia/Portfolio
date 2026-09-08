export type Section = {
  id: string;
  /** Lowercase label used in the status bar, palette, and terminal. */
  label: string;
  /** Two-digit marker printed beside each section heading. */
  index: string;
  /** Second key of the `g` chord, e.g. `g p` jumps to projects. */
  key: string;
};

export const sections: Section[] = [
  { id: "top", label: "home", index: "00", key: "h" },
  { id: "about", label: "about", index: "01", key: "a" },
  { id: "projects", label: "projects", index: "02", key: "p" },
  { id: "skills", label: "skills", index: "03", key: "s" },
  { id: "contact", label: "contact", index: "04", key: "c" },
];

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ block: "start" });
}
