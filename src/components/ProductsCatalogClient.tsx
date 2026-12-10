"use client";

import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, type CategorySlug } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const SURFACE_FILTERS = [
  "All",
  "Interior",
  "Exterior",
  "Wood",
  "Metal & Wood",
  "Roof & Masonry",
] as const;

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const selectedCategory = searchParams.get("category") ?? "all";

  const [selectedSurface, setSelectedSurface] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const handleCategoryChange = (slug: string) => {
    if (slug === "all") {
      router.replace("/products", { scroll: false });
    } else {
      router.replace(`/products?category=${slug}`, { scroll: false });
    }
  };

  const activeCategoryObj = PRODUCT_CATEGORIES.find(
    (c) => c.slug === (selectedCategory as CategorySlug)
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === "all" || p.category === selectedCategory;
      const matchesSurface =
        selectedSurface === "All" || p.surfaceType.includes(selectedSurface);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.finish.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesSurface && matchesQuery;
    });
  }, [selectedCategory, selectedSurface, query]);

  return (
    <div className="space-y-8">
      {/* Architectural Header */}
      <div className="border border-border-subtle bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              {activeCategoryObj ? activeCategoryObj.highlightMetric : "7 Architectural Systems"}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {activeCategoryObj ? activeCategoryObj.name : "Amber Product Specification Index"}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
              {activeCategoryObj
                ? activeCategoryObj.description
                : "Filter formulations by substrate system, surface exposure, or finish sheen. Each product page provides dilution ratios, coverage specs, and downloadable TDS sheets."}
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-primary" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, finishes..."
              aria-label="Search products"
              className="h-11 w-full border border-border-subtle bg-background pr-10 pl-10 text-sm text-foreground placeholder:text-primary focus:border-foreground focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer p-1 text-primary hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-6">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={`min-h-[38px] cursor-pointer px-4 font-mono text-xs font-semibold uppercase transition-colors ${
              selectedCategory === "all"
                ? "bg-foreground text-white"
                : "border border-border-subtle bg-background text-foreground hover:bg-surface-muted"
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`min-h-[38px] cursor-pointer px-4 font-mono text-xs font-semibold uppercase transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-accent text-white"
                  : "border border-border-subtle bg-background text-foreground hover:bg-surface-muted"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Surface Filter */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
            Surface:
          </span>
          {SURFACE_FILTERS.map((surface) => (
            <button
              key={surface}
              type="button"
              onClick={() => setSelectedSurface(surface)}
              className={`min-h-[34px] cursor-pointer border px-3 font-mono text-[11px] font-semibold uppercase transition-colors ${
                selectedSurface === surface
                  ? "border-accent bg-accent-soft text-accent-hover"
                  : "border-transparent bg-surface-muted/70 text-ink-muted hover:text-foreground"
              }`}
            >
              {surface}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="border border-border-subtle bg-surface p-12 text-center">
          <p className="font-serif text-2xl font-semibold text-foreground">
            No products matched those filters
          </p>
          <p className="mt-1 text-sm text-ink-muted">
            Reset category or surface filters to inspect all 14 Amber Paints specifications.
          </p>
          <button
            type="button"
            onClick={() => {
              handleCategoryChange("all");
              setSelectedSurface("All");
              setQuery("");
            }}
            className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center bg-foreground px-6 font-mono text-xs font-semibold tracking-wider text-white uppercase hover:bg-accent"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
