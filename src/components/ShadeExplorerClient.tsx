"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, Check, Copy, ArrowRight, X } from "lucide-react";
import { COLOR_FAMILIES, COLOR_SHADES, type ColorShade } from "@/data/shades";
import Link from "next/link";
import { FilterSelect, ResultCount, SearchField } from "./CatalogueFilters";

const samples = ["#de982c", "#d4c6b8", "#b85d3b", "#7d9178", "#58788e", "#343941"];

export function ShadeExplorerClient() {
  const highlight = useSearchParams().get("highlight");
  const [family, setFamily] = useState("");
  const [surface, setSurface] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ColorShade | null>(null);
  const [feedback, setFeedback] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  const results = COLOR_SHADES.filter((shade) =>
    (!family || shade.family === family) &&
    shade.recommendedUse.includes(surface) &&
    [shade.name, shade.hex, shade.family].some((field) =>
      field.toLowerCase().includes(query.trim().toLowerCase()))
  ).sort((a, b) => Number(b.code === highlight) - Number(a.code === highlight));

  function reset() {
    setFamily("");
    setSurface("");
    setQuery("");
  }

  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setFeedback("Hex copied");
    } catch {
      setFeedback("Select the hex value to copy it manually.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Exotica colour studio</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Find your shade</h1>
          <p className="mt-3 max-w-lg text-ink-muted">
            Select a colour to see a larger sample or ask about tinting.
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-3 md:grid-cols-[1fr_170px] lg:w-[470px]">
          <div className="col-span-2 md:col-span-1">
            <SearchField value={query} onChange={setQuery} placeholder="Search name or hex" />
          </div>
          <div className="md:hidden">
            <FilterSelect label="All colours" value={family} options={COLOR_FAMILIES} onChange={setFamily} />
          </div>
          <FilterSelect label="All surfaces" value={surface} options={["Interior", "Exterior"]} onChange={setSurface} />
        </div>
      </div>

      <div role="group" aria-label="Colour families" className="mt-8 hidden flex-wrap gap-2 border-y border-border-subtle py-4 md:flex">
        {["", ...COLOR_FAMILIES].map((name, index) => (
          <button
            key={name}
            aria-pressed={family === name}
            onClick={() => setFamily(family === name ? "" : name)}
            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3 text-left text-sm font-medium transition-colors ${family === name
              ? "border-foreground bg-foreground text-white"
              : "border-transparent hover:border-border-subtle hover:bg-surface"}`}
          >
            <span className="size-5 shrink-0 rounded-full ring-1 ring-black/10"
              style={{ background: name ? samples[index - 1] : `conic-gradient(${samples.join(",")},${samples[0]})` }} />
            {name || "All colours"}
          </button>
        ))}
      </div>
      <ResultCount count={results.length} noun="shade" active={Boolean(family || surface || query)} reset={reset} />
      {results.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {results.map((shade) => (
            <button
              key={shade.code}
              aria-haspopup="dialog"
              onClick={() => {
                setSelected(shade);
                setFeedback("");
                dialog.current?.showModal();
              }}
              className="group min-w-0 cursor-pointer rounded-xl text-left"
            >
              <span style={{ backgroundColor: shade.hex }}
                className={`flex aspect-[5/4] items-end justify-end rounded-xl p-3 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.05)] transition-transform group-hover:-translate-y-1 ${highlight === shade.code ? "ring-2 ring-foreground ring-offset-2" : ""}`}>
                <ArrowUpRight className="size-8 rounded-full bg-white/90 p-1.5 text-foreground transition-transform group-hover:scale-110" />
              </span>
              <span className="mt-3 block px-1 font-serif text-lg leading-tight font-medium">{shade.name}</span>
              <span className="mt-1 block px-1 font-mono text-xs text-primary">{shade.hex}</span>
            </button>
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-ink-muted">No matching shades. Try another family or clear your filters.</p>
      )}
      <p className="mt-10 max-w-2xl text-sm text-primary">
        These are digital previews. Names and hex values are illustrative. Confirm your colour on a physical shade card before ordering.
      </p>

      <dialog ref={dialog} aria-labelledby="shade-title" className="fixed inset-0 m-auto max-h-[90dvh] w-[min(92vw,680px)] overflow-y-auto rounded-3xl bg-surface text-foreground shadow-xl backdrop:bg-black/50">
        {selected && (
          <>
            <div className="flex h-[30dvh] max-h-80 items-start justify-end p-4" style={{ backgroundColor: selected.hex }}>
              <button autoFocus aria-label="Close sample" onClick={() => dialog.current?.close()} className="grid size-11 cursor-pointer place-items-center rounded-full bg-white">
                <X className="size-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-sm text-primary">{selected.family} · {selected.recommendedUse}</p>
              <h2 id="shade-title" className="mt-1 font-serif text-4xl font-semibold">{selected.name}</h2>
              <p className="mt-2 text-ink-muted">{selected.mood}</p>
              <p className="mt-3 text-sm text-primary">
                {selected.brochure ? "Sampled from Amber brochure artwork." : "Digital colour preview."} Confirm on a physical shade card.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => copy(selected.hex)} className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-border-subtle px-5 font-mono text-sm">
                  {feedback === "Hex copied" ? <Check className="size-4" /> : <Copy className="size-4" />}
                  <span className="select-all">{selected.hex}</span>
                </button>
                <Link href={`/contact?product=${encodeURIComponent(`Exotica colour preview — ${selected.name} (${selected.hex}), ${selected.recommendedUse}`)}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-white hover:bg-accent">
                  <ArrowRight className="size-4" /> Ask about this shade
                </Link>
              </div>
              <p role="status" className="mt-2 text-sm text-primary">{feedback}</p>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
