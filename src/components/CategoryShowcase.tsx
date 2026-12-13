"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { PRODUCT_CATEGORIES, type CategorySlug } from "@/data/products";

export function CategoryShowcase() {
  const [activeSlug, setActiveSlug] = useState<CategorySlug>(PRODUCT_CATEGORIES[0].slug);

  const activeCategory =
    PRODUCT_CATEGORIES.find((c) => c.slug === activeSlug) ?? PRODUCT_CATEGORIES[0];

  return (
    <section className="py-18 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header + Live Category Preview */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <h2 className="font-serif text-xl font-semibold text-foreground">
              Categories
            </h2>

            <Link href={`/products/category/${activeSlug}`} className="mt-6 hidden scroll-mt-24 overflow-hidden rounded-2xl border border-border-subtle bg-white lg:block">
              <div className="relative aspect-square w-full">
                <Image
                  src={activeCategory.image}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(min-width: 1280px) 476px, 38vw"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border-subtle px-5 py-4">
                <div>
                  <p className="font-serif text-xl font-semibold">{activeCategory.name}</p>
                  <p className="text-sm text-primary">{activeCategory.surface}</p>
                </div>
                <ArrowRight className="size-5 shrink-0 text-accent" />
              </div>
            </Link>
          </div>

          {/* Category directory */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border-subtle border-y border-border-subtle lg:hidden">
              {PRODUCT_CATEGORIES.map((cat) => (
                <details key={cat.slug} name="coating-category" className="group scroll-mt-24">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="block font-serif text-xl leading-tight font-semibold group-open:text-accent">{cat.name}</span>
                      <span className="mt-1 block text-sm text-primary">{cat.highlightMetric}</span>
                    </span>
                    <ChevronDown className="size-10 shrink-0 rounded-full border border-border-subtle p-2.5 transition-transform group-open:rotate-180 group-open:bg-accent group-open:text-white" />
                  </summary>
                  <Link href={`/products/category/${cat.slug}`} className="block pb-4">
                    <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-2xl bg-white">
                      <Image src={cat.image} alt={cat.highlightMetric} fill sizes="(max-width: 480px) 92vw, 448px" className="object-contain" />
                    </div>
                    <p className="mt-4 text-sm text-ink-muted">{cat.tagline}</p>
                    <span className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent">
                      View products <ArrowRight className="size-4" />
                    </span>
                  </Link>
                </details>
              ))}
            </div>
            <div className="hidden divide-y divide-border-subtle border-y border-border-subtle lg:block">
              {PRODUCT_CATEGORIES.map((cat) => {
                const isActive = cat.slug === activeSlug;
                return (
                  <Link
                    key={cat.slug}
                    href={`/products/category/${cat.slug}`}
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
                View all products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
