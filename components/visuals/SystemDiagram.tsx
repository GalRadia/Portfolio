import { clsx } from "clsx";
import { diagrams, type Diagram, type DiagramEdge, type DiagramNode } from "@/lib/diagrams";

const W = 960;
const H = 520;
const BOX_W = 140;
const BOX_H = 58;
/** Seconds per animation step; a dot crosses its edge in about 80% of a slot. */
const SLOT = 0.95;
const PAUSE = 1.6;

type Pt = [number, number];

type Side = "t" | "b" | "l" | "r";
const DIR: Record<Side, Pt> = { t: [0, -1], b: [0, 1], l: [-1, 0], r: [1, 0] };

function anchor([x, y]: Pt, side: Side): Pt {
  return [x + (DIR[side][0] * BOX_W) / 2, y + (DIR[side][1] * BOX_H) / 2];
}

/**
 * A cubic leaving `a` from one side and entering `b` from another. Sides default
 * to the pair facing each other along the dominant axis; an edge can override
 * them to route around other boxes.
 */
export function edgePath(a: DiagramNode, b: DiagramNode, exit?: Side, enter?: Side) {
  const dx = b.at[0] - a.at[0];
  const dy = b.at[1] - a.at[1];
  const horizontal = Math.abs(dx) >= Math.abs(dy) * 1.1;
  const out: Side = exit ?? (horizontal ? (dx > 0 ? "r" : "l") : dy > 0 ? "b" : "t");
  const into: Side = enter ?? (horizontal ? (dx > 0 ? "l" : "r") : dy > 0 ? "t" : "b");
  const p0 = anchor(a.at, out);
  const p3 = anchor(b.at, into);
  const k = Math.max(45, Math.hypot(p3[0] - p0[0], p3[1] - p0[1]) / 2.6);
  const c1: Pt = [p0[0] + DIR[out][0] * k, p0[1] + DIR[out][1] * k];
  const c2: Pt = [p3[0] + DIR[into][0] * k, p3[1] + DIR[into][1] * k];
  // Point at t = 0.5 on the cubic, for the edge label.
  const mid: Pt = [
    (p0[0] + 3 * c1[0] + 3 * c2[0] + p3[0]) / 8,
    (p0[1] + 3 * c1[1] + 3 * c2[1] + p3[1]) / 8,
  ];
  return { d: `M${p0} C${c1} ${c2} ${p3}`, mid };
}

/** keyTimes for a packet that moves only during its own step of the cycle. */
function timing(step: number, total: number) {
  const a = (step * SLOT) / total;
  const b = ((step + 0.8) * SLOT) / total;
  const f = (n: number) => n.toFixed(4);
  return {
    motion: { keyTimes: `0;${f(a)};${f(b)};1`, keyPoints: "0;0;1;1" },
    fade: { keyTimes: `0;${f(a)};${f(a + 0.004)};${f(b)};${f(b + 0.004)};1`, values: "0;0;1;1;0;0" },
    glow: { keyTimes: `0;${f(b)};${f(b + 0.01)};${f(Math.min(b + 0.08, 0.999))};1`, values: "0;0;1;0;0" },
  };
}

const kindOf = (e: DiagramEdge) => e.kind ?? "main";

/**
 * A project's architecture as boxes in labelled zones, joined by quiet lines.
 * Dots travel the lines in order, like data moving through the system:
 * cobalt on the main path, amber on fallbacks, slate on feedback loops.
 * Pure SVG + SMIL; reduced motion hides the dots and leaves the drawing.
 */
export function SystemDiagram({ slug }: { slug: string }) {
  const diagram = diagrams[slug];
  if (!diagram) return null;
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const steps = Math.max(...diagram.edges.map((e) => e.step));
  const total = (steps + 1) * SLOT + PAUSE;
  const arrivals = new Map<string, number>();
  for (const e of diagram.edges) arrivals.set(e.to, Math.min(arrivals.get(e.to) ?? Infinity, e.step));
  const summary = diagram.edges
    .toSorted((x, y) => x.step - y.step)
    .map((e) => `${byId.get(e.from)?.label} to ${byId.get(e.to)?.label}${e.kind === "fallback" ? " (fallback)" : ""}`);

  return (
    <figure className={`diagram diagram-${slug} my-10 border-t-2 border-foreground pt-4`}>
      {/* Hovering a box highlights only the edges that touch it. */}
      <style>
        {diagram.nodes
          .map((n) => `.diagram-${slug} svg:has(.node-${n.id}:is(:hover,:focus-visible)) .edge.n-${n.id}{opacity:1}`)
          .join("")}
      </style>
      <figcaption className="font-display text-[1.05rem] font-medium text-foreground">{diagram.title}</figcaption>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${diagram.title}. ${summary.join(", then ")}.`}
        className="mt-4 hidden w-full md:block"
      >
        <defs>
          {diagram.edges.map((e, i) => {
            const a = byId.get(e.from)!;
            const b = byId.get(e.to)!;
            return <path key={i} id={`${slug}-e${i}`} d={edgePath(a, b, e.exit, e.enter).d} />;
          })}
        </defs>

        {diagram.zones.map((z) => (
          <g key={z.label}>
            <rect x={z.x} y={z.y} width={z.w} height={z.h} rx={10} className="fill-surface" />
            <text x={z.x + 14} y={z.y + 22} className="fill-muted text-[12px] font-medium">
              {z.label}
            </text>
          </g>
        ))}

        {diagram.edges.map((e, i) => {
          const a = byId.get(e.from)!;
          const b = byId.get(e.to)!;
          const { mid } = edgePath(a, b, e.exit, e.enter);
          const kind = kindOf(e);
          return (
            <g key={i} className={clsx("edge", `edge-${kind}`, `n-${e.from}`, `n-${e.to}`)}>
              <use href={`#${slug}-e${i}`} className="edge-line" />
              {e.label && (
                <text x={mid[0]} y={mid[1] - 7} textAnchor="middle" className="edge-label text-[11px]">
                  {e.label}
                </text>
              )}
            </g>
          );
        })}

        {diagram.nodes.map((n) => {
          const [x, y] = n.at;
          const arrive = arrivals.get(n.id);
          const t = arrive !== undefined ? timing(arrive, total) : null;
          return (
            <g key={n.id} className={clsx("node", `node-${n.id}`)} tabIndex={0} aria-label={`${n.label}: ${n.detail}`}>
              <rect x={x - BOX_W / 2} y={y - BOX_H / 2} width={BOX_W} height={BOX_H} rx={8} className="node-box" />
              {t && (
                <rect x={x - BOX_W / 2} y={y - BOX_H / 2} width={BOX_W} height={BOX_H} rx={8} className="node-glow packet" opacity={0}>
                  <animate attributeName="opacity" dur={`${total}s`} repeatCount="indefinite" keyTimes={t.glow.keyTimes} values={t.glow.values} />
                </rect>
              )}
              <text x={x} y={y - 4} textAnchor="middle" className="fill-foreground text-[13.5px] font-semibold">
                {n.label}
              </text>
              <text x={x} y={y + 14} textAnchor="middle" className="fill-muted text-[11.5px]">
                {n.detail}
              </text>
            </g>
          );
        })}

        {diagram.edges.map((e, i) => {
          const t = timing(e.step, total);
          return (
            <circle key={i} r={5.5} className={clsx("packet", `packet-${kindOf(e)}`)} opacity={0}>
              <animateMotion dur={`${total}s`} repeatCount="indefinite" calcMode="linear" keyTimes={t.motion.keyTimes} keyPoints={t.motion.keyPoints}>
                <mpath href={`#${slug}-e${i}`} />
              </animateMotion>
              <animate attributeName="opacity" dur={`${total}s`} repeatCount="indefinite" keyTimes={t.fade.keyTimes} values={t.fade.values} />
            </circle>
          );
        })}
      </svg>

      <MobileRail diagram={diagram} byId={byId} />

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
        <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-accent" />Main path</span>
        {diagram.edges.some((e) => e.kind === "fallback") && (
          <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-warn" />Fallback when a step misses</span>
        )}
        {diagram.edges.some((e) => e.kind === "feedback") && (
          <span className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-muted" />Background or feedback loop</span>
        )}
        <span className="hidden md:inline">Hover a box to trace its connections.</span>
      </div>
    </figure>
  );
}

/** Phones get the same story as a vertical rail of hops, in step order. */
function MobileRail({ diagram, byId }: { diagram: Diagram; byId: Map<string, DiagramNode> }) {
  const edges = diagram.edges.toSorted((x, y) => x.step - y.step);
  return (
    <ol className="mt-4 md:hidden">
      {edges.map((e, i) => (
        <li key={i} className="grid grid-cols-[1.25rem_1fr] gap-3">
          <span aria-hidden="true" className="relative flex justify-center">
            <span className="absolute inset-y-0 w-px bg-border" />
            <span
              className={clsx("rail-dot relative mt-3 size-2.5 rounded-full", e.kind === "fallback" ? "bg-warn" : e.kind === "feedback" ? "bg-muted" : "bg-accent")}
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          </span>
          <p className="py-2 text-[15px] text-copy">
            <span className="font-semibold text-foreground">{byId.get(e.from)?.label}</span> to{" "}
            <span className="font-semibold text-foreground">{byId.get(e.to)?.label}</span>
            {e.label && <span className="text-muted">, {e.label}</span>}
            {e.kind === "fallback" && <span className="text-warn"> (fallback)</span>}
          </p>
        </li>
      ))}
    </ol>
  );
}
