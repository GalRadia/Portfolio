import { ogCard } from "@/lib/og";
import { formatDate, getPost, getPosts } from "@/lib/posts";

export const alt = "Blog post by Gal Radia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = await getPost(slug);
  const title = entry?.post.title ?? "Writing";
  const footer = entry
    ? `${formatDate(entry.post.date)}, ${entry.post.readMinutes} min read`
    : "galradia.com";
  return ogCard({ kicker: "Writing by Gal Radia", title, footer });
}
