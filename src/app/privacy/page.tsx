import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import { BRAND_INFO } from "@/data/company";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy Policy",
  "Privacy practices for Amber Paints enquiries and website visitors.",
);

export default function PrivacyPage() {
  return (
    <div className="py-14 lg:py-18">
      <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
        <h1 className="font-serif text-4xl font-semibold text-foreground">
          Privacy Policy
        </h1>
        <p className="text-sm text-primary">Effective: December 2026 · {BRAND_INFO.legalName}</p>
        <div className="space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          <p>
            When you submit a product enquiry, dealership application, or career
            profile on Amber Paints, we collect only the contact details and project
            information you provide so our regional team or nearest authorized dealer
            can respond promptly.
          </p>
          <p>
            We do not sell personal data to third-party brokers. For updates or
            deletion of your enquiry records, email{" "}
            <a href={`mailto:${BRAND_INFO.email}`} className="font-semibold text-accent-hover">
              {BRAND_INFO.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
