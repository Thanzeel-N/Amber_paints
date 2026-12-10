"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";

const CATEGORY_IMAGES: Record<string, string> = {
  "interior-emulsions": "/images/hero-bedroom.jpg",
  "exterior-emulsions": "/images/exterior-villa.jpg",
  primers: "/images/amber-buckets.jpg",
  waterproofing: "/images/exterior-villa.jpg",
  enamels: "/images/amber-buckets.jpg",
  "wood-coatings": "/images/hero-interior.jpg",
  thinners: "/images/amber-buckets.jpg",
};

export function CategoryShowcase() {
  const [activeSlug, setActiveSlug] = useState(PRODUCT_CATEGORIES[0].slug);

  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.slug === activeSlug) ?? PRODUCT_CATEGORIES[0];
  const previewImage = CATEGORY_IMAGES[activeCategory.slug] ?? activeCategory.image;

  return (
    <section className="py-18 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header + Live Category Preview */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Product Categories
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Seven paint lines crafted for every surface
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Select any category to explore washable interiors, weatherproof
              exteriors, primers, waterproofing, enamels, wood PU, and thinners.
            </p>

            {/* Clean Visual Preview */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-border-subtle bg-surface-muted">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={previewImage}
                  alt={activeCategory.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <span className="text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
                    {activeCategory.highlightMetric}
                  </span>
                  <p className="mt-0.5 font-serif text-2xl font-semibold">
                    {activeCategory.name}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-200 line-clamp-1">
                    For: {activeCategory.surface}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Equal 7-Category Directory */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {PRODUCT_CATEGORIES.map((cat) => {
                const isActive = cat.slug === activeSlug;
                return (
                  <Link
                    key={cat.slug}
                    href={`/products?category=${cat.slug}`}
                    onMouseEnter={() => setActiveSlug(cat.slug)}
                    onFocus={() => setActiveSlug(cat.slug)}
                    className={`group flex items-center justify-between gap-4 px-4 py-5 transition-colors duration-200 sm:px-6 ${
                      isActive ? "bg-surface" : "hover:bg-surface/70"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3
                          className={`font-serif text-2xl font-semibold transition-colors sm:text-[1.65rem] ${
                            isActive
                              ? "text-accent"
                              : "text-foreground group-hover:text-accent"
                          }`}
                        >
                          {cat.name}
                        </h3>
                        <span className="text-xs font-medium text-primary">
                          {cat.highlightMetric}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-ink-muted">{cat.tagline}</p>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isActive
                          ? "border-accent bg-accent text-white"
                          : "border-border-subtle bg-surface text-foreground group-hover:border-foreground"
                      }`}
                    >
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end">
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
              >
                View all 14 products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
