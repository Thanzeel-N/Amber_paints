"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2, Info, MessageCircle } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { getWhatsAppUrl } from "@/data/company";

const PAINTABLE_PRODUCTS = PRODUCTS.filter(
  (p) => p.category !== "thinners" && p.category !== "primers"
);

function breakdownPacks(litresNeeded: number): { pack: string; qty: number }[] {
  let remaining = Math.max(0, Math.ceil(litresNeeded));
  if (remaining === 0) return [];
  const sizes = [20, 10, 4, 1];
  const counts: Record<number, number> = {};

  for (const s of sizes) {
    if (remaining >= s) {
      counts[s] = Math.floor(remaining / s);
      remaining = remaining % s;
    }
  }
  if (remaining > 0) {
    counts[1] = (counts[1] || 0) + remaining;
  }

  return sizes
    .filter((s) => (counts[s] || 0) > 0)
    .map((s) => ({ pack: `${s}L`, qty: counts[s] }));
}

export function PaintCalculatorClient() {
  const [mode, setMode] = useState<"room" | "area">("room");
  const [lengthFt, setLengthFt] = useState<string>("14");
  const [widthFt, setWidthFt] = useState<string>("12");
  const [heightFt, setHeightFt] = useState<string>("10");
  const [doors, setDoors] = useState<string>("1");
  const [windows, setWindows] = useState<string>("2");
  const [includeCeiling, setIncludeCeiling] = useState<boolean>(true);
  const [directArea, setDirectArea] = useState<string>("650");

  const [productSlug, setProductSlug] = useState<string>(
    PAINTABLE_PRODUCTS[0].slug
  );
  const [coats, setCoats] = useState<number>(2);
  const [surfaceCondition, setSurfaceCondition] = useState<"smooth" | "porous">(
    "smooth"
  );

  const selectedProduct =
    PAINTABLE_PRODUCTS.find((p) => p.slug === productSlug) ??
    PAINTABLE_PRODUCTS[0];

  const results = useMemo(() => {
    let wallArea = 0;
    let ceilingArea = 0;
    let deductions = 0;
    let rawArea = 0;

    if (mode === "area") {
      rawArea = Math.max(0, Number(directArea) || 0);
      wallArea = rawArea;
    } else {
      const L = Math.max(0, Number(lengthFt) || 0);
      const W = Math.max(0, Number(widthFt) || 0);
      const H = Math.max(0, Number(heightFt) || 0);
      const d = Math.max(0, Number(doors) || 0);
      const win = Math.max(0, Number(windows) || 0);

      wallArea = 2 * (L + W) * H;
      ceilingArea = includeCeiling ? L * W : 0;
      deductions = d * 21 + win * 15;
      rawArea = Math.max(0, wallArea + ceilingArea - deductions);
    }

    const factor = surfaceCondition === "porous" ? 1.15 : 1.0;
    const exactLitres =
      rawArea > 0
        ? (rawArea * coats * factor) / selectedProduct.coverageSqFtPerLitre
        : 0;
    const recommendedTopcoatLitres = Math.ceil(exactLitres);
    const primerLitres =
      rawArea > 0 ? Math.ceil((rawArea * factor) / 135) : 0;

    return {
      wallArea: Math.round(wallArea),
      ceilingArea: Math.round(ceilingArea),
      deductions: Math.round(deductions),
      paintableArea: Math.round(rawArea),
      exactLitres: Number(exactLitres.toFixed(1)),
      recommendedTopcoatLitres,
      primerLitres,
      packs: breakdownPacks(recommendedTopcoatLitres),
    };
  }, [
    mode,
    directArea,
    lengthFt,
    widthFt,
    heightFt,
    doors,
    windows,
    includeCeiling,
    coats,
    surfaceCondition,
    selectedProduct,
  ]);

  const packSummaryText = results.packs
    .map((p) => `${p.qty}x ${p.pack}`)
    .join(" + ");

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Left Form Inputs */}
      <div className="space-y-6 border border-border-subtle bg-surface p-6 sm:p-8 lg:col-span-7">
        {/* Measurement Mode Toggle */}
        <div>
          <span className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
            01. Measurement Method
          </span>
          <div className="mt-2.5 grid grid-cols-2 border border-border-subtle bg-background p-1">
            <button
              type="button"
              onClick={() => setMode("room")}
              className={`min-h-[42px] cursor-pointer font-mono text-xs font-semibold uppercase transition-colors ${
                mode === "room"
                  ? "bg-foreground text-white"
                  : "text-ink-muted hover:text-foreground"
              }`}
            >
              Room Dimensions (ft)
            </button>
            <button
              type="button"
              onClick={() => setMode("area")}
              className={`min-h-[42px] cursor-pointer font-mono text-xs font-semibold uppercase transition-colors ${
                mode === "area"
                  ? "bg-foreground text-white"
                  : "text-ink-muted hover:text-foreground"
              }`}
            >
              Known Area (sq.ft)
            </button>
          </div>
        </div>

        {mode === "room" ? (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="calc-length"
                  className="block font-mono text-[11px] font-semibold text-foreground uppercase"
                >
                  Length (ft)
                </label>
                <input
                  id="calc-length"
                  type="number"
                  min={1}
                  max={300}
                  value={lengthFt}
                  onChange={(e) => setLengthFt(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-border-subtle bg-background px-3.5 font-mono text-sm font-bold text-foreground tabular-nums focus:border-foreground focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="calc-width"
                  className="block font-mono text-[11px] font-semibold text-foreground uppercase"
                >
                  Width (ft)
                </label>
                <input
                  id="calc-width"
                  type="number"
                  min={1}
                  max={300}
                  value={widthFt}
                  onChange={(e) => setWidthFt(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-border-subtle bg-background px-3.5 font-mono text-sm font-bold text-foreground tabular-nums focus:border-foreground focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="calc-height"
                  className="block font-mono text-[11px] font-semibold text-foreground uppercase"
                >
                  Height (ft)
                </label>
                <input
                  id="calc-height"
                  type="number"
                  min={1}
                  max={60}
                  value={heightFt}
                  onChange={(e) => setHeightFt(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-border-subtle bg-background px-3.5 font-mono text-sm font-bold text-foreground tabular-nums focus:border-foreground focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="calc-doors"
                  className="block font-mono text-[11px] font-semibold text-foreground uppercase"
                >
                  Doors (21 sq.ft each)
                </label>
                <input
                  id="calc-doors"
                  type="number"
                  min={0}
                  max={20}
                  value={doors}
                  onChange={(e) => setDoors(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-border-subtle bg-background px-3.5 font-mono text-sm font-bold text-foreground tabular-nums focus:border-foreground focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="calc-windows"
                  className="block font-mono text-[11px] font-semibold text-foreground uppercase"
                >
                  Windows (15 sq.ft each)
                </label>
                <input
                  id="calc-windows"
                  type="number"
                  min={0}
                  max={30}
                  value={windows}
                  onChange={(e) => setWindows(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-border-subtle bg-background px-3.5 font-mono text-sm font-bold text-foreground tabular-nums focus:border-foreground focus:outline-none"
                />
              </div>
            </div>

            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 border border-border-subtle bg-background px-4 py-2.5 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                checked={includeCeiling}
                onChange={(e) => setIncludeCeiling(e.target.checked)}
                className="h-4 w-4 accent-amber-700"
              />
              Include ceiling surface area ({results.ceilingArea} sq.ft)
            </label>
          </div>
        ) : (
          <div>
            <label
              htmlFor="calc-direct-area"
              className="block font-mono text-[11px] font-semibold text-foreground uppercase"
            >
              Net Paintable Surface Area (sq.ft)
            </label>
            <input
              id="calc-direct-area"
              type="number"
              min={10}
              max={500000}
              value={directArea}
              onChange={(e) => setDirectArea(e.target.value)}
              className="mt-1.5 h-12 w-full border border-border-subtle bg-background px-4 font-mono text-base font-bold text-foreground tabular-nums focus:border-foreground focus:outline-none"
            />
          </div>
        )}

        {/* Product Selection */}
        <div className="border-t border-border-subtle pt-5">
          <label
            htmlFor="calc-product"
            className="block font-mono text-[11px] font-semibold tracking-wider text-primary uppercase"
          >
            02. Select Amber Formulation
          </label>
          <select
            id="calc-product"
            value={productSlug}
            onChange={(e) => {
              const nextSlug = e.target.value;
              setProductSlug(nextSlug);
              const nextProd = PAINTABLE_PRODUCTS.find((p) => p.slug === nextSlug);
              if (nextProd) setCoats(nextProd.recommendedCoats);
            }}
            className="mt-2 h-12 w-full border border-border-subtle bg-background px-3.5 text-sm font-semibold text-foreground focus:border-foreground focus:outline-none"
          >
            {PAINTABLE_PRODUCTS.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} ({p.coverageSqFtPerLitre} sq.ft / L / coat)
              </option>
            ))}
          </select>
        </div>

        {/* Coats + Surface Condition */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <span className="block font-mono text-[11px] font-semibold text-foreground uppercase">
              03. Coats
            </span>
            <div className="mt-2 flex gap-2">
              {[1, 2, 3].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCoats(c)}
                  className={`min-h-[42px] flex-1 cursor-pointer border font-mono text-xs font-bold uppercase transition-colors ${
                    coats === c
                      ? "border-foreground bg-foreground text-white"
                      : "border-border-subtle bg-background text-foreground hover:bg-surface-muted"
                  }`}
                >
                  {c} Coat{c > 1 ? "s" : ""}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block font-mono text-[11px] font-semibold text-foreground uppercase">
              04. Wall Condition
            </span>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => setSurfaceCondition("smooth")}
                className={`min-h-[42px] flex-1 cursor-pointer border px-2 font-mono text-[11px] font-bold uppercase transition-colors ${
                  surfaceCondition === "smooth"
                    ? "border-accent bg-accent-soft text-accent-hover"
                    : "border-border-subtle bg-background text-ink-muted"
                }`}
              >
                Smooth Primed
              </button>
              <button
                type="button"
                onClick={() => setSurfaceCondition("porous")}
                className={`min-h-[42px] flex-1 cursor-pointer border px-2 font-mono text-[11px] font-bold uppercase transition-colors ${
                  surfaceCondition === "porous"
                    ? "border-accent bg-accent-soft text-accent-hover"
                    : "border-border-subtle bg-background text-ink-muted"
                }`}
              >
                Fresh Plaster (+15%)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Summary Architectural Output Panel */}
      <div className="lg:col-span-5">
        <div className="sticky top-26 border border-stone-800 bg-[#0C0A09] p-7 text-white shadow-xl">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-widest text-amber-400 uppercase">
            <Calculator className="h-4 w-4" />
            Material Takeoff Summary
          </div>

          {mode === "room" && (
            <div className="mt-5 grid grid-cols-3 gap-2 border-y border-stone-800 py-3 font-mono text-[11px] tabular-nums">
              <div>
                <p className="text-stone-400">WALLS</p>
                <p className="mt-0.5 font-semibold text-white">{results.wallArea} sq.ft</p>
              </div>
              <div>
                <p className="text-stone-400">CEILING</p>
                <p className="mt-0.5 font-semibold text-white">{results.ceilingArea} sq.ft</p>
              </div>
              <div>
                <p className="text-stone-400">OPENINGS</p>
                <p className="mt-0.5 font-semibold text-amber-400">-{results.deductions} sq.ft</p>
              </div>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-4">
            <div className="border border-stone-800 bg-stone-900/70 p-4">
              <p className="font-mono text-[10px] text-stone-400 uppercase">
                Net Paintable Area
              </p>
              <p className="mt-1 font-serif text-3xl font-semibold text-white tabular-nums">
                {results.paintableArea.toLocaleString()}
              </p>
              <p className="font-mono text-[10px] text-stone-400 uppercase">SQ.FT</p>
            </div>
            <div className="border border-amber-500/40 bg-amber-500/10 p-4">
              <p className="font-mono text-[10px] text-amber-200 uppercase">
                Topcoat Required
              </p>
              <p className="mt-1 font-serif text-4xl font-semibold text-amber-400 tabular-nums">
                {results.recommendedTopcoatLitres} L
              </p>
              <p className="font-mono text-[10px] text-amber-200/80 tabular-nums">
                Exact {results.exactLitres} L ({coats} coats)
              </p>
            </div>
          </div>

          {/* Pack Breakdown */}
          <div className="mt-5 border border-stone-800 bg-stone-900/70 p-5">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-stone-300 uppercase">
              Optimal Tin Combination
            </p>
            {results.packs.length === 0 ? (
              <p className="mt-2 text-sm text-stone-400">
                Enter dimensions above to compute pack sizes.
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {results.packs.map((item) => (
                  <span
                    key={item.pack}
                    className="inline-flex items-center gap-1.5 border border-stone-700 bg-stone-800 px-3 py-1.5 font-mono text-xs font-bold text-white tabular-nums"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-amber-400" />
                    {item.qty} × {item.pack}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 border-t border-stone-800 pt-4 font-mono text-[11px] text-stone-300">
              <p className="tabular-nums">
                <strong className="text-white">PRIMER ESTIMATE:</strong> ~
                {results.primerLitres} L (1 base coat @ 135 sq.ft/L)
              </p>
              <p className="mt-1 text-stone-400">
                SPEC: {selectedProduct.name} ({selectedProduct.coverageSqFtPerLitre} sq.ft/L)
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={getWhatsAppUrl(
                `Hello Amber Paints! My Paint Calculator estimate: *${selectedProduct.name}* — ${results.recommendedTopcoatLitres}L (${packSummaryText || "Custom"}) + ~${results.primerLitres}L primer for ${results.paintableArea} sq.ft (${coats} coats). Please share pricing & nearest dealer.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" />
              Send Estimate on WhatsApp
            </a>
            <Link
              href={`/contact?product=${encodeURIComponent(
                `${selectedProduct.name} — Est. ${results.recommendedTopcoatLitres}L (${packSummaryText || "Custom"}) for ${results.paintableArea} sq.ft`
              )}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-stone-700 bg-stone-900 px-6 text-xs font-semibold tracking-wider text-stone-200 uppercase transition-colors hover:bg-stone-800"
            >
              Request Dealer Quote Form
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex items-start gap-2 text-[11px] leading-relaxed text-stone-400">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" />
              <span>
                Theoretical estimate only. Unprimed porous masonry or deep accent shades
                may need an extra coat.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
