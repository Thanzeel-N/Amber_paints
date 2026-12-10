import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers, Leaf, MessageCircle, ShieldCheck } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { COLOR_SHADES } from "@/data/shades";
import { COMPANY_PILLARS, TESTIMONIALS, getWhatsAppUrl } from "@/data/company";
import { HeroSlider } from "@/components/HeroSlider";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { ProductCard } from "@/components/ProductCard";

const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);
const SIGNATURE_SHADES = COLOR_SHADES.filter((s) => s.trending).slice(0, 6);

const TRUST_ICONS = {
  shield: ShieldCheck,
  leaf: Leaf,
  layers: Layers,
  sparkles: ShieldCheck,
};

export default function HomePage() {
  const dealerWhatsappUrl = getWhatsAppUrl(
    "Hello Amber Paints! I would like pricing or dealership details for Amber Paints products."
  );

  return (
    <div className="flex flex-col">
      {/* 1. Multi-Image Scrolling Full-Width Minimal Hero */}
      <HeroSlider />

      {/* 2. Branded Product Categories (Interactive 7-Category Directory) */}
      <CategoryShowcase />

      {/* 3. Featured Branded Paints Showcase */}
      <section className="border-y border-border-subtle bg-surface py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Best-Selling Amber Paints
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Flagship cans trusted by painters &amp; homeowners
              </h2>
            </div>
            <Link
              href="/calculator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              Calculate paint needed <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Minimal Trust Pillars + Testimonials */}
      <section className="py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {COMPANY_PILLARS.slice(0, 3).map((pillar) => {
              const Icon = TRUST_ICONS[pillar.iconName];
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-border-subtle bg-surface p-6"
                >
                  <Icon className="h-6 w-6 text-accent" />
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Trusted Across Homes &amp; Sites
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="flex flex-col justify-between rounded-xl border border-border-subtle bg-surface p-6"
                >
                  <p className="text-sm leading-relaxed text-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-5 border-t border-border-subtle pt-4">
                    <p className="text-sm font-semibold text-foreground">
                      {item.author}
                    </p>
                    <p className="text-xs text-primary">
                      {item.role} · {item.location}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Signature Shades Strip */}
      <section className="border-y border-border-subtle bg-surface py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Colour Shades
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Popular shades tinted in every pack size
              </h2>
            </div>
            <Link
              href="/shades"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              Browse all {COLOR_SHADES.length} shades <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {SIGNATURE_SHADES.map((shade) => (
              <Link
                key={shade.code}
                href={`/shades?highlight=${shade.code}`}
                className="group block"
              >
                <div
                  className="aspect-[3/4] w-full rounded-xl border border-black/5 transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ backgroundColor: shade.hex }}
                />
                <p className="mt-3 text-sm font-semibold text-foreground group-hover:text-accent">
                  {shade.name}
                </p>
                <p className="text-xs text-primary">{shade.code}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Simple Closing CTA Banner (WhatsApp + Dealership) */}
      <section className="py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-2xl border border-border-subtle bg-surface p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Direct Brand Support
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Painting your home or stocking Amber Paints in your store?
              </h2>
              <p className="mt-3 max-w-xl text-base text-ink-muted">
                Chat directly with our team on WhatsApp for quick product pricing,
                nearest dealer availability, or retail dealership enquiries.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={dealerWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#15803D] px-7 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#166534]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact?tab=dealer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-border-subtle bg-background px-7 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:bg-surface-muted"
                >
                  Become a Dealer <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-muted">
                <Image
                  src="/images/amber-buckets.jpg"
                  alt="Amber Paints 20L and 4L paint buckets"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
