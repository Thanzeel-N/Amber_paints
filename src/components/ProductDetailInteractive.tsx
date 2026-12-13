import Link from "next/link";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import type { Product } from "@/data/products";

export function ProductDetailInteractive({ product }: { product: Product }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={`/contact?product=${encodeURIComponent(product.name)}`}
        className="inline-flex min-h-12 items-center rounded-full gap-3 bg-accent px-6 text-sm font-semibold text-white hover:bg-accent-hover">
        Request a quote <ArrowRight className="size-4" />
      </Link>
      <a href={`/catalogue/amber.pdf#page=${product.brochurePage}`} target="_blank" rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-border-subtle px-5 text-sm font-semibold hover:bg-surface-muted">
        Brochure page {product.brochurePage} <ArrowUpRight className="size-4" />
      </a>
    </div>
  );
}

export function ProductDownloads({ product }: { product: Product }) {
  const documents = [
    { file: "amber", title: "Full brochure" },
    ...(product.label ? [{ file: product.label, title: "Tin label" }] : []),
    ...(product.slug === "duralux-floorguard" ? [
      { file: "floorguard-en", title: "FloorGuard (English)" },
      { file: "floorguard-ml", title: "FloorGuard (മലയാളം)" },
    ] : []),
  ];

  return (
    <div className="mt-4 divide-y divide-border-subtle">
      {documents.map(({ file, title }) => (
        <a key={file} href={`/catalogue/${file}.pdf`} download
          className="flex min-h-12 items-center justify-between gap-3 py-3 text-sm font-medium hover:text-accent sm:text-base">
          {title} (PDF) <Download className="size-4 shrink-0 text-accent" />
        </a>
      ))}
    </div>
  );
}
