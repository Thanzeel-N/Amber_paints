import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import type { Product } from "@/data/products";

export function ProductDetailInteractive({ product }: { product: Product }) {
  const documents = [
    { file: "amber", title: "Full brochure" },
    ...(product.label ? [{ file: product.label, title: "Tin label" }] : []),
    ...(product.slug === "duralux-floorguard" ? [
      { file: "floorguard-en", title: "FloorGuard (English)" },
      { file: "floorguard-ml", title: "FloorGuard (മലയാളം)" },
    ] : []),
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">
        <Link href={`/contact?product=${encodeURIComponent(product.name)}`}
          className="inline-flex min-h-12 items-center rounded-full bg-foreground px-6 text-sm font-semibold text-white hover:bg-accent">
          Request a quote
        </Link>
        <a href={`/catalogue/amber.pdf#page=${product.brochurePage}`} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-subtle px-5 text-sm font-semibold hover:bg-surface-muted">
          Brochure page {product.brochurePage} <ArrowUpRight className="size-4" />
        </a>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {documents.map(({ file, title }) => (
          <a key={file} href={`/catalogue/${file}.pdf`} download
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
            <Download className="size-4" /> {title} (PDF)
          </a>
        ))}
      </div>
    </div>
  );
}
