import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact & Dealer Network",
  description:
    "Reach Amber Paints customer support, apply to become an authorized tinting dealer, or locate a nearby showroom.",
};

export default function ContactPage() {
  return (
    <div className="py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 max-w-2xl border-b border-border-subtle pb-6">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Direct Support &amp; Dealerships
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Contact Amber Paints
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            Get technical coating recommendations, connect with an authorized tinting
            showroom, or apply to distribute Amber Paints in your territory.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="border border-border-subtle bg-surface p-8 text-sm text-ink-muted">
              Loading contact options...
            </div>
          }
        >
          <ContactClient />
        </Suspense>
      </div>
    </div>
  );
}
