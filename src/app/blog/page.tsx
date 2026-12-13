import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = pageMetadata(
  "/blog",
  "Inspiration & Guides",
  "Explore interior colour psychology, monsoon exterior maintenance tips, wood coating comparisons, and painting coverage guides.",
);

export default function BlogIndexPage() {
  return (
    <div className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl border-b border-border-subtle pb-8">
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Amber Colour Journal
          </p>
          <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Colour trends, care &amp; technical guides
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            Practical guides written by our architectural colour consultants and
            coatings engineers to help every wall and timber finish endure.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col border border-border-subtle bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-subtle bg-surface-muted">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-surface/95 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-foreground uppercase">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="font-mono text-[11px] font-medium text-primary uppercase">
                    {post.publishedAt} · {post.readTime} · {post.author}
                  </p>
                  <h2 className="mt-2.5 font-serif text-3xl font-semibold leading-snug text-foreground group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-foreground uppercase group-hover:text-accent">
                  Read Full Guide <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
