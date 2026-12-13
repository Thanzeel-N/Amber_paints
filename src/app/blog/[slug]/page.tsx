import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { getProductBySlug } from "@/data/products";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return pageMetadata(`/blog/${slug}`, post.title, post.excerpt, post.image);
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const relatedProduct = getProductBySlug(post.relatedProductSlug);

  return (
    <article className="py-12 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-primary uppercase hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Journal
        </Link>

        <div className="mt-6">
          <span className="inline-block border border-border-subtle bg-surface px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-accent uppercase">
            {post.category}
          </span>
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 font-mono text-xs font-medium text-primary uppercase">
            By {post.author} · {post.publishedAt} · {post.readTime}
          </p>
        </div>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden border border-border-subtle shadow-md">
          <Image
            src={post.image}
            alt={post.title}
            fill
            preload
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-foreground/90 sm:text-lg">
          <p className="font-medium text-foreground">{post.excerpt}</p>
          {post.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3 border-t border-border-subtle pt-6">
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((para, idx) => (
                <p key={idx} className="text-ink-muted">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        {relatedProduct && (
          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-border-subtle bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                Recommended Formulation
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-foreground">
                {relatedProduct.name}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{relatedProduct.tagline}</p>
            </div>
            <Link
              href={`/products/${relatedProduct.slug}`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 bg-foreground px-6 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase hover:bg-accent"
            >
              View Product Specs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
