import { pageMetadata } from "@/data/site";
import { Suspense } from "react";
import type { Metadata } from "next";
import { ShadeExplorerClient } from "@/components/ShadeExplorerClient";

export const metadata: Metadata = pageMetadata(
  "/shades",
  "Exotica Colour Previews",
  "Explore interior and exterior colour ideas and ask Amber Paints about Exotica tinting.",
);

export default function ShadesPage() {
  return (
    <div className="py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Suspense
          fallback={
            <div className="border border-border-subtle bg-surface p-8 text-sm text-ink-muted">
              Loading Amber Paints colour studio...
            </div>
          }
        >
          <ShadeExplorerClient />
        </Suspense>
      </div>
    </div>
  );
}
