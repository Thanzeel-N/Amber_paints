import { pageMetadata } from "@/data/site";
import { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";

export const metadata: Metadata = pageMetadata(
  "/products",
  "Products",
  "Explore Amber Paints emulsions, cement primers, epoxy coatings, industrial enamels, synthetic finishes and tile coatings.",
);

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
