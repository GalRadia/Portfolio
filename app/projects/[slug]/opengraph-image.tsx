import { ogCard } from "@/lib/og";
import { getCaseStudySlugs } from "@/lib/posts";
import { projects } from "@/lib/projects";

export const alt = "Case study by Gal Radia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  const footer = project
    ? project.metrics.map((metric) => `${metric.value} ${metric.label}`).slice(0, 2).join(", ")
    : "galradia.com";
  return ogCard({
    kicker: "Case study",
    title: project ? `${project.title}: ${project.tagline}` : "Case study",
    footer,
  });
}
