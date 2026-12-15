import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import { BarChart } from "@/components/visuals/BarChart";
import { SystemDiagram } from "@/components/visuals/SystemDiagram";
import { TLDR } from "@/components/visuals/TLDR";
import { LongSilence, MovingDeadline, TimeShift } from "@/components/usage/AcceleratorVisuals";

const components: MDXComponents = {
  BarChart,
  LongSilence,
  MovingDeadline,
  TimeShift,
  TLDR,
  /** A project's animated architecture, from lib/diagrams.ts. */
  Pipeline: ({ slug }: { slug: string }) => <SystemDiagram slug={slug} />,
  h2: ({ children }) => (
    <h2 className="mdx-h2 mt-14 mb-4 scroll-mt-24 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-9 mb-3 font-display text-lg font-semibold text-foreground">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="my-5 max-w-[68ch] text-[17px] leading-[1.75] text-copy">{children}</p>
  ),
  a: ({ href = "", children }: ComponentPropsWithoutRef<"a">) => {
    const external = /^https?:/.test(href);
    return (
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
      >
        {children}
      </a>
    );
  },
  ul: ({ children }) => (
    <ul className="my-5 max-w-[68ch] list-disc space-y-2 pl-6 text-[17px] leading-[1.7] text-copy marker:text-accent">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-5 max-w-[68ch] list-decimal space-y-2 pl-6 text-[17px] leading-[1.7] text-copy marker:font-semibold marker:text-accent">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="pl-1">{children}</li>
  ),
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-[3px] border-accent px-5 py-1 [&_p]:text-foreground">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="mdx-table my-8 overflow-x-auto">
      <table className="w-full border-collapse text-left text-[15px] tabular-nums">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b-2 border-foreground/80 px-3 py-2.5 text-[13px] font-semibold text-foreground">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-border px-3 py-2.5 text-copy">{children}</td>
  ),
  hr: () => <hr className="my-10 border-border" />,
  // Inline code only; rehype-pretty-code marks block code with data-language.
  code: (props: ComponentPropsWithoutRef<"code"> & { "data-language"?: string }) =>
    props["data-language"] ? (
      <code {...props} />
    ) : (
      <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
        {props.children}
      </code>
    ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      {...props}
      className="my-6 overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-[13px] leading-relaxed"
    />
  ),
  img: ({ src, alt }: ComponentPropsWithoutRef<"img">) => (
    // eslint-disable-next-line @next/next/no-img-element -- MDX images have no known size
    <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} className="my-6 w-full rounded-lg border border-border" />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
