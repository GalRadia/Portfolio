import type { MetadataRoute } from "next";
import { getCaseStudySlugs, getPosts } from "@/lib/posts";

const SITE = "https://www.galradia.io";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getPosts()).filter((post) => !post.draft);
  return [
    { url: SITE },
    { url: `${SITE}/blog` },
    ...posts.map((post) => ({ url: `${SITE}/blog/${post.slug}`, lastModified: post.date })),
    ...getCaseStudySlugs().map((slug) => ({ url: `${SITE}/projects/${slug}` })),
  ];
}
