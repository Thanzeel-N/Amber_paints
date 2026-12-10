import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <span className="border border-border-subtle bg-surface px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-accent uppercase">
        404 · Page Not Found
      </span>
      <h1 className="mt-4 font-serif text-4xl font-semibold text-foreground sm:text-5xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-sm text-ink-muted sm:text-base">
        The coating specification or colour guide you requested may have moved.
        Explore our product systems or return home.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 bg-foreground px-6 font-mono text-xs font-semibold tracking-wider text-white uppercase"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
        <Link
          href="/products"
          className="inline-flex min-h-[44px] items-center border border-border-subtle bg-surface px-6 font-mono text-xs font-semibold tracking-wider text-foreground uppercase"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
