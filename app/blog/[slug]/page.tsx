import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleFooter } from "@/components/ArticleFooter";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { formatDate, getPost, getPosts } from "@/lib/posts";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPosts()).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const entry = await getPost(slug);
  if (!entry) return {};
  const { post } = entry;
  return {
    title: `${post.title} - Gal Radia`,
    description: post.summary,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPost({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const entry = await getPost(slug);
  if (!entry) notFound();
  const { post, Body } = entry;

  return (
    <main id="main" className="px-6 pb-20 pt-10">
      <article className="mx-auto max-w-3xl">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.summary,
            datePublished: post.date,
            keywords: post.tags.join(", "),
            url: `https://www.galradia.io/blog/${slug}`,
            author: { "@type": "Person", name: "Gal Radia", url: "https://www.galradia.io" },
          }}
        />
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/blog" className="hover:text-foreground">Writing</Link>
        </nav>
        <header className="mt-8 border-b-2 border-foreground pb-8">
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-xl leading-relaxed text-copy">{post.summary}</p>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{post.readMinutes} min read</span>
            <span>{post.tags.join(", ")}</span>
            {post.draft && <span className="font-medium text-miss">Draft, hidden in production</span>}
          </p>
        </header>

        <div className="case-body">
          <Body />
        </div>

        <ArticleFooter backHref="/blog" backLabel="All posts" topic={post.title} />
      </article>
    </main>
  );
}
