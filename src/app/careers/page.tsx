import type { Metadata } from "next";
import { CareersClient } from "@/components/CareersClient";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Amber Paints across polymer R&D, colour consulting, manufacturing operations, and regional dealer sales.",
};

export default function CareersPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl border-b border-border-subtle pb-6">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Join Amber Coatings
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Build enduring products &amp; colour experiences
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            We hire formulation chemists, production engineers, territory sales leaders,
            and architectural colour specialists across our plants and studio hubs.
          </p>
        </div>

        <CareersClient />
      </div>
    </div>
  );
}
