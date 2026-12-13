import { pageMetadata } from "@/data/site";
import { PaintPreloader } from "@/components/PaintPreloader";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { COLOR_SHADES } from "@/data/shades";
import { HeroSlider } from "@/components/HeroSlider";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { TestimonialsSpotlight } from "@/components/TestimonialsSpotlight";
import { ProductCard } from "@/components/ProductCard";

export const metadata = pageMetadata(
  "/",
  "Amber Paints | Architectural & Protective Coatings",
  "Discover wall paints, primers, industrial enamels and tile coatings made in Manjeri, Kerala. Explore Amber Paints products and colour previews.",
);

const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured).slice(0, 4);
const SIGNATURE_SHADES = COLOR_SHADES.filter((s) => s.brochure);

export default function HomePage() {

  return (
    <div className="flex flex-col">
      {/* 1. Multi-Image Scrolling Full-Width Minimal Hero */}
      <PaintPreloader />
      <HeroSlider />

      {/* 2. Branded Product Categories (Interactive directory) */}
      <CategoryShowcase />

      <section aria-labelledby="home-about" className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 border-t border-border-subtle py-14 md:grid-cols-2 md:gap-12 lg:gap-20 lg:py-20">
          <div className="relative aspect-[3/2] overflow-hidden rounded-3xl md:aspect-auto md:min-h-96 md:self-stretch">
            <Image
              src="/images/about-colour-studio.webp"
              alt="Open tins of red and teal paint with colour cards and a paintbrush"
              fill
              sizes="(min-width: 1280px) 576px, (min-width: 768px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="max-w-lg md:py-6">
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-accent uppercase">
              <span className="h-0.5 w-8 bg-accent" /> About Amber Paints
            </p>
            <h2 id="home-about" className="mt-4 font-serif text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Colour made <br className="hidden lg:block" />
              <span className="text-accent">in Manjeri.</span>
            </h2>
            <p className="mt-5 leading-relaxed text-ink-muted sm:text-lg">
              Here in Kerala, we make paints for the walls inside your home and the surfaces that face the monsoon. Our range includes washable emulsions, primers and protective finishes for wood, metal and tiles.
            </p>
            <Link href="/about" className="mt-7 inline-flex min-h-12 items-center gap-5 rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
              About us <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Featured Branded Paints Showcase */}
      <section className="border-y border-border-subtle bg-surface py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Explore Amber Paints
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Find a finish for your next project
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              View all {PRODUCTS.length} products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid snap-x snap-mandatory auto-cols-[86%] grid-flow-col gap-6 overflow-x-auto pb-4 sm:auto-cols-[46%] lg:grid-flow-row lg:grid-cols-4 lg:overflow-visible lg:pb-0 [&>*]:snap-start">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Signature Shades Strip */}
      <section className="border-y border-border-subtle bg-surface py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Colour inspiration
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Colours sampled from our brochure
              </h2>
            </div>
            <Link
              href="/shades"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              Browse all {COLOR_SHADES.length} shades <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-x-1 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {SIGNATURE_SHADES.map((shade) => (
              <Link key={shade.code} href={`/shades?highlight=${shade.code}`} className="group">
                <div className="flex aspect-[4/5] items-end justify-end rounded-xl p-3 transition-transform duration-300 group-hover:-translate-y-2 group-focus-visible:-translate-y-2" style={{ backgroundColor: shade.hex }}>
                  <ArrowRight className="size-9 -rotate-45 rounded-full bg-white/90 p-2 text-foreground" />
                </div>
                <p className="mt-3 px-1 font-serif text-lg font-medium">{shade.name}</p>
                <p className="px-1 font-mono text-xs text-primary">{shade.hex}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Centered Testimonials Band (Right Above Contact CTA) */}
      <TestimonialsSpotlight />

      {/* 7. Simple Closing CTA Banner (Enquiries and dealership) */}
      <section className="bg-surface py-18 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-2xl border border-border-subtle bg-background p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-accent uppercase">
                Amber Paints · Manjeri, Kerala
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                Painting your home or stocking Amber Paints in your store?
              </h2>
              <p className="mt-3 max-w-xl text-base text-ink-muted">
                Contact Amber Paints in Manjeri, Malappuram for current product pricing,
                availability, or dealership enquiries.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link href="/contact" className="inline-flex min-h-[46px] items-center rounded-full bg-accent px-7 text-xs font-semibold tracking-wider text-white uppercase hover:bg-accent-hover">
                  Product enquiry
                </Link>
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
                  src="/catalogue/range.webp"
                  alt="Exotica emulsions and Wall Smart primer"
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
