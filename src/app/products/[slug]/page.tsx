import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { PRODUCT_CATEGORIES, PRODUCTS, getProductBySlug, inCategory } from "@/data/products";
import { ProductDetailInteractive, ProductDownloads } from "@/components/ProductDetailInteractive";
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
  return pageMetadata(`/products/${slug}`, product.name, product.description, product.image);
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
    (p) => p.slug !== product.slug && (inCategory(p, product.category) || (product.alsoIn && inCategory(p, product.alsoIn)))
  ).slice(0, 3);
  const fallbackRelated =
    related.length > 0
      ? related
      : PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  const specs = [
    { label: "Suitable for", value: product.surfaceType },
    { label: "Coating", value: product.finish },
    { label: "Division", value: product.division },
    { label: "Manufacturer", value: "Procoats Paint Industry, Manjeri" },
    ...(product.label ? [{ label: "Pack shown on label", value: product.label === "duroxy" ? "4 L" : "1 L" }] : []),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-6 lg:pt-9 lg:pb-24">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-3 text-sm font-medium text-primary">
        <Link href="/products" className="inline-flex min-h-11 items-center gap-2 hover:text-accent">
          <ArrowLeft className="size-4" /> All products
        </Link>
        <span aria-hidden="true">/</span>
        <Link href={`/products/category/${product.category}`} className="inline-flex min-h-11 items-center hover:text-accent">
          {product.categoryLabel}
        </Link>
      </nav>

      <header className="mt-4 grid items-center gap-x-10 gap-y-5 md:grid-cols-2 lg:gap-x-16">
        <div className="md:self-end">
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-accent uppercase">
            <span className="h-0.5 w-8 bg-accent" />{product.division}
          </p>
          <h1 className="mt-3 font-serif text-4xl leading-[1.06] font-semibold tracking-tight text-balance lg:text-[clamp(2.8rem,4.3vw,3.65rem)]">
            {product.name}
          </h1>
        </div>
        <div className="relative isolate h-64 overflow-hidden rounded-2xl bg-linear-to-br from-[#faf8f5] to-[#eeeae6] sm:h-80 md:col-start-2 md:row-span-2 md:row-start-1 md:h-full md:min-h-96 lg:min-h-[28rem]">
          <Image src={product.image} alt={product.name} fill preload
            sizes="(min-width: 1280px) 584px, (min-width: 768px) 46vw, 94vw"
            className="object-contain p-5 mix-blend-multiply lg:p-9" />
        </div>
        <div className="md:self-start">
          <p className="text-lg font-medium">{product.tagline}</p>
          <p className="mt-2 max-w-lg leading-relaxed text-ink-muted">{product.description}</p>
          <ul className="my-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {product.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-accent" />{benefit}
              </li>
            ))}
          </ul>
          <ProductDetailInteractive product={product} />
        </div>
      </header>

      <div className="mt-12 grid gap-10 border-t border-border-subtle pt-10 md:grid-cols-2 lg:mt-16 lg:gap-16">
        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">Product details</h2>
          <dl className="mt-4 divide-y divide-border-subtle">
            {specs.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[2fr_3fr] gap-4 py-3 text-sm sm:text-base">
                <dt className="text-ink-muted">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">Downloads</h2>
          <ProductDownloads product={product} />
        </section>
      </div>

      {product.applicationSteps && (
        <section className="mt-10 rounded-2xl bg-surface-muted p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">How to apply</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {product.applicationSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-3 leading-relaxed text-ink-muted">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-sm font-bold text-accent">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="mt-12 border-t border-border-subtle pt-10">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 className="mr-auto font-serif text-2xl font-semibold tracking-tight sm:text-3xl">Related products</h2>
          {[product.category, ...(product.alsoIn ? [product.alsoIn] : [])].map((slug) => (
            <Link key={slug} href={`/products/category/${slug}`} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline">
              {PRODUCT_CATEGORIES.find((c) => c.slug === slug)?.name} →
            </Link>
          ))}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fallbackRelated.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
