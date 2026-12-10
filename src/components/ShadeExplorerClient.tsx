"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Check, Copy, MessageCircle, Search, Sun, Sunset, Sparkles } from "lucide-react";
import { COLOR_FAMILIES, COLOR_SHADES, type ColorShade } from "@/data/shades";
import { getWhatsAppUrl } from "@/data/company";

const LIGHTING_MODES = [
  { id: "daylight", label: "5500K Daylight", icon: Sun, filter: "brightness(1.03) saturate(1.02)" },
  { id: "neutral", label: "4000K Gallery", icon: Sparkles, filter: "brightness(0.98) sepia(0.05)" },
  { id: "evening", label: "3000K Warm Lamp", icon: Sunset, filter: "brightness(0.92) sepia(0.18) saturate(1.08)" },
] as const;

export function ShadeExplorerClient() {
  const searchParams = useSearchParams();
  const highlightCode = searchParams.get("highlight");

  const initialShade =
    COLOR_SHADES.find((s) => s.code === highlightCode) ?? COLOR_SHADES[0];

  const [selectedFamily, setSelectedFamily] = useState<string>("All");
  const [surfaceFilter, setSurfaceFilter] = useState<string>("All");
  const [query, setQuery] = useState<string>("");
  const [scene, setScene] = useState<"interior" | "exterior">("interior");
  const [lightingId, setLightingId] = useState<"daylight" | "neutral" | "evening">("daylight");
  const [washOpacity, setWashOpacity] = useState<number>(72);
  const [shadeOverride, setShadeOverride] = useState<{
    forParam: string | null;
    shade: ColorShade;
  } | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const activeShade =
    shadeOverride && shadeOverride.forParam === highlightCode
      ? shadeOverride.shade
      : initialShade;

  const setActiveShade = (shade: ColorShade) => {
    setShadeOverride({ forParam: highlightCode, shade });
  };

  const activeLighting =
    LIGHTING_MODES.find((l) => l.id === lightingId) ?? LIGHTING_MODES[0];

  const filteredShades = useMemo(() => {
    return COLOR_SHADES.filter((shade) => {
      const matchesFamily =
        selectedFamily === "All" || shade.family === selectedFamily;
      const matchesSurface =
        surfaceFilter === "All" || shade.recommendedUse.includes(surfaceFilter);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        shade.name.toLowerCase().includes(q) ||
        shade.code.toLowerCase().includes(q) ||
        shade.family.toLowerCase().includes(q);
      return matchesFamily && matchesSurface && matchesQuery;
    });
  }, [selectedFamily, surfaceFilter, query]);

  const copyShadeInfo = async () => {
    try {
      await navigator.clipboard.writeText(
        `Amber Paints — ${activeShade.name} (${activeShade.code}) ${activeShade.hex}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Editorial Studio Header */}
      <div className="border border-border-subtle bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              Colour Studio · {COLOR_SHADES.length} Architectural Pigments
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Shade Catalogue &amp; Room Preview
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
              Inspect digital drawdowns with Light Reflectance Values (LRV), compare
              daylight vs. warm evening lighting on real architectural rooms, and
              pair trims effortlessly.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-primary" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search shade name or code (AMB-101)..."
              aria-label="Search colour shades"
              className="h-11 w-full border border-border-subtle bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-primary focus:border-foreground focus:outline-none"
            />
          </div>
        </div>

        {/* Family Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5">
          <button
            type="button"
            onClick={() => setSelectedFamily("All")}
            className={`min-h-[38px] cursor-pointer px-4 font-mono text-xs font-semibold uppercase transition-colors ${
              selectedFamily === "All"
                ? "bg-foreground text-white"
                : "border border-border-subtle bg-background text-foreground hover:bg-surface-muted"
            }`}
          >
            All ({COLOR_SHADES.length})
          </button>
          {COLOR_FAMILIES.map((family) => (
            <button
              key={family}
              type="button"
              onClick={() => setSelectedFamily(family)}
              className={`min-h-[38px] cursor-pointer px-4 font-mono text-xs font-semibold uppercase transition-colors ${
                selectedFamily === family
                  ? "bg-accent text-white"
                  : "border border-border-subtle bg-background text-foreground hover:bg-surface-muted"
              }`}
            >
              {family}
            </button>
          ))}
        </div>

        {/* Surface Filter */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
            Surface:
          </span>
          {["All", "Interior", "Exterior"].map((use) => (
            <button
              key={use}
              type="button"
              onClick={() => setSurfaceFilter(use)}
              className={`min-h-[34px] cursor-pointer border px-3 font-mono text-[11px] font-semibold uppercase transition-colors ${
                surfaceFilter === use
                  ? "border-accent bg-accent-soft text-accent-hover"
                  : "border-transparent bg-surface-muted/70 text-ink-muted hover:text-foreground"
              }`}
            >
              {use}
            </button>
          ))}
        </div>
      </div>

      {/* Split Layout: Pigment Chips + Real-Photo Studio Visualizer */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Swatches Grid */}
        <div className="lg:col-span-7">
          {filteredShades.length === 0 ? (
            <div className="border border-border-subtle bg-surface p-10 text-center">
              <p className="font-serif text-xl font-semibold text-foreground">
                No matching shades found
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedFamily("All");
                  setSurfaceFilter("All");
                  setQuery("");
                }}
                className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center bg-foreground px-5 font-mono text-xs font-semibold tracking-wider text-white uppercase"
              >
                Show All Shades
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {filteredShades.map((shade) => {
                const isSelected = shade.code === activeShade.code;
                return (
                  <button
                    key={shade.code}
                    type="button"
                    onClick={() => setActiveShade(shade)}
                    className={`group flex cursor-pointer flex-col border bg-surface text-left transition-all duration-150 ${
                      isSelected
                        ? "border-foreground ring-1 ring-foreground -translate-y-0.5 shadow-lg"
                        : "border-border-subtle hover:border-primary"
                    }`}
                  >
                    <div
                      className="relative h-32 w-full border-b border-black/10"
                      style={{ backgroundColor: shade.hex }}
                    >
                      {shade.trending && (
                        <span className="absolute top-2.5 left-2.5 bg-surface/95 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-foreground uppercase">
                          Trending
                        </span>
                      )}
                    </div>
                    <div className="p-3.5">
                      <span className="block truncate font-serif text-lg font-semibold text-foreground">
                        {shade.name}
                      </span>
                      <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-primary tabular-nums">
                        <span>{shade.code}</span>
                        <span>LRV {shade.lrv}%</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky Real-Photo Preview Panel */}
        <div className="lg:col-span-5">
          <div className="sticky top-26 border border-border-subtle bg-surface shadow-lg">
            {/* Scene + Kelvin Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-background p-3">
              <div className="flex border border-border-subtle bg-surface p-0.5">
                <button
                  type="button"
                  onClick={() => setScene("interior")}
                  className={`min-h-[32px] cursor-pointer px-2.5 font-mono text-[10px] font-semibold uppercase ${
                    scene === "interior"
                      ? "bg-foreground text-white"
                      : "text-primary"
                  }`}
                >
                  Interior
                </button>
                <button
                  type="button"
                  onClick={() => setScene("exterior")}
                  className={`min-h-[32px] cursor-pointer px-2.5 font-mono text-[10px] font-semibold uppercase ${
                    scene === "exterior"
                      ? "bg-foreground text-white"
                      : "text-primary"
                  }`}
                >
                  Exterior
                </button>
              </div>

              <div className="flex gap-1">
                {LIGHTING_MODES.map((m) => {
                  const Icon = m.icon;
                  const active = m.id === lightingId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setLightingId(m.id)}
                      title={m.label}
                      className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1 border px-2 font-mono text-[10px] font-semibold ${
                        active
                          ? "border-accent bg-accent-soft text-accent-hover"
                          : "border-border-subtle bg-surface text-ink-muted"
                      }`}
                    >
                      <Icon className="h-3 w-3" />
                      {m.label.split(" ")[0]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Real Architectural Photo + Live Blend Wash */}
            <div
              className="relative aspect-[16/10] w-full overflow-hidden"
              style={{ filter: activeLighting.filter }}
            >
              <Image
                src={
                  scene === "interior"
                    ? "/images/hero-interior.jpg"
                    : "/images/exterior-villa.jpg"
                }
                alt={`${activeShade.name} preview on ${scene} scene`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 mix-blend-color transition-all duration-300"
                style={{
                  backgroundColor: activeShade.hex,
                  opacity: washOpacity / 100,
                }}
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply transition-colors duration-300"
                style={{ backgroundColor: activeShade.hex }}
              />
              <span className="absolute top-3 left-3 bg-foreground/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-white uppercase">
                {activeShade.code} · {activeShade.hex}
              </span>
            </div>

            {/* Wash Intensity Control */}
            <div className="flex items-center justify-between border-y border-border-subtle bg-background px-4 py-2.5">
              <label
                htmlFor="shade-wash-range"
                className="font-mono text-[10px] font-semibold text-primary uppercase"
              >
                Pigment Saturation ({washOpacity}%)
              </label>
              <input
                id="shade-wash-range"
                type="range"
                min={20}
                max={95}
                value={washOpacity}
                onChange={(e) => setWashOpacity(Number(e.target.value))}
                className="h-1.5 w-36 cursor-pointer accent-amber-700"
              />
            </div>

            <div className="space-y-5 p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    {activeShade.family} · {activeShade.recommendedUse}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-foreground">
                    {activeShade.name}
                  </h2>
                </div>
                <span
                  className="h-12 w-12 shrink-0 border border-black/15"
                  style={{ backgroundColor: activeShade.hex }}
                />
              </div>

              <p className="text-sm leading-relaxed text-ink-muted">
                {activeShade.mood}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="border border-border-subtle bg-background p-3.5">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
                    Light Reflectance
                  </p>
                  <p className="mt-1 font-mono text-base font-bold text-foreground tabular-nums">
                    LRV {activeShade.lrv}%
                  </p>
                </div>
                <div className="border border-border-subtle bg-background p-3.5">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
                    Paired Trim Shade
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className="h-4 w-4 shrink-0 border border-black/15"
                      style={{ backgroundColor: activeShade.trimPairing.hex }}
                    />
                    <span className="truncate text-xs font-bold text-foreground">
                      {activeShade.trimPairing.name}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={copyShadeInfo}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-border-subtle bg-background px-4 text-xs font-semibold tracking-wider text-foreground uppercase hover:bg-surface-muted"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-primary" />
                      Copy Code
                    </>
                  )}
                </button>
                <a
                  href={getWhatsAppUrl(
                    `Hello Amber Paints! I would like to order or sample shade *${activeShade.name} (${activeShade.code})* [${activeShade.hex}].`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#15803D] px-4 text-xs font-semibold tracking-wider text-white uppercase hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Order on WhatsApp
                </a>
              </div>

              <p className="text-[11px] leading-relaxed text-primary">
                Digital swatches approximate physical coatings under sRGB calibration.
                Confirm with a physical Amber fandeck before bulk tinting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
