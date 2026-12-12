import Link from "next/link";
import { formatDate, type Post } from "@/lib/posts";

/** Posts as ruled rows: date, title with summary, read time. Used on home and /blog. */
export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) return <p className="mt-8 text-copy">The first post is on its way.</p>;
  return (
    <ul className="mt-8">
      {posts.map((post) => (
        <li key={post.slug} className="reveal border-b border-border">
          <Link href={`/blog/${post.slug}`} className="group grid gap-2 py-6 md:grid-cols-[10rem_1fr_6rem] md:gap-8">
            <time dateTime={post.date} className="text-sm text-muted">{formatDate(post.date)}</time>
            <div>
              <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-accent">{post.title}</h3>
              <p className="mt-2 max-w-[68ch] leading-relaxed text-copy">{post.summary}</p>
            </div>
            <p className="text-sm text-muted md:text-right">{post.readMinutes} min read</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
