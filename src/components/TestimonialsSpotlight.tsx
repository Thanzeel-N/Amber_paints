"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/company";

export function TestimonialsSpotlight() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = TESTIMONIALS.length;
  const active = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, count]);

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  if (!active) return null;

  return (
    <section
      aria-label="Customer testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="border-b border-border-subtle bg-background py-18 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          Trusted Across Homes &amp; Sites
        </p>

        {/* Centered Large Editorial Quote */}
        <blockquote className="mt-7 flex min-h-[140px] flex-col justify-center">
          <p className="font-serif text-2xl leading-snug font-medium text-foreground sm:text-4xl">
            &ldquo;{active.quote}&rdquo;
          </p>
          <footer className="mt-6 text-sm">
            <span className="font-semibold text-foreground">{active.author}</span>
            <span className="mx-2 text-primary">·</span>
            <span className="text-primary">
              {active.role}, {active.location}
            </span>
          </footer>
        </blockquote>

        {/* Clean Previous / Next Buttons */}
        <div className="mt-9 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-foreground transition-colors hover:border-foreground hover:bg-surface-muted"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-foreground transition-colors hover:border-foreground hover:bg-surface-muted"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
