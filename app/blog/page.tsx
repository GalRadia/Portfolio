import type { Metadata } from "next";
import { SectionHead } from "@/components/site/Chrome";
import { PostList } from "@/components/site/PostList";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing - Gal Radia",
  description: "Notes on system design, AI pipelines, and the things I learn shipping products.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndex() {
  const posts = await getPosts();
  return (
    <main id="main" className="mx-auto max-w-6xl px-6 pb-20 pt-16">
      <SectionHead
        as="h1"
        title="Writing"
        lede="Design decisions, trade-offs and lessons from the products I build. Mostly backend, AI pipelines, and the occasional trip below the app layer."
      />
      <PostList posts={posts} />
    </main>
  );
}
