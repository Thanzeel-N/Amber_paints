import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BRAND_INFO } from "@/data/company";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About Us",
  "Learn how Amber Paints helps protect Kerala homes with exterior coatings, primers and finishes for surfaces exposed to sun and monsoon weather.",
);

const MILESTONES = [
  {
    year: "Kerala",
    title: "Protection for Kerala Weather",
    detail: "Explore exterior finishes and surface preparation for strong sun and seasonal monsoon rain.",
  },
  {
    year: "Paints",
    title: "Product Enquiries",
    detail: "Ask about current products, pack sizes, finishes, and availability for your project.",
  },
  {
    year: "Trade",
    title: "Wholesale Enquiries",
    detail: "Contact the business to discuss quantities, pricing, and supply requirements.",
  },
  {
    year: "Contact",
    title: "Speak to Amber Paints",
    detail: "Call or email for product information, visiting hours, and dealership enquiries.",
  },
];

const QUALITY_STANDARDS = [
  {
    title: "Choose Your Surface",
    detail: "Tell us whether you are painting interior walls, exterior walls, wood, or metal.",
  },
  {
    title: "Confirm Product Details",
    detail: "Request current application instructions, coverage, and available pack sizes before ordering.",
  },
  {
    title: "Prepare the Surface",
    detail: "Follow product guidance for surface preparation, primer, and drying to support a durable finish.",
  },
];

export default function AboutPage() {

  return (
    <div className="flex flex-col">
      {/* 1. Minimal Brand Intro + Studio Visual */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                About Amber Paints · Kerala
              </p>
              <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-foreground sm:text-5xl">
                Protection for Kerala living.
              </h1>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
                Kerala&rsquo;s strong sun and seasonal monsoon put exterior surfaces through
                a lot. Amber Paints offers emulsions, primers and protective coatings
                to help care for walls, wood, metal and tile.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-foreground px-6 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-accent"
                >
                  Explore Products <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full border border-border-subtle px-6 text-sm font-semibold hover:bg-surface-muted">Contact us</Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-muted">
                <Image
                  src="/images/about-paint-splash.webp"
                  alt="Vibrant yellow, orange, red, pink, blue, turquoise and green paint splashing through the air"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="production-unit" aria-labelledby="production-title" className="scroll-mt-24 border-t border-border-subtle">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-12 sm:flex-row sm:items-center sm:gap-12 sm:px-6 lg:py-16">
          <Image src="/procoats.svg" alt="Procoats Paint Industry" width={184} height={138} className="h-auto w-36 shrink-0 sm:w-46" />
          <div className="sm:border-l sm:border-border-subtle sm:pl-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">Our production unit</p>
            <h2 id="production-title" className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Procoats Paint Industry
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">
              Procoats Paint Industry manufactures Amber Paints in Kerala. The range
              includes wall paints, primers and protective coatings for wood, metal
              and tiles, with options for surfaces exposed to local weather.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-surface py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Get to Know Us
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Protection for Kerala homes and weather
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="relative border-t-2 border-border-subtle pt-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-accent"
                />
                <p className="font-serif text-3xl font-semibold text-accent">
                  {item.year}
                </p>
                <h3 className="mt-2 text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-border-subtle bg-surface p-8 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Visit Us
              </p>
              <h2 className="mt-3 font-serif text-2xl leading-snug font-semibold text-foreground sm:text-3xl">
                {BRAND_INFO.hqAddress}
              </h2>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-8 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Get in Touch
              </p>
              <h2 className="mt-3 font-serif text-2xl leading-snug font-semibold text-foreground sm:text-3xl">
                <a href={BRAND_INFO.phoneHref} className="hover:text-accent">{BRAND_INFO.phone}</a>
              </h2>
              <a href={`mailto:${BRAND_INFO.email}`} className="mt-3 inline-block break-all text-sm text-accent hover:underline">{BRAND_INFO.email}</a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Manufacturing & Quality Standards */}
      <section className="border-t border-border-subtle bg-surface py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-muted">
                <Image
                  src="/images/exterior-villa.webp"
                  alt="Residential exterior colour inspiration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Plan Your Painting Project
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Start with the right information
              </h2>

              <div className="mt-8 space-y-5">
                {QUALITY_STANDARDS.map((std) => (
                  <div
                    key={std.title}
                    className="flex items-start gap-3.5 border-b border-border-subtle pb-5 last:border-b-0 last:pb-0"
                  >
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        {std.title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted">{std.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/contact?tab=dealer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border-subtle bg-background px-6 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:bg-surface-muted"
                >
                  Dealer Enquiries <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
