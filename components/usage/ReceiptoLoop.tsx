"use client";

import { Camera, Check, TriangleAlert } from "lucide-react";
import { Phone, Stage } from "@/components/usage/Frames";
import { useLoop } from "@/components/usage/useLoop";
import { receipt, receiptTotal } from "@/lib/demo-data";

// camera, reading, review, save, list
const STEPS = [1800, 2800, 3800, 1000, 3600] as const;

const money = (n: number) => `${receipt.currency}${n.toFixed(2)}`;

const categories = (() => {
  const totals = new Map<string, number>();
  for (const line of receipt.lines) totals.set(line.category, (totals.get(line.category) ?? 0) + line.price);
  const max = Math.max(...totals.values());
  return [...totals].sort((a, b) => b[1] - a[1]).map(([name, value]) => ({ name, value, pct: (value / max) * 100 }));
})();

/** A scripted replay of scanning a receipt in Receipto: snap, read, review, save. */
export function ReceiptoLoop({ className }: { className?: string }) {
  const { ref, step, paused, reduced, toggle } = useLoop(STEPS);

  return (
    <Stage
      loopRef={ref}
      paused={paused}
      reduced={reduced}
      onToggle={toggle}
      className={className}
      label="Receipto in use: a receipt is photographed, read in about 4 seconds, reviewed, saved, and added to the spending charts."
    >
      <div className="flex h-full items-end justify-center pt-[5%]">
        <div className="h-[100%] translate-y-[4%]">
          <Phone dark={step < 2}>
            <div key={step} className="flex h-full flex-col">
              {step < 2 && <CameraScreen reading={step === 1} />}
              {(step === 2 || step === 3) && <ReviewScreen saving={step === 3} />}
              {step === 4 && <ListScreen />}
            </div>
          </Phone>
        </div>
      </div>
    </Stage>
  );
}

function CameraScreen({ reading }: { reading: boolean }) {
  return (
    <div className="relative flex h-full flex-col items-center justify-between py-[1.4em]">
      <p className="text-[0.8em] text-white/70">Fit the receipt in the frame</p>
      <div className="relative w-[62%] rotate-[-3deg] bg-[#fbfaf5] px-[0.7em] py-[0.9em] text-[#333] shadow-lg">
        <p className="text-center text-[0.75em] font-bold">{receipt.shop}</p>
        <p className="mb-[0.5em] text-center text-[0.55em] text-[#777]">{receipt.branch}</p>
        {receipt.lines.map((line) => (
          <p key={line.name} className="flex justify-between text-[0.5em] leading-[1.7]">
            <span>{line.name}</span>
            <span>{line.price.toFixed(2)}</span>
          </p>
        ))}
        <p className="mt-[0.4em] flex justify-between border-t border-dashed border-[#999] pt-[0.3em] text-[0.55em] font-bold">
          <span>TOTAL</span>
          <span>{receiptTotal.toFixed(2)}</span>
        </p>
        {/* Viewfinder corners */}
        {["left-[-0.5em] top-[-0.5em] border-l-2 border-t-2", "right-[-0.5em] top-[-0.5em] border-r-2 border-t-2", "bottom-[-0.5em] left-[-0.5em] border-b-2 border-l-2", "bottom-[-0.5em] right-[-0.5em] border-b-2 border-r-2"].map((c) => (
          <span key={c} className={`absolute size-[1.2em] border-white ${c}`} />
        ))}
        {!reading && <span className="usage-scan absolute inset-x-0 top-0 h-[2px] bg-[#34d399] shadow-[0_0_8px_#34d399]" />}
      </div>
      <span className="grid size-[3em] place-items-center rounded-full border-[3px] border-white/80">
        <span className={`size-[2.2em] rounded-full bg-white ${reading ? "" : "usage-press"}`} />
      </span>
      {reading && (
        <>
          <span className="usage-flash absolute inset-0 bg-white" />
          <div className="usage-rise absolute inset-x-0 bottom-0 rounded-t-[1.2em] bg-white px-[1.1em] pb-[2.2em] pt-[1.2em] text-[#111]">
            <p className="font-semibold">Analyzing…</p>
            <p className="text-[0.75em] text-[#666]">Reading items, prices and the total</p>
            <div className="mt-[0.8em] h-[0.45em] overflow-hidden rounded-full bg-[#eee]">
              <div className="usage-fill h-full rounded-full bg-[#111]" style={{ animationDuration: "2.5s" }} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function ReviewScreen({ saving }: { saving: boolean }) {
  return (
    <div className="flex h-full flex-col px-[1em] pb-[1.2em] pt-[1.6em]">
      <p className="text-[1.05em] font-bold">Review scanned receipt</p>
      <p className="text-[0.7em] text-[#666]">AI-extracted from your photo. Check everything before saving.</p>
      <div className="mt-[0.7em] grid grid-cols-2 gap-[0.4em] text-[0.7em]">
        <Field label="Store" value={receipt.shop} />
        <Field label="Date" value="14 Feb 2026" />
      </div>
      <ul className="mt-[0.7em] space-y-[0.25em] text-[0.72em]">
        {receipt.lines.map((line, i) => (
          <li key={line.name} className="usage-rise flex justify-between rounded-[0.4em] bg-[#f5f5f5] px-[0.6em] py-[0.25em]" style={{ animationDelay: saving ? "0s" : `${i * 0.16}s` }}>
            <span>{line.name}</span>
            <span className="font-medium tabular-nums">{money(line.price)}</span>
          </li>
        ))}
      </ul>
      <p className="usage-rise mt-[0.6em] flex items-center gap-[0.4em] rounded-[0.5em] bg-[#fff6e0] px-[0.6em] py-[0.4em] text-[0.68em] text-[#8a5a00]" style={{ animationDelay: saving ? "0s" : "1.5s" }}>
        <TriangleAlert className="size-[1.2em] shrink-0" aria-hidden="true" />
        Double-check: quantity on Tomatoes
      </p>
      <div className="mt-auto flex items-center justify-between pt-[0.6em]">
        <p className="text-[0.8em]">
          Total <span className="font-bold tabular-nums">{money(receiptTotal)}</span>
        </p>
        <span className={`flex items-center gap-[0.3em] rounded-full px-[1em] py-[0.45em] text-[0.8em] font-semibold text-white ${saving ? "usage-press bg-[#11704f]" : "bg-[#111]"}`}>
          {saving && <Check className="size-[1.1em]" aria-hidden="true" />}
          {saving ? "Saved" : "Save"}
        </span>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[0.5em] border border-[#e5e5e5] px-[0.5em] py-[0.3em]">
      <p className="text-[0.8em] text-[#888]">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}

function ListScreen() {
  return (
    <div className="flex h-full flex-col px-[1em] pt-[1.6em]">
      <div className="flex items-center justify-between">
        <p className="text-[1.15em] font-bold">Receipts</p>
        <span className="flex items-center gap-[0.3em] rounded-full bg-[#111] px-[0.7em] py-[0.35em] text-[0.65em] font-semibold text-white">
          <Camera className="size-[1.1em]" aria-hidden="true" /> Scan receipt
        </span>
      </div>
      <p className="text-[0.68em] text-[#666]">6 of 10 scans left today</p>
      <div className="usage-pop mt-[0.7em] rounded-[0.8em] border-2 border-[#34d399] px-[0.7em] py-[0.5em]">
        <div className="flex justify-between text-[0.8em] font-semibold">
          <span>{receipt.shop}</span>
          <span className="tabular-nums">{money(receiptTotal)}</span>
        </div>
        <p className="mt-[0.2em] flex items-center justify-between text-[0.62em] text-[#666]">
          <span className="rounded-full bg-[#dcfce7] px-[0.6em] py-[0.1em] text-[#15803d]">Supermarket</span>
          <span>{receipt.lines.length} items, just now</span>
        </p>
      </div>
      {["Café Landwer", "Super-Pharm"].map((shop, i) => (
        <div key={shop} className="mt-[0.45em] flex justify-between rounded-[0.8em] border border-[#eee] px-[0.7em] py-[0.5em] text-[0.75em] text-[#555]">
          <span>{shop}</span>
          <span className="tabular-nums">{money(i ? 62.4 : 148.5)}</span>
        </div>
      ))}
      <p className="mt-[0.9em] text-[0.8em] font-semibold">This month by category</p>
      <div className="mt-[0.35em] space-y-[0.35em]">
        {categories.map((c, i) => (
          <div key={c.name} className="grid grid-cols-[4.2em_1fr] items-center gap-[0.4em] text-[0.62em]">
            <span className="capitalize text-[#555]">{c.name}</span>
            <span className="h-[0.8em] overflow-hidden rounded-[0.3em] bg-[#f1f1f1]">
              <span className="usage-grow block h-full rounded-[0.3em] bg-[#3b82f6]" style={{ width: `${c.pct}%`, animationDelay: `${0.4 + i * 0.12}s` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
