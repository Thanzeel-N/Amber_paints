import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { ProductDetailInteractive } from "@/components/ProductDetailInteractive";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter(
    (p) => p.slug !== product.slug && p.category === product.category
  ).slice(0, 3);
  const fallbackRelated =
    related.length > 0
      ? related
      : PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  const specs = [
    { label: "Surface Suitability", value: product.surfaceType },
    { label: "Finish / Sheen", value: product.finish },
    { label: "Coverage Rate", value: `${product.coverageSqFtPerLitre} sq.ft / L / coat` },
    { label: "Recommended Coats", value: `${product.recommendedCoats} Coats` },
    { label: "Touch Dry Time", value: product.dryTime },
    { label: "Recoat Window", value: product.recoatWindow },
    { label: "Dilution Guide", value: product.dilution },
    { label: "VOC / Safety Profile", value: product.vocLevel },
  ];

  return (
    <div className="py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase"
        >
          <Link href="/products" className="inline-flex items-center gap-1 hover:text-accent">
            <ArrowLeft className="h-3.5 w-3.5" /> Products
          </Link>
          <span>/</span>
          <Link
            href={`/products?category=${product.category}`}
            className="hover:text-accent"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        {/* Top Architectural Showcase Grid */}
        <div className="grid grid-cols-1 border border-border-subtle bg-surface lg:grid-cols-12">
          <div className="relative aspect-square border-b border-border-subtle bg-surface-muted lg:col-span-5 lg:border-r lg:border-b-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <span className="absolute top-4 left-4 bg-foreground/90 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-white uppercase">
              {product.warranty}
            </span>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-widest text-accent uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              {product.categoryLabel}
            </span>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-base font-medium text-primary sm:text-lg">
              {product.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {product.description}
            </p>

            <div className="mt-7 border-t border-border-subtle pt-6">
              <ProductDetailInteractive product={product} />
            </div>
          </div>
        </div>

        {/* Technical Datasheet & Application Sequence */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="border border-border-subtle bg-surface p-6 sm:p-8 lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold tracking-widest text-accent uppercase">
              Architectural Datasheet
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-foreground">
              Technical Specifications
            </h2>
            <dl className="mt-6 grid grid-cols-1 divide-y divide-border-subtle border border-border-subtle sm:grid-cols-2 sm:divide-x">
              {specs.map((spec) => (
                <div key={spec.label} className="bg-background p-4">
                  <dt className="font-mono text-[10px] font-semibold tracking-wider text-primary uppercase">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-foreground tabular-nums">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="border border-border-subtle bg-surface p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Key Performance Benefits
              </h2>
              <ul className="mt-5 space-y-3">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border-subtle bg-surface p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Application Steps
              </h2>
              <ol className="mt-5 space-y-3">
                {product.applicationSteps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm text-ink-muted">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center bg-foreground font-mono text-[11px] font-bold text-white">
                      0{i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Companion Products */}
        <section className="mt-16 border-t border-border-subtle pt-12">
          <h2 className="font-serif text-3xl font-semibold text-foreground">
            Companion Formulations
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {fallbackRelated.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
