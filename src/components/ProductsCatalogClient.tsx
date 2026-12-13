"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PRODUCT_CATEGORIES, PRODUCTS, DIVISIONS, inCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { FilterSelect, ResultCount, SearchField } from "./CatalogueFilters";

const surfaces = ["Interior", "Exterior", "Wood", "Metal", "Industrial", "Floor", "Roof"];

export function ProductsCatalogClient() {
  const params = useSearchParams();
  const router = useRouter();
  const category = PRODUCT_CATEGORIES.find((c) => c.slug === params.get("category"));
  const [division, setDivision] = useState("");
  const [surface, setSurface] = useState("");
  const [query, setQuery] = useState("");

  function chooseCategory(name: string) {
    const match = PRODUCT_CATEGORIES.find((c) => c.name === name);
    router.replace(match ? `/products?category=${match.slug}` : "/products", { scroll: false });
  }

  function reset() {
    chooseCategory("");
    setDivision("");
    setSurface("");
    setQuery("");
  }

  const results = PRODUCTS.filter((p) =>
    (!category || inCategory(p, category.slug)) &&
    (!division || division === p.division) &&
    p.surfaceType.includes(surface) &&
    [p.name, p.tagline, p.description, p.surfaceType, p.finish, p.categoryLabel]
      .some((field) => field.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.16em] text-accent uppercase">Amber Paints</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
        {category?.name ?? "Our products"}
      </h1>
      <p className="mt-3 text-ink-muted">
        {category?.tagline ?? "Explore paints, primers and protective coatings by surface or range."}
      </p>

      {category && (
        <Link href={`/products/category/${category.slug}`} className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
          Compare {category.name.toLowerCase()} and view the brochure →
        </Link>
      )}

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-[1.3fr_1fr_0.8fr_0.8fr]">
        <div className="col-span-2 lg:col-span-1">
          <SearchField value={query} onChange={setQuery} placeholder="Search products or finishes" />
        </div>
        <div className="col-span-2 lg:col-span-1">
          <FilterSelect label="All categories" value={category?.name ?? ""} options={PRODUCT_CATEGORIES.map((c) => c.name)} onChange={chooseCategory} />
        </div>
        <FilterSelect label="All divisions" value={division} options={DIVISIONS} onChange={setDivision} />
        <FilterSelect label="All surfaces" value={surface} options={surfaces} onChange={setSurface} />
      </div>
      <ResultCount count={results.length} noun="product" active={Boolean(category || division || surface || query)} reset={reset} />
      {results.length ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      ) : (
        <p className="py-16 text-center text-ink-muted">No matching products. Try another surface or clear your filters.</p>
      )}
    </div>
  );
}
