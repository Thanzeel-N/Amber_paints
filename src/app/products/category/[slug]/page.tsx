import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, SlidersHorizontal } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, inCategory, type CategorySlug } from "@/data/products";

const scenes = {
  "interior-emulsions": ["/images/hero-bedroom.webp", "A sunlit bedroom with a two-tone painted wall", "50% 53%"],
  "exterior-emulsions": ["/catalogue/exterior-courtyard.webp", "White walls with blue and yellow balconies", "50% 50%"],
  primers: ["/catalogue/primer-wall.webp", "A smooth wall in a light-filled room", "50% 65%"],
  epoxy: ["/catalogue/duroxy-site.webp", "Duroxy epoxy tin on site", "50% 72%"],
  enamels: ["/catalogue/steelwork.webp", "Exposed metal latticework", "50% 65%"],
  "tile-coatings": ["/catalogue/roof-house.webp", "A pitched roof and paved driveway", "50% 63%"],
} satisfies Record<CategorySlug, [string, string, string]>;

const guides = {
  "interior-emulsions": {
    overview: "Choose a washable satin finish for busy rooms or a quick-drying emulsion for everyday walls. All three Exotica grades support machine tinting.",
    heading: "Choosing an interior grade",
    advice: "Premium is the satin option in the superior range. Regular is a quick-drying, economical choice for interiors only. Classic gives a smooth, washable finish. Its packaging says exterior, while the brochure also lists indoor use.",
    link: "/shades", action: "Explore colour previews",
  },
  "exterior-emulsions": {
    overview: "Exotica exterior emulsions protect façades exposed to tropical sun and driving rain. Both the superior and Classic grades are washable and available for machine tinting.",
    heading: "Satin or smooth acrylic?",
    advice: "For exposed walls where mould and algae are a concern, the superior exterior grade uses 100% acrylic and resists biological growth. Classic provides a smooth, water-resistant film for projects that need an economical exterior finish.",
    link: "/products/category/primers", action: "Compare cement primers",
  },
  primers: {
    overview: "Wall Smart cement primers prepare walls for a finish coat. The choice depends on the condition of the wall, its porosity and whether it faces the weather.",
    heading: "Start with the wall condition",
    advice: "Choose Exterior for exposed cement walls with pores and microcracks. Fiesta covers a wider range of substrates, including previously painted walls. Int–Ext is the economy grade for reducing paint absorption on porous cement.",
    link: "/products/category/exterior-emulsions", action: "Explore exterior finishes",
  },
  epoxy: {
    overview: "Duroxy offers a single-component epoxy primer and a two-component primer and finish system for metal. The 2K range includes zinc phosphate primer and a high-gloss finish coat.",
    heading: "Single-pack and two-pack systems",
    advice: "The 1K primer uses a single component for a hard, adherent base. The 2K system combines a base and hardener for demanding automotive, marine and industrial environments. Only the two-pack section of the tin specifies a mixing ratio and working time.",
    label: "duroxy", action: "Read the Duroxy tin label",
  },
  enamels: {
    overview: "Elite and Duralux serve different applications. Elite provides industrial enamel finishes, while Duralux includes solvent-based primers, synthetic enamels and finish coats for wood and metal.",
    heading: "Exposure and finish",
    advice: "Elite offers Textone and Hammer Tone for industrial surfaces exposed to moisture, chemicals and sunlight. Duralux is formulated for coastal and humid conditions. Its tin specifies brush or spray application after thinning.",
    label: "duralux", action: "Read the Duralux tin label",
  },
  "tile-coatings": {
    overview: "Exotica protects floor and roof tiles with a water-based coating. Duralux FloorGuard is a solvent-based acrylic for interlock paving and cement surfaces.",
    heading: "Roof tiles or paving?",
    advice: "Exotica addresses foot traffic on tiled floors and weather exposure on roofs. For interlock walkways, driveways and cement terrace floors, FloorGuard provides strong adhesion, abrasion resistance and a washable surface that resists algae and fungi.",
    label: "floorguard-en", action: "FloorGuard brochure in English",
  },
} satisfies Record<CategorySlug, { overview: string; heading: string; advice: string; action: string; link?: string; label?: string }>;

export function generateStaticParams() {
  return PRODUCT_CATEGORIES.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getCategory(params: Props["params"]) {
  const { slug } = await params;
  return PRODUCT_CATEGORIES.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategory(params);
  return pageMetadata(`/products/category/${category.slug}`, category.name, guides[category.slug].overview, scenes[category.slug][0]);
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategory(params);
  const guide = guides[category.slug];
  const [scene, alt, position] = scenes[category.slug];
  const products = PRODUCTS.filter((product) => inCategory(product, category.slug));
  const pages = [...new Set(products.map((p) => p.brochurePage))].sort((a, b) => a - b);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:pt-9 lg:pb-24">
      <Link href="/products" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:text-accent">
        <ArrowLeft className="size-4" /> All products
      </Link>

      <header className="mt-4 grid items-center gap-7 md:grid-cols-2 md:gap-10 lg:gap-16">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-accent uppercase">
            <span className="h-0.5 w-8 bg-accent" />{category.highlightMetric}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.06] font-semibold tracking-tight lg:text-[clamp(2.8rem,4.3vw,3.65rem)]">
            {category.name}
          </h1>
          <p className="mt-4 max-w-lg leading-relaxed text-ink-muted lg:text-lg">{guide.overview}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
            {"link" in guide ? (
              <Link className="inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 text-white transition-colors hover:bg-accent-hover" href={guide.link}>
                {guide.action} <ArrowRight className="size-4" />
              </Link>
            ) : (
              <a className="inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 text-white hover:bg-accent-hover" href={`/catalogue/${guide.label}.pdf`} target="_blank" rel="noopener noreferrer">
                {guide.action} <ArrowUpRight className="size-4" />
              </a>
            )}
            {category.slug === "tile-coatings" && (
              <a className="inline-flex min-h-11 items-center gap-2 text-accent hover:underline" href="/catalogue/floorguard-ml.pdf" target="_blank" rel="noopener noreferrer">
                മലയാളം <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl md:aspect-auto md:min-h-80 md:self-stretch lg:min-h-88">
          <Image src={scene} alt={alt} fill preload sizes="(min-width: 1280px) 584px, (min-width: 768px) 46vw, 100vw" className="object-cover" style={{ objectPosition: position }} />
        </div>
      </header>

      <section aria-labelledby="range" className="mt-12 lg:mt-16">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 id="range" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">Compare products</h2>
          <Link href={`/products?category=${category.slug}`} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border-subtle px-4 text-sm font-semibold hover:border-accent hover:text-accent">
            <SlidersHorizontal className="size-4" /> Filter<span className="hidden sm:inline">this range</span>
          </Link>
        </div>
        <div className={`grid gap-5 sm:grid-cols-2 ${products.length === 3 ? "lg:grid-cols-3" : ""}`}>
          {products.map((product) => (
            <article key={product.slug} className="group relative flex flex-col rounded-2xl border border-border-subtle bg-white p-5 transition-colors hover:border-accent/50 sm:p-6">
              <Image src={product.image} alt="" width={420} height={300} sizes="(min-width: 640px) 330px, 85vw" className="h-52 w-full rounded-lg object-contain lg:h-60" />
              <div className="mt-5 flex flex-1 flex-col border-t border-border-subtle pt-5">
                <p className="text-sm font-medium text-accent">{product.surfaceType}</p>
                <h3 className="mt-1 font-serif text-2xl leading-tight font-semibold">{product.name}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{product.description}</p>
                <div className="mt-auto pt-5">
                  <p className="font-semibold">{product.finish}</p>
                  <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                    {product.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" />{benefit}</li>
                    ))}
                  </ul>
                </div>
                <Link href={`/products/${product.slug}`} className="mt-6 flex min-h-11 items-center justify-between border-t border-border-subtle pt-3 text-sm font-semibold text-accent after:absolute after:inset-0 after:rounded-2xl group-hover:text-accent-hover">
                  View product details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 grid gap-8 border-t border-border-subtle pt-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">{guide.heading}</h2>
          <p className="mt-3 leading-relaxed text-ink-muted">{guide.advice}</p>
          <p className="mt-4 text-sm"><strong>Surfaces</strong> · {category.surface}</p>
        </div>
        <div>
          <h2 className="font-serif text-xl font-semibold">Amber Paints brochure</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {pages.map((page) => (
              <a key={page} href={`/catalogue/amber.pdf#page=${page}`} target="_blank" rel="noopener noreferrer" className="group">
                <Image src={`/catalogue/page-${page}.webp`} width={850} height={612} alt="" className="w-full rounded-lg border border-border-subtle group-hover:border-accent" />
                <span className="mt-2 flex items-center gap-1 text-sm font-semibold text-accent">Page {page} (PDF) <ArrowUpRight className="size-4" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
