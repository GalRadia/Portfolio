/** Projects that have an interactive demo. Plain module so server components can ask. */
export const demoSlugs = ["cap2cook", "receipto", "artificial-scheduler"] as const;

export type DemoSlug = (typeof demoSlugs)[number];

export function hasDemo(slug: string): slug is DemoSlug {
  return (demoSlugs as readonly string[]).includes(slug);
}
