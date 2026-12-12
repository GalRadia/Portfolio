import { hero } from "@/lib/content";
import { ogCard } from "@/lib/og";
import { projects } from "@/lib/projects";

export const alt = "Gal Radia - Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard({
    kicker: hero.role,
    title: hero.name,
    footer: projects.map((project) => project.title).join("   "),
  });
}
