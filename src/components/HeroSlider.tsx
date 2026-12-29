"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  position: string;
  lineOne: string;
  lineTwoItalic: string;
  ctaLabel: string;
  ctaHref: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: "interior",
    image: "/images/hero-lounge.webp",
    alt: "Sunlit teal living room with a curved ivory sofa and ochre chair",
    position: "44% 50%",
    lineOne: "Protection That Lasts,",
    lineTwoItalic: "Through Every Season.",
    ctaLabel: "Explore Paints",
    ctaHref: "/products/category/interior-emulsions",
  },
  {
    id: "exterior",
    image: "/images/hero-villa.webp",
    alt: "Terracotta villa framed by palms after rain",
    position: "53% 50%",
    lineOne: "Every Monsoon,",
    lineTwoItalic: "Effortlessly Shielded.",
    ctaLabel: "Exterior Range",
    ctaHref: "/products/category/exterior-emulsions",
  },
  {
    id: "suite",
    image: "/images/hero-suite.webp",
    alt: "Burgundy bedroom with an arched wall and brass pendant",
    position: "40% 50%",
    lineOne: "Care for Every Surface,",
    lineTwoItalic: "From Walls to Wood.",
    ctaLabel: "Explore Protective Coatings",
    ctaHref: "/products",
  },
];

export function HeroSlider({ slides = DEFAULT_SLIDES }: { slides?: HeroSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prepared, setPrepared] = useState(() => new Set([0]));
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;

  // Prepare only the following slide, after the visible image gets a head start.
  useEffect(() => {
    if (count < 2 || isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeout = window.setTimeout(() => {
      const next = (activeIndex + 1) % count;
      setPrepared((previous) => previous.has(next) ? previous : new Set(previous).add(next));
    }, 1400);
    return () => window.clearTimeout(timeout);
  }, [activeIndex, count, isPaused]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Start the first full interval once the opening animation clears.
    let timer: number | undefined;
    const start = () => { timer = window.setInterval(goNext, 3000); };
    const intro = document.querySelector('[aria-label="Amber Paints intro animation"]');
    if (!intro) {
      start();
      return () => window.clearInterval(timer);
    }
    const observer = new MutationObserver(() => {
      if (intro.isConnected) return;
      observer.disconnect();
      start();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [isPaused, count, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goNext();
    else if (e.key === "ArrowLeft") goPrev();
  };

  return (
    <section
      aria-label="Featured Amber Paints showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onFocus={(event) => setIsPaused(event.target.matches(":focus-visible"))}
      onBlur={() => setIsPaused(false)}
      className="relative h-dvh min-h-[580px] w-full overflow-hidden bg-[#181614] text-white focus:outline-none"
    >
      <div className="relative h-full">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out ${idx === activeIndex ? "z-10 opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {(idx === activeIndex || prepared.has(idx)) && (
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                preload={idx === 0}
                fetchPriority={idx === activeIndex ? "high" : "low"}
                sizes="100vw"
                style={{ objectPosition: slide.position }}
                className="object-cover"
              />
            )}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,9,12,0.37)_0%,rgba(20,9,12,0.24)_32%,transparent_78%),linear-gradient(to_top,rgba(0,0,0,0.34),transparent_30%)]" />

            <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center sm:px-6">
              <div className="flex flex-col items-center">
                {/* Accent line */}
                <span className="mb-6 h-px w-12 bg-white/80" aria-hidden="true" />

                {/* Mixed Roman + Italic Editorial Display Lockup */}
                <h1
                  className="font-serif font-semibold tracking-[-0.025em] text-white drop-shadow-xs"
                  style={{ fontSize: "clamp(2.75rem, 6.4vw, 5.5rem)", lineHeight: 0.98 }}
                >
                  <span className="block">{slide.lineOne}</span>
                  <span className="mt-1 block font-normal text-white">
                    {slide.lineTwoItalic}
                  </span>
                </h1>

                {/* Frosted Glass Pill CTA with Circular Arrow Coin */}
                <Link
                  href={slide.ctaHref}
                  tabIndex={idx === activeIndex ? 0 : -1}
                  className="group mt-9 inline-flex min-h-[52px] items-center gap-4 rounded-full border border-white/50 bg-black/30 py-1.5 pr-2 pl-6 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-foreground"
                >
                  <span>{slide.ctaLabel}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
