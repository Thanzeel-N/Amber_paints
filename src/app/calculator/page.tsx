import type { Metadata } from "next";
import { PaintCalculatorClient } from "@/components/PaintCalculatorClient";

export const metadata: Metadata = {
  title: "Paint Quantity Calculator",
  description:
    "Calculate exact paint litres, primer quantity, and optimal bucket pack sizes for any interior or exterior wall area.",
};

export default function CalculatorPage() {
  return (
    <div className="py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl border-b border-border-subtle pb-6">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Coverage &amp; Pack Estimator
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Paint Quantity Calculator
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            Avoid mid-project tint mismatches or leftover buckets. Calculate exact
            Amber Paints litres using real per-product spread rates.
          </p>
        </div>

        <PaintCalculatorClient />
      </div>
    </div>
  );
}
