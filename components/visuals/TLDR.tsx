/** The 30-second version of a case study: problem, approach, result. */
export function TLDR({
  problem,
  approach,
  result,
  title = "Summary",
}: {
  problem: string;
  approach: string;
  result: string;
  title?: string;
}) {
  const rows = [
    ["Problem", problem],
    ["Approach", approach],
    ["Result", result],
  ];
  return (
    <section className="tldr my-10 rounded-xl bg-accent-soft px-5 py-5 sm:px-7">
      <h2 className="font-display text-lg font-semibold text-foreground">{title}</h2>
      <dl className="mt-3 divide-y divide-border">
        {rows.map(([term, text]) => (
          <div key={term} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[7rem_1fr]">
            <dt className="text-sm font-semibold text-accent">{term}</dt>
            <dd className="text-[16px] leading-relaxed text-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
