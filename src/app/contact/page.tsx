import { pageMetadata } from "@/data/site";
import { Suspense } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { MapPin, Navigation } from "lucide-react";
import { BRAND_INFO } from "@/data/company";
import { ContactClient, ContactOptions } from "@/components/ContactClient";

export const metadata: Metadata = pageMetadata(
  "/contact",
  "Contact Amber Paints, Manjeri",
  "Call, email or message Amber Paints in Manjeri, Kerala for product, wholesale and dealership enquiries.",
);

export default function ContactPage() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BRAND_INFO.hqAddress)}`;

  return (
    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:py-20">
      <section aria-labelledby="contact-title" className="min-w-0">
        <p className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-accent uppercase">
          <span className="h-0.5 w-8 bg-accent" /> Amber Paints
        </p>
        <h1 id="contact-title" className="mt-4 font-serif text-5xl font-semibold tracking-tight sm:text-7xl">
          Contact <span className="text-accent">us.</span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-ink-muted sm:text-lg">
          Need help choosing a paint or finding a shade? Our Manjeri team also handles wholesale orders and dealership enquiries.
        </p>
        <Suspense fallback={<ContactOptions />}>
          <ContactClient />
        </Suspense>
      </section>

      <section aria-labelledby="location-title" className="overflow-hidden rounded-3xl border border-border-subtle bg-white">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src="/images/about-paint-splash.webp" alt="" fill preload
            sizes="(min-width: 1280px) 576px, (min-width: 1024px) 46vw, 100vw"
            className="object-cover" />
        </div>
        <div className="p-6 sm:p-9">
          <div className="flex items-center gap-2 text-accent">
            <MapPin className="size-5" />
            <h2 id="location-title" className="font-serif text-2xl font-semibold tracking-tight text-foreground">Manjeri, Kerala</h2>
          </div>
          <address className="mt-3 max-w-sm text-base leading-relaxed text-ink-muted not-italic">{BRAND_INFO.hqAddress}</address>
          <p className="mt-2 text-sm text-primary">{BRAND_INFO.hours}</p>
          <a href={map} target="_blank" rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
            Open in Google Maps <Navigation className="size-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
