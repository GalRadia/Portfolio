"use client";

import { Check, Link2, X } from "lucide-react";
import { Phone, Stage } from "@/components/usage/Frames";
import { useLoop } from "@/components/usage/useLoop";
import { cap2cookSources } from "@/lib/demo-data";

// paste, import, recipe, cook mode
const STEPS = [2400, 3200, 3600, 3000] as const;
const source = cap2cookSources[0];
const BRAND = "#8c2f27"; // Cap2Cook's own red, from its icon

const stages = ["Opening the page", "Reading the page", "Pulling out the ingredients", "Assembling the recipe"];
const tiers = [
  { label: "JSON-LD", hit: false },
  { label: "Print page", hit: false },
  { label: "Gemini", hit: true },
];

/** A scripted replay of importing an Instagram recipe into Cap2Cook, through to Cook Mode. */
export function Cap2CookLoop({ className }: { className?: string }) {
  const { ref, step, paused, reduced, toggle } = useLoop(STEPS);

  return (
    <Stage
      loopRef={ref}
      paused={paused}
      reduced={reduced}
      onToggle={toggle}
      className={className}
      label="Cap2Cook in use: an Instagram link is pasted, the page falls through JSON-LD and the print page to Gemini, and a structured recipe opens, then Cook Mode."
    >
      <div className="flex h-full items-end justify-center pt-[5%]">
        <div className="h-full translate-y-[4%]">
          <Phone dark={step === 3}>
            <div key={step} className="flex h-full flex-col px-[1em] pb-[1.2em] pt-[1.6em]">
              {step === 0 && <PasteScreen />}
              {step === 1 && <ImportScreen />}
              {step === 2 && <RecipeScreen />}
              {step === 3 && <CookScreen />}
            </div>
          </Phone>
        </div>
      </div>
    </Stage>
  );
}

function PasteScreen() {
  return (
    <>
      <p className="text-[1.15em] font-bold">Add a recipe</p>
      <p className="text-[0.7em] text-[#666]">2 of 3 imports left this hour</p>
      <div className="mt-[1em] flex items-center gap-[0.4em] rounded-[0.7em] border-2 px-[0.6em] py-[0.55em]" style={{ borderColor: BRAND }}>
        <Link2 className="size-[1em] shrink-0 text-[#888]" aria-hidden="true" />
        <span className="usage-type overflow-hidden whitespace-nowrap text-[0.68em]">{source.url.replace("https://", "")}</span>
      </div>
      <p className="mt-[0.6em] text-[0.65em] text-[#888]">Instagram, Facebook or any recipe site</p>
      <span className="usage-press mt-[1em] rounded-[0.7em] py-[0.6em] text-center text-[0.85em] font-semibold text-white" style={{ background: BRAND, animationDelay: "1.9s" }}>
        Import recipe
      </span>
      <div className="mt-auto rounded-[0.8em] bg-[#fbf1ef] p-[0.8em] text-[0.68em] text-[#6b231d]">
        Every import opens in the editor first, so nothing is saved blind.
      </div>
    </>
  );
}

function ImportScreen() {
  return (
    <>
      <p className="text-[1.15em] font-bold">Importing…</p>
      <div className="mt-[0.6em] h-[0.45em] overflow-hidden rounded-full bg-[#eee]">
        <div className="usage-fill h-full rounded-full" style={{ background: BRAND, animationDuration: "2.8s" }} />
      </div>
      <ul className="mt-[0.9em] space-y-[0.5em] text-[0.75em]">
        {stages.map((stage, i) => (
          <li key={stage} className="usage-rise flex items-center gap-[0.5em]" style={{ animationDelay: `${i * 0.6}s` }}>
            <span className="grid size-[1.3em] place-items-center rounded-full text-white" style={{ background: BRAND }}>
              <Check className="size-[0.8em]" aria-hidden="true" />
            </span>
            {stage}
          </li>
        ))}
      </ul>
      <p className="mt-[1.2em] text-[0.68em] font-semibold text-[#666]">Behind the scenes</p>
      <div className="mt-[0.4em] flex flex-wrap gap-[0.35em]">
        {tiers.map((tier, i) => (
          <span
            key={tier.label}
            className={`usage-pop flex items-center gap-[0.25em] rounded-full px-[0.6em] py-[0.2em] text-[0.62em] font-semibold ${tier.hit ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#fef3c7] text-[#92400e]"}`}
            style={{ animationDelay: `${0.5 + i * 0.7}s` }}
          >
            {tier.hit ? <Check className="size-[1em]" aria-hidden="true" /> : <X className="size-[1em]" aria-hidden="true" />}
            {tier.label}
          </span>
        ))}
      </div>
    </>
  );
}

function RecipeScreen() {
  const { recipe } = source;
  return (
    <>
      <div className="usage-pop -mx-[1em] -mt-[1.6em] mb-[0.8em] h-[22%] bg-[linear-gradient(135deg,#3b2414,#7c4a26)]" />
      <p dir="rtl" className="text-right text-[1.1em] font-bold">{recipe.title}</p>
      <p className="text-[0.68em] text-[#666]">
        {recipe.servings} servings, {recipe.time}
      </p>
      <p className="mt-[0.7em] text-[0.75em] font-semibold">Ingredients</p>
      <ul className="mt-[0.2em] space-y-[0.2em] text-[0.68em]">
        {recipe.ingredients.map((item, i) => (
          <li key={item} className="usage-rise flex gap-[0.4em]" style={{ animationDelay: `${0.2 + i * 0.14}s` }}>
            <span className="mt-[0.5em] size-[0.35em] shrink-0 rounded-full" style={{ background: BRAND }} />
            {item}
          </li>
        ))}
      </ul>
      <span className="mt-auto rounded-[0.7em] py-[0.55em] text-center text-[0.8em] font-semibold text-white" style={{ background: BRAND }}>
        Save recipe
      </span>
    </>
  );
}

function CookScreen() {
  return (
    <>
      <p className="text-[0.7em] text-white/60">Cook Mode, step 3 of {source.recipe.steps}</p>
      <p className="mt-[0.8em] text-[1.25em] font-semibold leading-tight">Melt the chocolate with the butter over low heat.</p>
      <div className="relative mx-auto mt-auto grid size-[8em] place-items-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="7" />
          <circle cx="50" cy="50" r="44" fill="none" stroke="#e0796f" strokeWidth="7" strokeLinecap="round" pathLength={100} className="usage-timer" strokeDasharray="100" />
        </svg>
        <span className="text-[1.4em] font-bold tabular-nums">4:59</span>
      </div>
      <div className="mt-[1em] flex justify-between text-[0.7em] text-white/60">
        <span>Back</span>
        <span className="text-white">Next step</span>
      </div>
    </>
  );
}
