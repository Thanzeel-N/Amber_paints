import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/products/${product.slug}`} className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-contain bg-white transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-surface/95 px-3 py-1 text-[11px] font-semibold text-foreground shadow-xs">
          {product.categoryLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-medium text-primary">
            {product.division} · {product.surfaceType}
          </p>
          <Link href={`/products/${product.slug}`}>
            <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-foreground group-hover:text-accent">
              {product.name}
            </h3>
          </Link>
          <p className="mt-2 text-sm text-ink-muted line-clamp-2">
            {product.tagline}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2 border-t border-border-subtle pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="flex min-h-11 w-full items-center justify-between gap-1 text-sm font-semibold text-foreground hover:text-accent"
          >
            View product <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
