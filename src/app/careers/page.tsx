import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import { BRAND_INFO } from "@/data/company";

export const metadata: Metadata = pageMetadata(
  "/careers",
  "Careers",
  "Contact Amber Paints in Manjeri, Kerala about career opportunities.",
);

export default function CareersPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl border-b border-border-subtle pb-6">
          <span className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Amber Paints · Manjeri
          </span>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Career Enquiries
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            No vacancies are currently listed on this website. Contact Amber Paints
            in Manjeri to ask about current opportunities.
          </p>
        </div>

        <a href={`mailto:${BRAND_INFO.email}?subject=Career%20enquiry`} className="inline-flex min-h-[44px] items-center rounded-full bg-foreground px-6 text-sm font-semibold text-white hover:bg-accent">
          Email a Career Enquiry
        </a>
      </div>
    </div>
  );
}
