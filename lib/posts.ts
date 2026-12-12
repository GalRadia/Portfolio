// Server-only: reads the filesystem.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { MDXComponents } from "mdx/types";
import type { ComponentType } from "react";

/** An MDX body; `components` overrides the global mdx-components map per design. */
export type MdxBody = ComponentType<{ components?: MDXComponents }>;

export type PostMeta = {
  title: string;
  /** ISO date, e.g. 2026-12-15. */
  date: string;
  summary: string;
  tags: string[];
  /** Drafts render in `next dev` only. */
  draft?: boolean;
};

export type Post = PostMeta & { slug: string; readMinutes: number };

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const CASE_DIR = path.join(process.cwd(), "content", "case-studies");

const showDrafts = process.env.NODE_ENV !== "production";

function slugsIn(dir: string) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

function readMinutes(file: string) {
  const words = readFileSync(file, "utf8").split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export async function getPosts(): Promise<Post[]> {
  const posts = await Promise.all(
    slugsIn(BLOG_DIR).map(async (slug) => {
      const { metadata } = (await import(`@/content/blog/${slug}.mdx`)) as { metadata: PostMeta };
      return {
        ...metadata,
        slug,
        readMinutes: readMinutes(path.join(BLOG_DIR, `${slug}.mdx`)),
      };
    })
  );
  return posts
    .filter((post) => showDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string) {
  const post = (await getPosts()).find((entry) => entry.slug === slug);
  if (!post) return null;
  const { default: Body } = (await import(`@/content/blog/${slug}.mdx`)) as {
    default: MdxBody;
  };
  return { post, Body };
}

export function getCaseStudySlugs() {
  return slugsIn(CASE_DIR);
}

export function hasCaseStudy(slug: string) {
  return existsSync(path.join(CASE_DIR, `${slug}.mdx`));
}

export async function getCaseStudy(slug: string) {
  if (!hasCaseStudy(slug)) return null;
  const { default: Body } = (await import(`@/content/case-studies/${slug}.mdx`)) as {
    default: MdxBody;
  };
  return Body;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
