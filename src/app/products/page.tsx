import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Amber Paints interior emulsions, exterior emulsions, primers, waterproofing systems, enamels, wood coatings, and thinners.",
};

export default function ProductsPage() {
  return (
    <div className="py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Suspense
          fallback={
            <div className="border border-border-subtle bg-surface p-8 text-sm text-ink-muted">
              Loading Amber Paints product catalogue...
            </div>
          }
        >
          <ProductsCatalogClient />
        </Suspense>
      </div>
    </div>
  );
}
